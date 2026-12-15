(() => {
  const script = document.currentScript;
  const template = document.createElement('template');
  template.innerHTML = `
  <div class="moonlit-horizon" aria-hidden="true">
    <svg class="star-field" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round">
      <defs><radialGradient id="galactic-haze">
        <stop stop-color="#c4d9e6" stop-opacity=".37"/>
        <stop offset=".38" stop-color="#91b4d2" stop-opacity=".23"/>
        <stop offset="1" stop-color="#7398bc" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="login-cloud-feather">
        <stop stop-color="currentColor" stop-opacity=".67"/>
        <stop offset=".52" stop-color="currentColor" stop-opacity=".35"/>
        <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </radialGradient>
      <mask id="login-wisp-shape" maskUnits="userSpaceOnUse" x="-200" y="0" width="1400" height="500" mask-type="alpha">
        <g fill="url(#login-cloud-feather)">
          <ellipse cx="365" cy="260" rx="110" ry="14"/>
          <ellipse cx="438" cy="252" rx="73" ry="9"/>
          <ellipse cx="695" cy="168" rx="98" ry="12"/>
        </g>
      </mask>
      <g id="login-cloud-pass" class="login-cloud-pass"><rect x="-200" width="1400" height="500" mask="url(#login-wisp-shape)"/></g>
      <mask id="login-cloud-cover" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="500">
        <rect width="1000" height="500" fill="white"/>
        <use href="#login-cloud-pass" fill="black"/>
      </mask>
    </defs>
      <defs><g id="milky-way" opacity=".16"><g transform="rotate(-18 500 230)" fill="url(#galactic-haze)" opacity=".7">
        <ellipse cx="500" cy="230" rx="670" ry="50"/>
        <ellipse cx="334" cy="236" rx="220" ry="32"/>
        <ellipse cx="710" cy="224" rx="170" ry="28"/>
      </g>
      <g stroke="#deebf2" stroke-width="1.1"><path class="dust-cluster" d="M133.2 359.5h.15 M161.6 295.7h.15 M129.9 367.1h.15 M66.2 354.5h.15 M3.4 407.9h.15 M67.6 386.2h.15 M192.9 341.9h.15 M72.9 395.3h.15 M133.2 370.2h.15 M18.2 387.2h.15 M55.5 382.2h.15 M154.3 365.0h.15 M179.0 358.0h.15 M-11.9 407.3h.15 M110.3 360.4h.15 M149.8 326.1h.15 M49.3 423.8h.15 M164.3 332.9h.15 M62.0 357.9h.15 M116.8 375.2h.15 M122.4 385.5h.15 M8.7 384.6h.15 M56.1 384.3h.15 M125.9 345.4h.15 M169.3 335.5h.15 M70.9 360.0h.15 M163.7 363.0h.15 M34.7 389.4h.15 M-6.8 380.9h.15 M107.4 362.0h.15 M151.4 317.9h.15 M50.8 372.8h.15 M-17.1 416.3h.15 M152.9 323.0h.15 M60.4 394.1h.15 M70.1 393.1h.15 M69.7 388.4h.15 M45.1 413.7h.15 M-9.5 430.3h.15 M102.8 349.3h.15 M197.1 336.2h.15 M31.7 383.9h.15 M139.5 327.6h.15 M173.3 369.6h.15 M198.8 348.5h.15 M59.8 362.5h.15 M110.1 351.3h.15 M143.5 345.1h.15 M185.2 327.2h.15 M144.9 383.9h.15 M172.8 345.9h.15 M119.6 403.3h.15 M104.7 326.5h.15 M185.8 357.0h.15 M90.4 379.9h.15 M94.9 375.2h.15 M-12.3 387.8h.15 M151.5 333.7h.15 M-0.2 359.2h.15 M17.6 393.0h.15 M120.7 370.1h.15 M104.3 363.4h.15 M172.3 333.3h.15 M76.4 335.3h.15 M191.9 385.4h.15 M4.1 381.8h.15 M50.3 374.5h.15 M147.6 356.8h.15 M107.1 347.5h.15 M155.9 350.4h.15 M-9.1 393.8h.15 M188.5 294.0h.15 M33.6 406.4h.15 M3.6 391.4h.15 M28.3 388.3h.15 M92.1 395.9h.15 M-8.6 401.0h.15 M20.5 403.9h.15 M79.1 395.8h.15 M171.9 380.6h.15 M164.8 365.6h.15 M33.6 403.4h.15 M191.6 352.4h.15 M111.7 360.4h.15 M133.4 380.7h.15 M182.2 337.6h.15 M109.8 348.8h.15 M137.0 380.3h.15 M1.5 384.4h.15 M65.4 382.8h.15 M116.4 375.1h.15 M2.8 364.5h.15 M59.5 368.5h.15 M90.8 352.9h.15 M10.1 389.6h.15 M5.9 377.7h.15 M132.8 353.8h.15 M47.0 391.2h.15 M100.6 347.9h.15 M186.6 335.1h.15 M176.6 356.5h.15 M80.4 375.0h.15 M17.6 397.5h.15 M120.8 391.7h.15 M70.8 388.2h.15 M37.2 377.9h.15 M156.7 349.9h.15 M27.2 385.8h.15 M150.0 336.5h.15 M136.2 362.9h.15 M39.5 379.1h.15 M70.3 378.6h.15 M80.5 364.4h.15 M199.9 332.0h.15 M72.4 366.5h.15 M12.2 380.4h.15 M126.0 346.5h.15 M26.8 374.8h.15 M27.4 387.9h.15 M139.8 357.9h.15 M181.1 330.9h.15 M4.6 411.2h.15 M16.9 391.7h.15 M53.0 378.7h.15 M156.5 364.1h.15 M91.6 381.9h.15"/><path class="dust-cluster" d="M247.6 304.7h.15 M374.0 226.9h.15 M225.0 308.1h.15 M359.7 269.6h.15 M283.1 258.1h.15 M247.3 284.6h.15 M359.5 267.3h.15 M306.5 286.9h.15 M308.0 267.5h.15 M360.3 260.9h.15 M235.0 313.7h.15 M338.3 266.0h.15 M204.9 334.0h.15 M268.2 323.6h.15 M325.6 253.3h.15 M275.6 278.6h.15 M270.9 288.3h.15 M397.3 272.5h.15 M340.7 267.7h.15 M336.0 299.5h.15 M354.6 246.9h.15 M378.2 258.9h.15 M346.2 292.9h.15 M244.6 298.8h.15 M293.5 266.3h.15 M253.3 320.6h.15 M294.3 292.0h.15 M306.8 261.4h.15 M395.3 241.0h.15 M264.8 275.0h.15 M333.6 275.7h.15 M251.2 294.6h.15 M213.0 338.5h.15 M215.0 350.0h.15 M226.6 283.5h.15 M302.2 290.7h.15 M352.5 250.9h.15 M290.1 318.9h.15 M272.5 254.3h.15 M312.1 299.3h.15 M265.9 294.4h.15 M308.0 259.0h.15 M265.2 306.0h.15 M258.7 314.0h.15 M306.4 281.0h.15 M394.1 280.9h.15 M210.4 308.3h.15 M245.2 300.9h.15 M366.5 302.7h.15 M341.2 258.7h.15 M291.0 314.1h.15 M232.0 312.6h.15 M310.8 281.3h.15 M299.8 284.6h.15 M212.8 361.5h.15 M240.4 314.7h.15 M303.8 281.0h.15 M251.0 298.5h.15 M376.5 269.2h.15 M219.6 344.1h.15 M383.6 242.7h.15 M366.6 278.6h.15 M224.0 327.9h.15 M265.0 294.5h.15 M397.1 254.7h.15 M257.9 320.8h.15 M238.0 352.0h.15 M388.5 246.2h.15 M332.7 283.8h.15 M349.8 253.8h.15 M271.5 301.3h.15 M316.0 291.3h.15 M254.5 309.7h.15 M386.1 249.2h.15 M297.7 271.6h.15 M360.5 272.1h.15 M236.2 301.6h.15 M315.2 279.3h.15 M216.1 325.1h.15 M308.3 284.4h.15 M233.6 330.6h.15 M396.7 267.6h.15 M280.6 290.5h.15 M228.4 333.3h.15 M237.7 333.0h.15 M380.1 251.7h.15 M384.5 237.2h.15 M234.4 317.6h.15 M228.1 321.9h.15 M368.8 274.0h.15 M258.1 275.9h.15 M271.2 294.5h.15 M255.1 310.6h.15 M292.8 302.2h.15 M256.2 313.8h.15 M328.6 276.1h.15 M253.0 317.2h.15 M204.8 330.2h.15 M379.2 250.0h.15 M399.7 245.8h.15 M257.2 302.9h.15 M387.9 292.5h.15 M222.1 323.7h.15 M248.6 301.7h.15 M329.9 280.0h.15 M387.6 263.5h.15 M250.9 327.2h.15 M299.2 319.6h.15 M335.2 275.5h.15 M233.3 331.5h.15 M268.7 290.6h.15 M319.0 286.6h.15 M241.5 309.9h.15 M291.7 294.8h.15 M392.4 245.0h.15 M256.7 301.4h.15"/><path class="dust-cluster" d="M402.9 278.9h.15 M429.6 264.8h.15 M541.3 219.6h.15 M504.2 253.9h.15 M510.7 252.2h.15 M424.9 251.6h.15 M582.3 210.9h.15 M480.8 231.1h.15 M404.1 266.7h.15 M547.6 234.2h.15 M491.2 220.2h.15 M532.7 210.7h.15 M586.6 205.0h.15 M593.1 216.0h.15 M561.3 220.5h.15 M444.0 268.5h.15 M550.7 226.5h.15 M526.5 240.4h.15 M403.4 264.8h.15 M479.5 226.4h.15 M470.4 227.4h.15 M403.4 304.2h.15 M532.1 231.9h.15 M426.9 263.0h.15 M511.5 233.0h.15 M559.5 227.8h.15 M423.7 245.2h.15 M553.1 208.8h.15 M443.2 245.4h.15 M547.2 230.4h.15 M423.0 236.1h.15 M537.4 240.4h.15 M430.5 244.3h.15 M481.3 237.0h.15 M436.7 261.1h.15 M465.4 240.1h.15 M585.1 194.3h.15 M447.1 254.9h.15 M521.1 216.2h.15 M565.0 214.7h.15 M475.0 244.6h.15 M582.2 228.1h.15 M400.3 249.8h.15 M467.7 248.9h.15 M445.7 223.7h.15 M500.8 233.3h.15 M452.8 262.2h.15 M583.6 196.6h.15 M431.9 241.8h.15 M584.3 220.3h.15 M502.9 237.3h.15 M541.5 214.4h.15 M491.2 236.8h.15 M542.8 229.7h.15 M498.8 235.5h.15 M562.3 228.0h.15 M459.9 228.6h.15 M476.0 252.2h.15 M403.1 255.0h.15 M428.2 238.7h.15 M419.4 229.4h.15 M555.9 225.3h.15 M568.0 208.5h.15 M574.6 233.3h.15 M418.1 258.8h.15 M414.6 274.4h.15 M423.5 262.5h.15 M469.5 250.2h.15 M449.8 244.8h.15 M447.6 238.9h.15 M561.5 218.7h.15 M424.1 265.4h.15 M453.7 246.4h.15 M570.5 222.7h.15 M591.2 197.4h.15 M569.6 223.9h.15 M434.4 250.1h.15 M544.3 213.8h.15 M453.9 238.4h.15 M547.2 203.2h.15 M525.8 248.7h.15 M491.4 249.4h.15 M533.7 234.1h.15 M451.4 244.9h.15 M405.0 241.7h.15 M520.2 224.1h.15 M521.6 246.0h.15 M559.0 246.9h.15 M592.4 242.8h.15 M447.0 241.2h.15 M554.2 186.6h.15 M478.1 247.9h.15 M541.1 232.2h.15 M466.6 254.2h.15 M417.7 253.4h.15 M435.8 241.2h.15 M407.8 227.9h.15 M529.0 227.7h.15 M443.5 253.2h.15 M516.2 229.1h.15 M505.1 252.4h.15 M587.6 210.3h.15 M507.6 209.2h.15 M521.8 241.7h.15 M540.2 221.0h.15 M537.1 218.2h.15 M522.3 256.4h.15 M496.4 236.5h.15 M502.6 250.8h.15 M573.5 204.9h.15"/><path class="dust-cluster" d="M739.6 157.2h.15 M657.5 185.9h.15 M704.5 160.6h.15 M755.0 149.2h.15 M685.0 176.8h.15 M676.7 189.3h.15 M662.0 202.3h.15 M634.0 195.4h.15 M748.5 146.4h.15 M798.6 126.7h.15 M786.8 127.3h.15 M683.9 174.9h.15 M724.5 163.3h.15 M676.2 175.2h.15 M708.7 167.9h.15 M684.2 169.0h.15 M616.8 203.0h.15 M679.4 174.7h.15 M629.5 199.9h.15 M600.8 223.8h.15 M651.3 192.5h.15 M604.1 202.9h.15 M753.9 146.2h.15 M776.6 130.6h.15 M689.6 171.6h.15 M782.8 140.1h.15 M678.5 168.5h.15 M659.4 185.6h.15 M625.9 191.2h.15 M748.6 145.0h.15 M759.5 137.7h.15 M743.1 145.7h.15 M645.9 194.1h.15 M647.8 196.6h.15 M712.6 159.7h.15 M626.1 201.3h.15 M763.1 139.7h.15 M764.5 139.1h.15 M681.1 170.8h.15 M730.9 166.7h.15 M656.8 192.6h.15 M781.7 133.1h.15 M666.2 178.5h.15 M600.2 226.7h.15 M655.9 187.9h.15 M726.2 144.0h.15 M779.1 142.1h.15 M652.2 183.5h.15 M764.4 138.6h.15 M770.9 145.4h.15 M645.5 197.8h.15 M700.5 162.1h.15 M607.7 213.5h.15 M730.4 162.3h.15 M750.2 144.7h.15 M641.8 199.0h.15 M644.5 171.8h.15 M646.8 184.6h.15 M668.1 190.6h.15 M753.5 147.6h.15 M672.3 186.3h.15 M750.2 149.6h.15 M739.6 144.7h.15 M721.5 161.1h.15 M616.0 229.0h.15 M732.4 145.9h.15 M606.5 225.2h.15 M615.3 204.2h.15 M682.1 177.0h.15 M715.1 156.4h.15 M693.6 175.6h.15 M693.0 171.9h.15 M616.2 190.9h.15 M771.2 142.9h.15 M711.9 154.0h.15 M654.0 183.8h.15 M610.7 182.7h.15 M680.6 186.3h.15 M784.2 129.0h.15 M776.4 140.0h.15 M676.7 182.2h.15 M759.3 148.9h.15 M609.2 206.1h.15 M796.7 124.9h.15 M748.8 148.1h.15 M687.5 170.6h.15 M782.1 128.3h.15 M668.6 192.0h.15 M681.1 167.2h.15 M603.1 206.2h.15 M753.3 144.4h.15 M734.8 140.9h.15 M763.3 142.4h.15 M667.1 172.9h.15 M775.8 153.8h.15 M625.7 177.5h.15 M666.2 179.3h.15 M780.2 134.8h.15 M629.8 200.4h.15 M725.3 165.2h.15 M667.0 179.5h.15 M691.9 182.4h.15 M696.8 168.7h.15 M658.1 169.6h.15 M693.2 183.2h.15 M776.3 119.1h.15 M793.0 141.6h.15 M776.2 99.6h.15 M614.0 208.9h.15 M712.3 180.3h.15 M731.4 132.0h.15 M747.3 139.4h.15 M658.5 201.3h.15 M792.7 161.3h.15 M728.8 138.4h.15 M632.2 217.4h.15 M785.5 131.4h.15 M762.7 152.7h.15 M670.6 158.0h.15 M727.0 163.5h.15 M603.5 217.0h.15 M761.0 141.5h.15 M684.7 181.3h.15 M638.6 222.5h.15 M676.7 182.7h.15 M619.2 176.3h.15"/><path class="dust-cluster" d="M827.1 130.3h.15 M855.0 115.5h.15 M873.4 117.4h.15 M947.9 96.4h.15 M917.9 116.6h.15 M880.1 113.0h.15 M889.4 109.9h.15 M1005.5 81.8h.15 M999.4 92.2h.15 M943.9 94.7h.15 M878.6 100.5h.15 M819.6 105.2h.15 M941.5 80.8h.15 M847.4 111.0h.15 M913.7 84.6h.15 M1009.8 78.5h.15 M871.4 121.2h.15 M875.3 100.6h.15 M832.8 116.0h.15 M941.4 79.1h.15 M883.7 108.7h.15 M859.2 101.2h.15 M826.5 119.4h.15 M973.0 68.8h.15 M906.4 96.6h.15 M821.3 125.6h.15 M967.3 77.8h.15 M969.9 98.8h.15 M916.6 103.3h.15 M1007.4 89.5h.15 M995.8 87.3h.15 M1000.7 76.5h.15 M853.0 115.1h.15 M914.7 109.9h.15 M951.5 85.6h.15 M802.2 135.2h.15 M915.4 98.1h.15 M1005.7 73.8h.15 M990.5 108.3h.15 M935.8 73.2h.15 M815.5 126.3h.15 M931.1 85.5h.15 M847.1 110.4h.15 M892.1 106.3h.15 M867.4 119.4h.15 M876.1 106.8h.15 M845.7 107.7h.15 M939.6 90.7h.15 M915.6 103.0h.15 M893.0 103.8h.15 M996.4 77.7h.15 M848.1 108.3h.15 M1013.1 77.4h.15 M1016.4 66.1h.15 M812.1 118.7h.15 M938.2 93.7h.15 M805.5 116.3h.15 M930.9 107.2h.15 M870.4 110.7h.15 M1017.2 86.5h.15 M973.0 82.4h.15 M941.5 86.9h.15 M858.5 104.2h.15 M977.8 65.6h.15 M894.0 101.5h.15 M868.8 104.3h.15 M809.5 126.3h.15 M811.8 127.8h.15 M986.0 74.5h.15 M946.6 71.6h.15 M806.0 114.9h.15 M1009.9 59.1h.15 M997.7 55.4h.15 M934.9 81.9h.15 M886.7 106.7h.15 M821.7 121.0h.15 M917.4 93.9h.15 M808.0 117.7h.15 M977.1 73.1h.15 M950.1 96.8h.15 M1010.1 104.8h.15 M885.2 103.9h.15 M881.9 100.9h.15 M836.5 110.3h.15 M1008.7 71.6h.15 M922.9 101.3h.15 M925.5 82.7h.15 M815.7 130.6h.15 M1016.2 76.9h.15 M1019.9 73.6h.15 M891.2 83.8h.15 M940.3 77.6h.15 M919.8 112.1h.15 M851.3 133.3h.15 M871.7 106.5h.15 M955.7 88.8h.15 M902.0 123.8h.15 M935.4 61.4h.15 M922.0 111.9h.15 M928.0 73.0h.15 M812.4 112.7h.15 M919.7 83.0h.15 M932.0 100.1h.15 M829.5 80.6h.15 M968.5 64.3h.15 M986.2 85.7h.15 M828.2 138.5h.15 M959.5 94.8h.15 M985.1 95.2h.15 M802.6 116.8h.15 M926.4 107.3h.15 M828.8 99.5h.15 M858.3 111.8h.15 M941.9 59.9h.15 M986.3 77.4h.15 M948.7 98.2h.15 M878.9 109.0h.15 M948.7 101.2h.15 M986.7 91.8h.15 M996.8 76.1h.15 M970.9 100.4h.15 M904.9 109.3h.15"/></g></g><path stroke="#afc6df" stroke-width="1.7" d="M528.9 292.9h.1 M843.3 449.3h.1 M882.2 182.3h.1 M948.8 212.0h.1 M306.2 47.3h.1 M511.7 77.4h.1 M274.2 305.3h.1 M776.4 376.3h.1 M86.4 30.6h.1 M255.2 276.0h.1 M838.8 400.2h.1 M933.8 294.4h.1 M636.7 146.0h.1 M313.9 103.0h.1 M535.3 303.6h.1 M573.2 196.0h.1 M423.9 124.2h.1 M815.2 290.5h.1 M748.7 405.8h.1 M280.8 58.5h.1 M282.9 453.6h.1 M791.7 202.7h.1 M776.6 171.0h.1 M865.4 45.1h.1 M740.9 490.2h.1 M420.1 231.0h.1 M130.9 137.6h.1 M233.9 148.1h.1 M68.5 149.7h.1 M104.3 262.3h.1 M406.4 113.7h.1 M943.2 154.7h.1 M531.5 447.3h.1 M758.3 482.8h.1 M609.4 435.4h.1 M65.1 367.0h.1 M336.1 160.4h.1 M769.6 370.9h.1 M341.9 181.7h.1 M278.6 467.0h.1 M614.7 130.0h.1 M532.3 28.9h.1 M269.6 250.7h.1 M972.7 429.1h.1 M547.5 381.6h.1 M251.9 347.1h.1 M996.2 77.0h.1 M932.6 492.7h.1 M368.0 407.0h.1 M988.6 73.9h.1 M464.8 296.9h.1 M793.8 133.0h.1 M751.8 352.0h.1 M857.8 367.3h.1 M860.9 302.0h.1 M543.2 230.9h.1 M406.8 231.3h.1 M493.4 196.0h.1 M145.1 198.8h.1 M945.1 153.0h.1 M982.7 416.2h.1 M453.5 109.0h.1 M879.0 477.5h.1 M310.7 334.4h.1 M753.6 310.5h.1 M120.4 117.9h.1 M721.6 317.5h.1 M671.6 140.4h.1 M879.7 388.3h.1 M485.0 427.4h.1 M302.0 266.6h.1 M520.4 484.1h.1 M937.4 170.5h.1 M780.4 148.7h.1 M883.1 445.8h.1 M681.7 17.6h.1 M305.2 85.6h.1 M504.4 18.4h.1"/></defs><g id="shore-galaxy"><use href="#milky-way" mask="url(#login-cloud-cover)"/></g><use href="#shore-galaxy"/><use href="#login-cloud-pass" fill="#a9c3d0" opacity=".23"/><path stroke="#c1cfe2" stroke-width="1.4" d="M62.7 418.6h.1 M601.7 232.6h.1 M866.5 149.2h.1 M846.6 105.5h.1 M434.8 236.8h.1 M445.5 236.0h.1 M96.3 284.5h.1 M992.0 90.8h.1 M750.0 236.9h.1 M531.1 245.0h.1 M675.3 130.7h.1 M314.2 318.0h.1 M109.8 336.2h.1 M224.3 323.1h.1 M197.6 313.3h.1 M221.1 275.9h.1 M686.8 241.2h.1 M234.1 327.8h.1 M511.6 185.9h.1 M439.7 292.2h.1 M167.7 361.7h.1 M266.1 274.4h.1 M713.2 201.1h.1 M793.0 106.1h.1 M353.0 278.0h.1 M896.4 113.2h.1 M232.7 278.9h.1 M112.2 393.9h.1 M928.6 75.9h.1 M810.7 123.7h.1 M669.6 207.7h.1 M710.2 176.2h.1 M272.5 272.6h.1 M141.0 395.7h.1 M251.8 334.2h.1 M445.0 271.9h.1 M274.3 315.1h.1 M755.4 156.8h.1 M580.9 208.8h.1 M952.3 71.4h.1 M689.2 119.7h.1 M73.3 340.4h.1"/><path stroke="#eee1c4" stroke-width="2.5" d="M608.6 151.7h.1 M31.1 378.1h.1 M29.6 366.8h.1 M276.0 422.9h.1 M59.3 240.5h.1 M979.8 266.7h.1 M621.1 258.5h.1 M591.7 199.3h.1 M263.9 148.3h.1 M838.6 162.0h.1 M698.6 468.9h.1 M929.4 423.8h.1 M898.7 324.2h.1 M539.3 52.7h.1 M73.6 150.0h.1 M483.8 244.9h.1"/><g id="shore-star-clusters" fill="#d5e9f4">
      <path d="M192 88l1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2z"/>
      <circle cx="208" cy="87" r="1.3"/><circle cx="223" cy="94" r="1.6"/><circle cx="229" cy="108" r="1"/>
      <circle cx="567" cy="101" r="1.7"/><circle cx="579" cy="96" r="1"/><circle cx="585" cy="87" r="1.4"/>
      <circle cx="751" cy="245" r="1.5"/><circle cx="768" cy="250" r="1"/><circle cx="776" cy="242" r="1.8"/>
    </g></svg>
    <div class="distant-stars"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="high-clouds"></div>
    <div class="moon-scene"><i class="crescent"></i><i class="moon-cloud"></i></div><i class="meteor"></i>
    <div class="valley-mist"></div>
    <div class="lake"><svg class="galactic-reflection" viewBox="0 0 1000 500" preserveAspectRatio="none" fill="none" stroke-linecap="round"><g transform="translate(0 500) scale(1 -1)"><use href="#shore-galaxy"/><use href="#shore-star-clusters" opacity=".8"/></g></svg><div class="lake-clouds"><div class="high-clouds"></div></div><div class="reflected-valley"><div class="valley-mist"></div></div><div class="shore-fireflies reflected-fireflies"><i></i><i></i><i></i></div><i class="reflected-meteor"></i><div class="moon-reflection"><i></i><i></i><i></i><i></i><i></i></div></div>
    <div class="shore-fireflies"><i></i><i></i><i></i></div>
  </div>
  <div class="bench-scene">
  <svg class="waiting-couple" viewBox="0 0 260 125" role="group" aria-label="Meet by the lake">
    <defs>
      <linearGradient id="shore-rim" x1="1" y1="0" x2="0" y2=".85" gradientUnits="objectBoundingBox">
        <stop stop-color="#e8d4ac"/><stop offset=".45" stop-color="#879ba6"/><stop offset="1" stop-color="#304757"/>
      </linearGradient>
      <linearGradient id="evening-cloth" x2=".8" y2="1">
        <stop stop-color="#344959"/><stop offset=".6" stop-color="#203444"/><stop offset="1" stop-color="#142433"/>
      </linearGradient>
      <radialGradient id="boy-firelight" gradientUnits="userSpaceOnUse" cx="88" cy="36" r="14">
        <stop class="amber-cast left-glow"/><stop offset="1" stop-color="#101a26"/>
      </radialGradient>
      <radialGradient id="girl-firelight" gradientUnits="userSpaceOnUse" cx="137" cy="39" r="13">
        <stop class="amber-cast right-glow"/><stop offset="1" stop-color="#101a26"/>
      </radialGradient>
      <radialGradient id="boy-hand-light" gradientUnits="userSpaceOnUse" cx="109" cy="74" r="8">
        <stop class="amber-cast middle-glow"/><stop offset="1" stop-color="#101a26"/>
      </radialGradient>
      <radialGradient id="girl-hand-light" gradientUnits="userSpaceOnUse" cx="122" cy="74" r="8">
        <stop class="amber-cast middle-glow"/><stop offset="1" stop-color="#101a26"/>
      </radialGradient>
    </defs>
    <path fill="#101c27" d="M0 112Q45 98 97 102T188 110Q222 114 260 125H0Z"/>
    <g fill="#594a3c" stroke="#c5ad856b" stroke-width="1.2">
      <path d="M76 93h4l-1 13h-4zm67 0h4l2 13h-4z"/>
      <path fill="#625245" d="M73 89h77l4 4H69z"/>
      <path fill="#403830" d="M69 93h85v3H69z"/>
    </g>
    <g class="shore-couple" fill="#101a26" stroke="url(#shore-rim)" stroke-width=".85" stroke-linejoin="round">
      <g class="waiting-boy" tabindex="0" role="button" aria-label="Move him toward her to sign in">
<g transform="translate(82 75) scale(1 1)"><g class="stride-leg leg-0">
          <path fill="#293c4b" d="M-3-2Q0-4 4-1L3 13Q1 16-2 13Z"/>
          <g transform="translate(0 13)"><g class="stride-calf"><path fill="#293c4b" d="M-2-1Q1-2 3 0L2 13 0 15-2 14Z"/>
            <path fill="#28353e" d="M-2 12Q0 13 2 12L4 14Q8 14 8 16Q5 17-3 16Z"/></g></g>
        </g></g><g transform="translate(89 75) scale(1 1)"><g class="stride-leg leg-1">
          <path fill="#293c4b" d="M-3-2Q0-4 4-1L3 13Q1 16-2 13Z"/>
          <g transform="translate(0 13)"><g class="stride-calf"><path fill="#293c4b" d="M-2-1Q1-2 3 0L2 13 0 15-2 14Z"/>
            <path fill="#28353e" d="M-2 12Q0 13 2 12L4 14Q8 14 8 16Q5 17-3 16Z"/></g></g>
        </g></g>
        <g class="seated-heels">
          <path fill="#334452" d="M78 86q3-2 7 0l1 5q0 4-2 7L82 101q-2 2-5 0l-1-8q-2-4 0-7Z"/>
          <path fill="#353b41" d="M77 99q2 1 5 0l1 3q1 2-1 2h-5q-2-1 0-5Z"/>
          <path fill="none" stroke="#aa9a80" stroke-width=".55" d="M77 103.6q3 1 6 0"/>
          <path fill="#334452" d="M86 86q3-2 7 0l1 5q0 4-2 7L94 102q-2 2-5 0l-1-8q-2-4 0-7Z"/>
          <path fill="#353b41" d="M89 100q2 1 5 0l1 3q1 2-1 2h-5q-2-1 0-5Z"/>
          <path fill="none" stroke="#aa9a80" stroke-width=".55" d="M89 104.6q3 1 6 0"/>
        </g>
        <g class="bench-lap">
          <path fill="#293c4b" d="M77 73Q85 71 96 74L97 78Q95 81 89 81L79 81Q74 81 74 78Q74 75 77 73Z"/>
          <path fill="none" stroke="#60717a" stroke-width=".55" d="M77 78q5 2 10 1"/>
        </g>
        <g class="breathing-upper">
<path fill="url(#evening-cloth)" d="M77 78Q76 70 73 61Q71 51 78 48L83 45Q87 47 90 45L96 48Q101 51 100 59L98 77Q87 81 77 78Z"/>
        <path class="shirt-hem" fill="url(#evening-cloth)" d="M73 61Q73 69 75 76Q85 81 99 78L100 64"/>
        <path class="front-seam" fill="none" stroke-width=".65" stroke="#c4af87" d="M77 49Q79 54 86 55Q91 54 93 48M78 75Q87 78 97 75"/>
        <path class="back-seam" fill="none" stroke="#908879" stroke-width=".65" d="M78 49q7 4 15 0m-17 7q1 6 4 8m15 3-3 6"/>
        <g transform="translate(85 47) scale(.86) translate(-85 -47)">
        <g class="boy-profile"><g transform="translate(85 47) scale(1 1)" stroke-linejoin="round">
          <path fill="#ccab89" d="M-5 0v-6q-8 -3 -8 -14q0 -12 13 -12q13 0 14 13q0 12 -11 14v5Z"/>
          <path class="breeze-lock" fill="#383039" stroke="#79695c" stroke-width=".45" style="transform-origin:-5px -28px;--gust:10deg" d="M-5 -28q-4-6-9-5 4 1 5 6z"/>
          <path fill="#383039" d="M-13 -13Q-17 -25 -8 -29Q-12 -34 -5 -32Q-1 -32 1 -30Q10 -32 14 -24Q17 -18 12 -15Q10 -16 9 -20Q6 -15 1 -16L2 -20Q-2 -16 -6 -17L-8 -11Z"/>
          <path fill="none" stroke="#876c5c" stroke-width=".9" d="M-10 -24q3 -5 9 -5"/>
          <g class="open-eye"><ellipse cx="7" cy="-14" rx="1.45" ry="2" fill="#372e32" stroke="none"/>
          <circle cx="7.4" cy="-14.7" r=".45" fill="#fff3d4" stroke="none"/></g>
          <path class="smiling-eye" fill="none" stroke="#48363a" stroke-width="1.15" stroke-linecap="round" d="M4.8 -13.7q2 -2.6 4.2 -.3"/>
          <ellipse cx="3" cy="-10" rx="2.4" ry="1.1" fill="#c58f68" stroke="none"/>
          <path class="little-smile" fill="none" stroke="#785044" stroke-linecap="round" d="M8 -9q2 1.4 4 -.5"/>
        </g></g>
        <g class="lake-facing">
          <path fill="#aa896e" d="M80 37h10l1 10q-5 4-11 0z"/>
          <path class="breeze-lock" fill="#37343a" stroke="#79695c" stroke-width=".45" style="transform-origin:81px 21px;--gust:10deg" d="M81 20q-4-5-8-5 3 2 4 6z"/>
          <path fill="#37343a" d="M74 33q-4-12 6-15l-2-2q5-1 8 1 10-2 13 8 2 6-2 12l-2-2q-1 5-5 7l-1-2-3 3-2-2-3 1q-4-3-5-8l-1 2z"/>
          <path fill="none" stroke="#796655" stroke-width=".8" d="M76 28q1-8 9-9m3 1q8 1 8 9m-17 3q1 5 4 7"/>
        </g>
        </g>
        <g class="reaching-arm boy-arm"><path d="M95 52Q98 52 99 57L101 64Q103 67 107 71L109 72Q111 72 111 74L110 75 108 75Q106 75 106 73L98 68Q96 67 95 64L92 57Q91 54 95 52Z"/></g>
        </g>
<rect class="figure-hit" x="68" y="20" width="43" height="88" rx="12" fill="transparent" stroke="none"/>
      </g>
      <g class="waiting-girl" tabindex="0" role="button" aria-label="Move her toward him to sign in">
<g transform="translate(137 76) scale(-1 1)"><g class="stride-leg leg-0">
          <path fill="#514744" d="M-3-2Q0-4 4-1L3 13Q1 16-2 13Z"/>
          <g transform="translate(0 13)"><g class="stride-calf"><path fill="#514744" d="M-2-1Q1-2 3 0L2 13 0 15-2 14Z"/>
            <path fill="#28353e" d="M-2 12Q0 13 2 12L4 14Q8 14 8 16Q5 17-3 16Z"/></g></g>
        </g></g><g transform="translate(144 76) scale(-1 1)"><g class="stride-leg leg-1">
          <path fill="#514744" d="M-3-2Q0-4 4-1L3 13Q1 16-2 13Z"/>
          <g transform="translate(0 13)"><g class="stride-calf"><path fill="#514744" d="M-2-1Q1-2 3 0L2 13 0 15-2 14Z"/>
            <path fill="#28353e" d="M-2 12Q0 13 2 12L4 14Q8 14 8 16Q5 17-3 16Z"/></g></g>
        </g></g>
        <g class="seated-heels">
          <path fill="#524947" d="M125 86q3-2 7 0l1 5q0 4-2 7L130 102q-2 2-5 0l-1-8q-2-4 0-7Z"/>
          <path fill="#353b41" d="M125 100q2 1 5 0l1 3q1 2-1 2h-5q-2-1 0-5Z"/>
          <path fill="none" stroke="#aa9a80" stroke-width=".55" d="M125 104.6q3 1 6 0"/>
          <path fill="#524947" d="M132 86q3-2 7 0l1 5q0 4-2 7L139 101q-2 2-5 0l-1-8q-2-4 0-7Z"/>
          <path fill="#353b41" d="M134 99q2 1 5 0l1 3q1 2-1 2h-5q-2-1 0-5Z"/>
          <path fill="none" stroke="#aa9a80" stroke-width=".55" d="M134 103.6q3 1 6 0"/>
        </g>

        <g class="reaching-arm girl-arm"><path d="M136 54Q139 55 137 59L133 67Q132 69 130 70L124 74Q123 76 121 76L120 75 121 73 123 72Q127 69 129 66L132 56Q133 53 136 54Z"/></g>
        <g class="breathing-upper">
<g class="shore-lean"><path class="dress-hem" fill="url(#evening-cloth)" d="M126 86Q130 77 133 64Q131 55 136 51L141 48Q146 51 149 52Q152 55 151 61Q152 74 159 88Q154 91 148 89Q143 91 137 88Q131 89 126 86Z"/>
        <path fill="none" stroke-width=".65" stroke="#cab891" d="M135 53Q136 59 141 55Q146 60 148 53M134 63Q141 66 150 64M139 69Q138 78 135 85M145 69Q145 80 150 87"/>
        <g class="shore-head"><g transform="translate(141 51) scale(.86) translate(-141 -51)">
        <g class="girl-profile"><g transform="translate(141 51) scale(-1 1)" stroke-linejoin="round">
          <path fill="#ccab89" d="M-5 0v-6q-8 -3 -8 -14q0 -12 13 -12q13 0 14 13q0 12 -11 14v5Z"/>
          <path class="breeze-lock" fill="#383039" stroke="#79695c" stroke-width=".45" style="transform-origin:-12px -14px;--gust:13deg" d="M-12 -14q-1 9-8 12 6 1 9-6z"/>
          <path fill="#383039" d="M-14 -10Q-19 -27 -5 -30Q10 -35 14 -21Q16 -12 12 -8Q10 -10 9 -18Q5 -16 0 -17L2 -21Q-2 -17 -7 -16Q-6 -7 -11 -4Q-16 -2 -17 -5Q-14 -5 -14 -10Z"/>
          <path fill="none" stroke="#876c5c" stroke-width=".9" d="M-10 -24q3 -5 9 -5"/>
          <g class="open-eye"><ellipse cx="7" cy="-14" rx="1.45" ry="2" fill="#372e32" stroke="none"/>
          <circle cx="7.4" cy="-14.7" r=".45" fill="#fff3d4" stroke="none"/></g>
          <path class="smiling-eye" fill="none" stroke="#48363a" stroke-width="1.15" stroke-linecap="round" d="M4.8 -13.7q2 -2.6 4.2 -.3"/>
          <ellipse cx="3" cy="-10" rx="2.4" ry="1.1" fill="#c58f68" stroke="none"/>
          <path class="little-smile" fill="none" stroke="#785044" stroke-linecap="round" d="M8 -9q2 1.4 4 -.5"/><path class="ribbon-tail" style="transform-origin:-11px -20px;--gust:13deg" fill="#c3a366" stroke-width=".4" d="M-11 -20q-1 4-4 7l2-.3.6 1.4q2-4 2.7-7.6Z"/>
          <path fill="#dec687" d="M-11 -20q-6 -6 -6 0t6 1q5 4 5 -1t-5 0Z"/>
        </g></g>
        <g class="lake-facing">
          <path class="breeze-lock" fill="#493b3a" stroke="#79695c" stroke-width=".45" style="transform-origin:154px 43px;--gust:-14deg" d="M154 43q3 10 10 11-5 3-10-4z"/>
          <path fill="#493b3a" d="M132 33q0-12 10-13 12-1 14 12 1 10 4 16 2 5 0 8-2-2-3-3 1 5-3 7-4-4-7-4-8 1-14-4 3-4 1-10z"/>
          <path fill="none" stroke="#806951" stroke-width=".85" d="M136 31q0-6 6-8m4 1q6 2 6 11t4 16m-15-12q-1 8 3 12"/>
          <path class="ribbon-tail" style="transform-origin:148px 35px;--gust:-13deg" fill="#c3a366" stroke-width=".4" d="M148 35q1 5 4.4 8l-2-.5-.4 1.4q-3.3-4-3.4-8Z"/>
          <path fill="#c7a776" stroke="#92734e" stroke-width=".55" d="M148 35q-6-5-7-2 0 4 6 4-3 5 0 6l2-6q5 2 6-1t-7-1z"/>
        </g>
        </g>
        </g></g>

        </g>
<rect class="figure-hit" x="123" y="20" width="43" height="88" rx="12" fill="transparent" stroke="none"/>
      </g>
      <g class="breathing-upper embrace-breath">
<g class="shoulder-embrace" aria-hidden="true" pointer-events="none">
        <path fill="#344550" d="M98 60Q100 58 103 60Q108 63 113 64Q117 64 123 61L125 64Q119 67 114 68Q111 69 108 67L100 65Q97 64 98 60Z"/>
        <path fill="none" stroke="#819099" stroke-width=".48" d="M110 66q2 .4 3 1.5m9-6 1.4 3.4"/>
        <g class="embrace-hand" fill="#b89779" stroke="#796653" stroke-width=".52">
          <path d="M123 61.5q2.4-1 4.3.4 1.6 1 2.5 3.2.4 1.1-.4 1.2-.5.1-1-.7l-1.4-1.5q1.1 2 .3 2.1-.5.2-1.1-.7l-1.1-1.3q-1.5.2-2.8-.8Z"/>
        </g>
      </g></g>

    </g>
    <g class="bench-back" fill="#524537" stroke="#988269" stroke-width=".65" pointer-events="none">
      <path d="M74 73h2v32h-2zm73 0h2v32h-2z"/>
      <rect x="68" y="73" width="87" height="3.6" rx="1"/>
      <rect x="68" y="78.3" width="87" height="3.3" rx="1"/>
    </g>
  </svg>
  </div>
`;
  if (!script.hasAttribute('data-partner-scene')) {
    const bench = template.content.querySelector('.bench-scene');
    const figures = [...bench.querySelectorAll('.waiting-boy, .waiting-girl')];
    let drag;
    function meet() {
      bench.dispatchEvent(new CustomEvent('couple-meet', {bubbles:true,composed:true}));
    }
    bench.addEventListener('reset-couple', () => {
      drag = null;
      for (const figure of figures) { figure.style.removeProperty('--start'); stride(figure,0); }
    });
    function stride(figure, distance) {
      const wave = Math.sin(distance * Math.PI / 14);
      figure.style.setProperty('--arm-swing', (wave * 10) + 'deg');
      figure.style.setProperty('--swing', (wave * 23) + 'deg');
      figure.style.setProperty('--bend-a', (Math.max(0, wave) * 24) + 'deg');
      figure.style.setProperty('--bend-b', (Math.max(0, -wave) * 24) + 'deg');
    }
    function sceneX(event) {
      const svg = bench.querySelector('svg');
      return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()).x;
    }
    figures.forEach((figure, index) => {
      const direction = index === 0 ? 1 : -1;
      const start = index === 0 ? -28 : 32;
      function reset() {
        drag = null;
        figure.style.removeProperty('--start');
        stride(figure, 0);
      }
      figure.addEventListener('pointerdown', event => {
        if (drag || !event.isPrimary || event.button !== 0) return;
        drag = {id: event.pointerId, origin: sceneX(event), moved: false};
        figure.setPointerCapture(event.pointerId);
      });
      figure.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        const delta = sceneX(event) - drag.origin;
        if (Math.abs(delta) > 3) drag.moved = true;
        const travel = Math.max(0, Math.min(73, direction * delta));
        figure.style.setProperty('--start', (start + direction * travel) + 'px');
        stride(figure, travel);
        if (travel >= 73) { drag = null; meet(); }
      });
      figure.addEventListener('pointerup', event => {
        if (drag?.id !== event.pointerId) return;
        reset();
      });
      figure.addEventListener('lostpointercapture', event => {
        if (drag?.id === event.pointerId) reset();
      });
      figure.addEventListener('keydown', event => {
        if (event.key !== (index === 0 ? 'ArrowRight' : 'ArrowLeft')) return;
        event.preventDefault();
        const travel = Math.min(73, Math.abs(parseFloat(figure.style.getPropertyValue('--start') || start) - start) + 8);
        figure.style.setProperty('--start', (start + direction * travel) + 'px');
        stride(figure, travel);
        if (travel === 73) meet();
      });
      figure.addEventListener('blur', () => { if (!drag) reset(); });
    });

    if (script.coverHost) script.coverHost.replaceChildren(template.content);
    else script.replaceWith(template.content);
    return;
  }

  const host = script.parentElement;
  const desktop = matchMedia('(min-width: 1041px)');
  function mount() {
    if (!desktop.matches || host.shadowRoot) return;
    const root = host.attachShadow({mode: 'open'});
    for (const href of ['/stars.css', '/daylight.css', '/partner-scene.css']) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      root.append(link);
    }
    const clock = document.createElement('div');
    clock.className = 'scene-clock homecoming';
    const sky = document.createElement('div');
    sky.className = 'sky';
    sky.append(template.content);
    clock.append(sky);
    root.append(clock);
    const sync = () => { clock.dataset.daylight = document.documentElement.dataset.daylight; };
    sync();
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-daylight']
    });
    desktop.removeEventListener('change', mount);
  }
  desktop.addEventListener('change', mount);
  mount();
})();
