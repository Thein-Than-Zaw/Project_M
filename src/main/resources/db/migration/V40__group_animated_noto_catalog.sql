UPDATE gift_catalog SET active = false WHERE pack IN ('bunhd','blobfox','mochi','neocat');
UPDATE gift_catalog SET pack = 'love' WHERE code IN ('noto-beating-heart','noto-love-letter');
UPDATE gift_catalog SET pack = 'gestures' WHERE code = 'noto-heart-hands';
UPDATE gift_catalog SET pack = 'cats' WHERE code = 'noto-kissing-cat';
INSERT INTO gift_catalog (code, pack, name, asset_path) VALUES
('noto-two-hearts', 'love', 'Two Hearts', '/stickers/noto/two-hearts.png'),
('noto-sparkling-heart', 'love', 'Sparkling Heart', '/stickers/noto/sparkling-heart.png'),
('noto-blowing-a-kiss', 'faces', 'Blowing A Kiss', '/stickers/noto/blowing-a-kiss.png'),
('noto-smiling-with-hearts', 'faces', 'Smiling With Hearts', '/stickers/noto/smiling-with-hearts.png'),
('noto-tears-of-joy', 'faces', 'Tears Of Joy', '/stickers/noto/tears-of-joy.png'),
('noto-blush', 'faces', 'Blush', '/stickers/noto/blush.png'),
('noto-wave', 'gestures', 'Wave', '/stickers/noto/wave.png'),
('noto-clap', 'gestures', 'Clap', '/stickers/noto/clap.png'),
('noto-thumbs-up', 'gestures', 'Thumbs Up', '/stickers/noto/thumbs-up.png'),
('noto-heart-eyes-cat', 'cats', 'Heart Eyes Cat', '/stickers/noto/heart-eyes-cat.png'),
('noto-joyful-cat', 'cats', 'Joyful Cat', '/stickers/noto/joyful-cat.png'),
('noto-smirking-cat', 'cats', 'Smirking Cat', '/stickers/noto/smirking-cat.png');
