package com.couple.privatespace.notification;

import com.couple.privatespace.identity.AccountPrincipal;
import java.math.BigInteger;
import java.net.URI;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.security.interfaces.ECPublicKey;
import java.security.spec.*;
import java.time.*;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/notifications/device")
public class WeatherPush {
    record Device(String endpoint) {}
    record Keys(String publicKey, byte[] privateKey) {}
    record Delivery(String endpoint, UUID pending) {}
    private final JdbcTemplate db;
    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    private final Set<String> sending = java.util.concurrent.ConcurrentHashMap.newKeySet();
    private volatile String publicKey;
    private PrivateKey signer;

    WeatherPush(JdbcTemplate db) {
        this.db = db;
    }
    private synchronized void initialize() throws GeneralSecurityException {
        if (publicKey != null) return;
        var generator = KeyPairGenerator.getInstance("EC");
        generator.initialize(new ECGenParameterSpec("secp256r1"));
        var pair = generator.generateKeyPair();
        var point = ((ECPublicKey) pair.getPublic()).getW();
        byte[] raw = new byte[65];
        raw[0] = 4;
        coordinate(point.getAffineX(), raw, 1);
        coordinate(point.getAffineY(), raw, 33);
        var keys = new Keys(encode(raw), pair.getPrivate().getEncoded());
        // Flyway runs before JdbcTemplate-dependent beans are initialized.
        db.update("INSERT INTO weather_push_key VALUES(true,?,?) ON CONFLICT DO NOTHING",keys.publicKey(),keys.privateKey());
        var saved = storedKeys();
        signer = KeyFactory.getInstance("EC").generatePrivate(new PKCS8EncodedKeySpec(saved.privateKey()));
        publicKey = saved.publicKey();
    }
    private Keys storedKeys() {
        return db.queryForObject("SELECT public_key,private_key FROM weather_push_key WHERE singleton",
            (r,i)->new Keys(r.getString(1),r.getBytes(2)));
    }
    private static void coordinate(BigInteger value, byte[] target, int offset) {
        byte[] bytes = value.toByteArray();
        int length = Math.min(32,bytes.length);
        System.arraycopy(bytes,bytes.length-length,target,offset+32-length,length);
    }
    private static String encode(byte[] bytes) { return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes); }
    private static String tokenPart(String json) { return encode(json.getBytes(StandardCharsets.UTF_8)); }
    @GetMapping public Map<String,String> key() throws GeneralSecurityException { initialize(); return Map.of("key",publicKey); }

    private static String endpoint(Device device) {
        try {
            URI uri = URI.create(device.endpoint());
            String host = uri.getHost();
            if ("https".equals(uri.getScheme()) && uri.getPort()==-1 && uri.getRawUserInfo()==null &&
                uri.getFragment()==null && host!=null && device.endpoint().length()<=2048 && uri.getPath().length()>1 &&
                (host.equals("web.push.apple.com") || host.endsWith(".push.apple.com") ||
                 host.equals("fcm.googleapis.com") || host.equals("updates.push.services.mozilla.com")))
                return uri.toASCIIString();
        } catch (RuntimeException ignored) {}
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Unsupported push service");
    }
    @PostMapping public ResponseEntity<Void> register(@AuthenticationPrincipal AccountPrincipal user,@RequestBody Device device) {
        String url=endpoint(device);
        db.update("INSERT INTO weather_push_device(endpoint,owner_id) VALUES(?,?) ON CONFLICT(endpoint) DO UPDATE SET owner_id=excluded.owner_id,pending=NULL,next_attempt=NULL WHERE weather_push_device.owner_id<>excluded.owner_id",url,user.accountId());
        return ResponseEntity.noContent().build();
    }
    @DeleteMapping public ResponseEntity<Void> remove(@AuthenticationPrincipal AccountPrincipal user,@RequestBody Device device) {
        db.update("DELETE FROM weather_push_device WHERE owner_id=? AND endpoint=?",user.accountId(),endpoint(device));
        return ResponseEntity.noContent().build();
    }
    @Scheduled(fixedDelay=3000)
    public void deliver() {
        var jobs=db.query("SELECT endpoint,pending FROM weather_push_device WHERE next_attempt<=now() LIMIT 32",
            (r,i)->new Delivery(r.getString(1),r.getObject(2,UUID.class)));
        for (var job:jobs) if(sending.add(job.endpoint())) {
            CompletableFuture.runAsync(()->deliverOne(job)).whenComplete((v,e)->sending.remove(job.endpoint()));
        }
    }
    private void deliverOne(Delivery job) {
        db.update("UPDATE weather_push_device SET next_attempt=now()+interval '1 minute' WHERE endpoint=? AND pending=?",job.endpoint(),job.pending());
        try {
            initialize();
            URI uri = URI.create(job.endpoint());
            String claims = "{\"aud\":\"https://"+uri.getHost()+"\",\"exp\":"+(Instant.now().getEpochSecond()+3600)+",\"sub\":\"https://tmhaven.site/\"}";
            String jwt = tokenPart("{\"typ\":\"JWT\",\"alg\":\"ES256\"}")+"."+tokenPart(claims);
            Signature sign=Signature.getInstance("SHA256withECDSAinP1363Format");
            sign.initSign(signer);
            sign.update(jwt.getBytes(StandardCharsets.US_ASCII));
            var request=HttpRequest.newBuilder(uri).timeout(Duration.ofSeconds(10))
                .header("TTL","3600").header("Authorization","vapid t="+jwt+"."+encode(sign.sign())+", k="+publicKey)
                .POST(HttpRequest.BodyPublishers.noBody()).build();
            int status=client.send(request,HttpResponse.BodyHandlers.discarding()).statusCode();
            if(status==404 || status==410) db.update("DELETE FROM weather_push_device WHERE endpoint=? AND pending=?",job.endpoint(),job.pending());
            else if(status/100==2 || (status/100==4 && status!=429)) db.update("UPDATE weather_push_device SET pending=NULL,next_attempt=NULL WHERE endpoint=? AND pending=?",job.endpoint(),job.pending());
        } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
          catch (java.io.IOException | GeneralSecurityException ignored) { /* Retry at next_attempt. */ }
    }
}
