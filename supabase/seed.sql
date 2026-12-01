-- =====================================================================
-- NEXORA: demo data (6 categories, 10 brands, 30 products)   (run THIRD)
-- Generated from src/data/*.js so the database matches the website.
-- Safe to run again: it first removes the old demo catalogue rows.
-- =====================================================================

begin;

delete from public.product_images;
delete from public.products;
delete from public.brands;
delete from public.categories;

insert into public.categories (name, slug, description, image_url, image_alt, sort_order) values
  ($q$Audio Devices$q$, $q$audio-devices$q$, $q$Headphones, earbuds and speakers$q$, $q$https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop$q$, $q$Black wireless headphones on a yellow background$q$, 1),
  ($q$Smart Wearables$q$, $q$smart-wearables$q$, $q$Smartwatches and fitness bands$q$, $q$https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=800&q=80&auto=format&fit=crop$q$, $q$Smartwatch with a light green strap$q$, 2),
  ($q$Charging & Power$q$, $q$charging-power$q$, $q$Power banks, chargers and cables$q$, $q$https://images.unsplash.com/photo-1706275399494-fb26bbc5da63?w=800&q=80&auto=format&fit=crop$q$, $q$Silver aluminium power bank$q$, 3),
  ($q$Gaming Gear$q$, $q$gaming-gear$q$, $q$Mice, keyboards, headsets and controllers$q$, $q$https://images.unsplash.com/photo-1768166206522-dfffc0783b0c?w=800&q=80&auto=format&fit=crop$q$, $q$White wireless game controller on black$q$, 4),
  ($q$Computer Accessories$q$, $q$computer-accessories$q$, $q$Work-desk essentials$q$, $q$https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80&auto=format&fit=crop$q$, $q$Grey wireless computer mouse$q$, 5),
  ($q$Smart Home$q$, $q$smart-home$q$, $q$Speakers, cameras, lights and climate$q$, $q$https://images.unsplash.com/photo-1712294252418-680891540aa8?w=800&q=80&auto=format&fit=crop$q$, $q$Smart LED bulb glowing pink and orange$q$, 6);

insert into public.brands (name, slug) values
  ($q$Auralyn$q$, $q$auralyn$q$),
  ($q$Sonavo$q$, $q$sonavo$q$),
  ($q$Vexa$q$, $q$vexa$q$),
  ($q$Pulso$q$, $q$pulso$q$),
  ($q$Voltrix$q$, $q$voltrix$q$),
  ($q$Corelink$q$, $q$corelink$q$),
  ($q$Nyxon$q$, $q$nyxon$q$),
  ($q$Orvio$q$, $q$orvio$q$),
  ($q$Lumora$q$, $q$lumora$q$),
  ($q$Hivo$q$, $q$hivo$q$);

-- p01: Studio ANC Wireless Headphones
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Studio ANC Wireless Headphones$q$, $q$auralyn-studio-anc-wireless-headphones$q$, $q$Premium noise cancelling headphones with 30-hour battery life.$q$, $q$The Auralyn Studio ANC blocks out traffic, chatter and engine noise so you can focus on your music. Soft memory-foam ear cushions keep long listening sessions comfortable, and fast charging gives you 3 hours of play from a 10-minute charge.$q$,
  array[$q$Adaptive active noise cancelling$q$, $q$Up to 30 hours of battery life$q$, $q$10-minute charge = 3 hours of playback$q$, $q$Multipoint pairing with two devices$q$]::text[],
  $q$[["Type","Over-ear, wireless"],["Noise cancelling","Adaptive ANC"],["Battery","Up to 30 hours"],["Charging","USB-C, fast charge"],["Bluetooth","5.3, multipoint"],["Weight","250 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$audio-devices$q$),
  (select id from public.brands where slug = $q$auralyn$q$),
  109999, 99999, 14, 4.8, 412, true,
  $q$2026-10-02T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$auralyn-studio-anc-wireless-headphones$q$), $q$https://images.unsplash.com/photo-1624978960894-bed9218acd39?w=1200&q=80&auto=format&fit=crop$q$, $q$Black wireless headphones with orange accents on a dark background$q$, 0);

-- p02: Beat On-Ear Wireless Headphones
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Beat On-Ear Wireless Headphones$q$, $q$sonavo-beat-on-ear-wireless-headphones$q$, $q$Lightweight wireless headphones with punchy bass for everyday listening.$q$, $q$Sonavo Beat is built for daily commutes and study sessions. The foldable design slips into any bag, and the bass-boost tuning makes every track feel full without needing extra volume.$q$,
  array[$q$Deep bass tuning$q$, $q$Up to 40 hours of playback$q$, $q$Foldable, travel-friendly design$q$, $q$Built-in mic for calls$q$]::text[],
  $q$[["Type","On-ear, wireless"],["Battery","Up to 40 hours"],["Charging","USB-C"],["Bluetooth","5.3"],["Weight","160 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$audio-devices$q$),
  (select id from public.brands where slug = $q$sonavo$q$),
  14999, 12499, 40, 4.5, 236, false,
  $q$2026-06-14T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$sonavo-beat-on-ear-wireless-headphones$q$), $q$https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80&auto=format&fit=crop$q$, $q$Black wireless headphones on a yellow background$q$, 0);

-- p03: Buds Lite True Wireless Earbuds
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Buds Lite True Wireless Earbuds$q$, $q$sonavo-buds-lite-true-wireless-earbuds$q$, $q$Compact true wireless earbuds with a pocket-size charging case.$q$, $q$Sonavo Buds Lite gives you clear sound and easy touch controls at a friendly price. The charging case adds extra battery so you can listen all day, and the sweat-resistant design is ready for the gym.$q$,
  array[$q$Touch controls on each earbud$q$, $q$Up to 24 hours with the case$q$, $q$IPX4 sweat resistance$q$, $q$Low-latency game mode$q$]::text[],
  $q$[["Type","True wireless earbuds"],["Battery","6 h (24 h with case)"],["Water resistance","IPX4"],["Bluetooth","5.3"],["Charging","USB-C"]]$q$::jsonb,
  (select id from public.categories where slug = $q$audio-devices$q$),
  (select id from public.brands where slug = $q$sonavo$q$),
  6499, 5499, 65, 4.3, 518, false,
  $q$2026-05-03T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$sonavo-buds-lite-true-wireless-earbuds$q$), $q$https://images.unsplash.com/photo-1640901821270-6e9c47fbdc07?w=1200&q=80&auto=format&fit=crop$q$, $q$Black wireless earbuds in an open charging case$q$, 0);

-- p04: Boom Portable Bluetooth Speaker
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Boom Portable Bluetooth Speaker$q$, $q$auralyn-boom-portable-bluetooth-speaker$q$, $q$Room-filling 360° sound in a water-resistant portable speaker.$q$, $q$The Auralyn Boom fills a room or a rooftop with rich, clear 360° sound. It is waterproof and dustproof, so it can go to the beach, the park or the kitchen, and it plays for up to 16 hours on a single charge.$q$,
  array[$q$360° room-filling sound$q$, $q$IP67 waterproof and dustproof$q$, $q$Up to 16 hours of playtime$q$, $q$Pair two speakers for stereo$q$]::text[],
  $q$[["Output","30 W"],["Battery","Up to 16 hours"],["Water resistance","IP67"],["Bluetooth","5.3"],["Weight","540 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$audio-devices$q$),
  (select id from public.brands where slug = $q$auralyn$q$),
  39999, null, 22, 4.7, 301, true,
  $q$2026-09-18T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$auralyn-boom-portable-bluetooth-speaker$q$), $q$https://images.unsplash.com/photo-1507878566509-a0dbe19677a5?w=1200&q=80&auto=format&fit=crop$q$, $q$Black and grey portable Bluetooth speaker$q$, 0);

-- p05: Quiet 30 ANC Over-Ear Headphones
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Quiet 30 ANC Over-Ear Headphones$q$, $q$sonavo-quiet-30-anc-over-ear-headphones$q$, $q$Affordable active noise cancelling headphones with 50-hour battery.$q$, $q$Sonavo Quiet 30 brings real noise cancelling to a budget-friendly price. Switch between ANC and transparency mode with one button, and enjoy up to 50 hours of music between charges.$q$,
  array[$q$Hybrid active noise cancelling$q$, $q$Transparency mode$q$, $q$Up to 50 hours of battery$q$, $q$Soft protein-leather cushions$q$]::text[],
  $q$[["Type","Over-ear, wireless"],["Noise cancelling","Hybrid ANC"],["Battery","Up to 50 hours"],["Bluetooth","5.2"],["Weight","260 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$audio-devices$q$),
  (select id from public.brands where slug = $q$sonavo$q$),
  22999, 19999, 3, 4.6, 189, false,
  $q$2026-04-21T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$sonavo-quiet-30-anc-over-ear-headphones$q$), $q$https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=1200&q=80&auto=format&fit=crop$q$, $q$Silver and black over-ear headphones on a dark surface$q$, 0);

-- p06: Watch Pro 44mm Smartwatch
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Watch Pro 44mm Smartwatch$q$, $q$vexa-watch-pro-44mm-smartwatch$q$, $q$Premium smartwatch with always-on display, GPS and health tracking.$q$, $q$Vexa Watch Pro keeps calls, messages, workouts and health data on your wrist. The bright always-on display is easy to read outdoors, and built-in GPS tracks runs without your phone.$q$,
  array[$q$Bright always-on AMOLED display$q$, $q$Heart rate, SpO2 and sleep tracking$q$, $q$Built-in GPS$q$, $q$Water resistant to 50 m$q$]::text[],
  $q$[["Display","1.9\" AMOLED, always-on"],["Case size","44 mm"],["Battery","Up to 2 days"],["Water resistance","5 ATM"],["Sensors","Heart rate, SpO2, GPS"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-wearables$q$),
  (select id from public.brands where slug = $q$vexa$q$),
  89999, null, 9, 4.7, 264, false,
  $q$2026-08-27T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$vexa-watch-pro-44mm-smartwatch$q$), $q$https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=1200&q=80&auto=format&fit=crop$q$, $q$Smartwatch with a colourful app screen and dark woven band$q$, 0);

-- p07: Watch Active 40mm Smartwatch
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Watch Active 40mm Smartwatch$q$, $q$vexa-watch-active-40mm-smartwatch$q$, $q$Slim, lightweight smartwatch for fitness and everyday style.$q$, $q$Vexa Watch Active is light enough to wear all day and night. It tracks over 90 workout types, reminds you to move, and shows your notifications at a glance.$q$,
  array[$q$90+ workout modes$q$, $q$24/7 heart rate and sleep tracking$q$, $q$Up to 3 days of battery$q$, $q$Swappable quick-release straps$q$]::text[],
  $q$[["Display","1.6\" AMOLED"],["Case size","40 mm"],["Battery","Up to 3 days"],["Water resistance","5 ATM"],["Weight","26 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-wearables$q$),
  (select id from public.brands where slug = $q$vexa$q$),
  74999, 67999, 12, 4.6, 175, true,
  $q$2026-10-20T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$vexa-watch-active-40mm-smartwatch$q$), $q$https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=1200&q=80&auto=format&fit=crop$q$, $q$Smartwatch with a light green strap showing the time$q$, 0);

-- p08: Band 8 Fitness Tracker
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Band 8 Fitness Tracker$q$, $q$pulso-band-8-fitness-tracker$q$, $q$Everyday fitness band with 16-day battery life.$q$, $q$Pulso Band 8 tracks steps, heart rate, sleep and stress without getting in your way. Its battery lasts up to 16 days, so you can forget about charging and focus on your goals.$q$,
  array[$q$Up to 16 days of battery$q$, $q$Heart rate and sleep tracking$q$, $q$150+ sport modes$q$, $q$Water resistant to 50 m$q$]::text[],
  $q$[["Display","1.6\" AMOLED"],["Battery","Up to 16 days"],["Water resistance","5 ATM"],["Weight","27 g (with strap)"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-wearables$q$),
  (select id from public.brands where slug = $q$pulso$q$),
  11999, 9999, 80, 4.4, 640, false,
  $q$2026-03-11T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$pulso-band-8-fitness-tracker$q$), $q$https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=1200&q=80&auto=format&fit=crop$q$, $q$Black fitness tracker band with a lit display$q$, 0);

-- p09: Trek GPS Sports Watch
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Trek GPS Sports Watch$q$, $q$pulso-trek-gps-sports-watch$q$, $q$Rugged GPS sports watch for running, hiking and training.$q$, $q$Pulso Trek is made for outdoor training. Accurate dual-band GPS tracks your route, and the tough case handles rain, mud and long trails with up to 14 days of battery.$q$,
  array[$q$Dual-band GPS for accurate routes$q$, $q$Up to 14 days of battery$q$, $q$Training load and recovery insights$q$, $q$Tough, scratch-resistant glass$q$]::text[],
  $q$[["Display","1.75\" AMOLED"],["GPS","Dual-band"],["Battery","Up to 14 days"],["Water resistance","5 ATM"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-wearables$q$),
  (select id from public.brands where slug = $q$pulso$q$),
  44999, null, 17, 4.5, 122, false,
  $q$2026-07-08T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$pulso-trek-gps-sports-watch$q$), $q$https://images.unsplash.com/photo-1690016424217-03f4d9427a6a?w=1200&q=80&auto=format&fit=crop$q$, $q$Fitness smartwatch showing activity rings on a wrist$q$, 0);

-- p10: Fit Lite Smart Watch
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Fit Lite Smart Watch$q$, $q$pulso-fit-lite-smart-watch$q$, $q$Budget-friendly smartwatch with calls and health tracking.$q$, $q$Pulso Fit Lite brings the essentials at an easy price: Bluetooth calling, step and heart rate tracking, and dozens of watch faces to match your style.$q$,
  array[$q$Bluetooth calling$q$, $q$Heart rate and step tracking$q$, $q$100+ watch faces$q$, $q$Up to 7 days of battery$q$]::text[],
  $q$[["Display","1.83\" IPS"],["Battery","Up to 7 days"],["Water resistance","IP68"],["Calling","Bluetooth"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-wearables$q$),
  (select id from public.brands where slug = $q$pulso$q$),
  8999, 7499, 0, 4.2, 96, false,
  $q$2026-02-16T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$pulso-fit-lite-smart-watch$q$), $q$https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=1200&q=80&auto=format&fit=crop$q$, $q$Black smartwatch with app icons on a white background$q$, 0);

-- p11: PowerCore 24,000mAh 140W Power Bank
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$PowerCore 24,000mAh 140W Power Bank$q$, $q$voltrix-powercore-24000mah-140w-power-bank$q$, $q$High-capacity 140W power bank that can charge a laptop.$q$, $q$Voltrix PowerCore has enough power to charge a laptop, a phone and earbuds at the same time. Its 24,000mAh capacity covers long trips, and 140W output charges a laptop almost as fast as the wall charger.$q$,
  array[$q$140W total output, laptop-ready$q$, $q$24,000mAh capacity$q$, $q$Charge 3 devices at once$q$, $q$Smart display shows battery %$q$]::text[],
  $q$[["Capacity","24,000mAh"],["Max output","140 W"],["Ports","2× USB-C, 1× USB-A"],["Weight","630 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$charging-power$q$),
  (select id from public.brands where slug = $q$voltrix$q$),
  34999, 31999, 25, 4.8, 210, true,
  $q$2026-09-30T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$voltrix-powercore-24000mah-140w-power-bank$q$), $q$https://images.unsplash.com/photo-1706275399494-fb26bbc5da63?w=1200&q=80&auto=format&fit=crop$q$, $q$Silver aluminium power bank$q$, 0);

-- p12: Nano 65W GaN USB-C Charger
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Nano 65W GaN USB-C Charger$q$, $q$voltrix-nano-65w-gan-usb-c-charger$q$, $q$Compact 65W charger for laptop, tablet and phone.$q$, $q$Voltrix Nano uses GaN technology to fit 65W of power into a charger the size of a phone charger. One charger is enough for your laptop, tablet and phone.$q$,
  array[$q$65W fast charging$q$, $q$Small GaN design$q$, $q$Works with laptops, tablets and phones$q$, $q$Overheat protection$q$]::text[],
  $q$[["Max output","65 W"],["Ports","1× USB-C"],["Technology","GaN"],["Plug","Two-pin"]]$q$::jsonb,
  (select id from public.categories where slug = $q$charging-power$q$),
  (select id from public.brands where slug = $q$voltrix$q$),
  12999, null, 48, 4.7, 154, false,
  $q$2026-05-25T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$voltrix-nano-65w-gan-usb-c-charger$q$), $q$https://images.unsplash.com/photo-1586254116951-5263e2cdb44c?w=1200&q=80&auto=format&fit=crop$q$, $q$White wall charger on a yellow wall$q$, 0);

-- p13: 20,000mAh 22.5W Fast-Charge Power Bank
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$20,000mAh 22.5W Fast-Charge Power Bank$q$, $q$corelink-20000mah-22-5w-fast-charge-power-bank$q$, $q$Reliable 20,000mAh power bank with a 3-in-1 cable included.$q$, $q$Corelink's power bank charges a typical phone 4 to 5 times. The included 3-in-1 cable charges almost any phone, so one wire is all you carry.$q$,
  array[$q$20,000mAh capacity$q$, $q$22.5W fast charging$q$, $q$3-in-1 charging cable included$q$, $q$LED battery indicator$q$]::text[],
  $q$[["Capacity","20,000mAh"],["Max output","22.5 W"],["Included cable","3-in-1 (USB-C, Lightning, Micro-USB)"],["Weight","420 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$charging-power$q$),
  (select id from public.brands where slug = $q$corelink$q$),
  8999, 7999, 60, 4.4, 287, false,
  $q$2026-01-19T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$corelink-20000mah-22-5w-fast-charge-power-bank$q$), $q$https://images.unsplash.com/photo-1760708825913-65a50b3dc39b?w=1200&q=80&auto=format&fit=crop$q$, $q$White power bank with three charging cables$q$, 0);

-- p14: 15W Fast Wireless Charging Pad
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$15W Fast Wireless Charging Pad$q$, $q$voltrix-15w-fast-wireless-charging-pad$q$, $q$Slim wireless charger: just place your phone down to charge.$q$, $q$The Voltrix wireless pad charges any Qi-enabled phone or earbuds case without plugging in. A soft light shows charging status, and the non-slip top keeps your phone in place.$q$,
  array[$q$15W fast wireless charging$q$, $q$Works with Qi phones and earbuds$q$, $q$Non-slip surface$q$, $q$Foreign object detection for safety$q$]::text[],
  $q$[["Max output","15 W"],["Standard","Qi"],["Input","USB-C"],["Diameter","10 cm"]]$q$::jsonb,
  (select id from public.categories where slug = $q$charging-power$q$),
  (select id from public.brands where slug = $q$voltrix$q$),
  5999, 4999, 11, 4.6, 88, false,
  $q$2026-06-02T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$voltrix-15w-fast-wireless-charging-pad$q$), $q$https://images.unsplash.com/photo-1591290619618-904f6dd935e3?w=1200&q=80&auto=format&fit=crop$q$, $q$Round white wireless charging pad on a wooden table$q$, 0);

-- p15: 100W USB-C to USB-C Cable 2m
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$100W USB-C to USB-C Cable 2m$q$, $q$corelink-100w-usb-c-to-usb-c-cable-2m$q$, $q$Durable USB-C to USB-C cable for 100W fast charging.$q$, $q$Corelink's reinforced cable is built to survive daily bending and travel. It supports 100W charging for laptops and fast data transfer for phones and tablets.$q$,
  array[$q$100W power delivery$q$, $q$Reinforced, flexible connectors$q$, $q$2 metres long$q$, $q$Tested for 20,000+ bends$q$]::text[],
  $q$[["Connectors","USB-C to USB-C"],["Power","Up to 100 W"],["Length","2 m"],["Data speed","480 Mbps"]]$q$::jsonb,
  (select id from public.categories where slug = $q$charging-power$q$),
  (select id from public.brands where slug = $q$corelink$q$),
  2499, 1999, 150, 4.7, 402, false,
  $q$2026-03-28T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$corelink-100w-usb-c-to-usb-c-cable-2m$q$), $q$https://images.unsplash.com/photo-1615086169217-83e1c06c9f4f?w=1200&q=80&auto=format&fit=crop$q$, $q$USB-C cable connector on a black background$q$, 0);

-- p16: Phantom Ultralight Wireless Gaming Mouse
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Phantom Ultralight Wireless Gaming Mouse$q$, $q$nyxon-phantom-ultralight-wireless-gaming-mouse$q$, $q$Ultralight 59 g wireless gaming mouse with a precise 26K sensor.$q$, $q$Nyxon Phantom's honeycomb shell keeps it just 59 g, so fast flicks feel effortless. The 26,000 DPI sensor tracks every movement, and the low-latency wireless connection feels as fast as a cable.$q$,
  array[$q$Only 59 g$q$, $q$26,000 DPI optical sensor$q$, $q$Low-latency 2.4 GHz wireless$q$, $q$Up to 70 hours of battery$q$]::text[],
  $q$[["Sensor","Optical, 26,000 DPI"],["Weight","59 g"],["Connection","2.4 GHz wireless, USB-C"],["Battery","Up to 70 hours"]]$q$::jsonb,
  (select id from public.categories where slug = $q$gaming-gear$q$),
  (select id from public.brands where slug = $q$nyxon$q$),
  39999, 35999, 16, 4.8, 330, true,
  $q$2026-10-12T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$nyxon-phantom-ultralight-wireless-gaming-mouse$q$), $q$https://images.unsplash.com/photo-1771444700533-ff7aa34d29fe?w=1200&q=80&auto=format&fit=crop$q$, $q$Black honeycomb gaming mouse on a patterned mouse pad$q$, 0);

-- p17: Strike RGB Mechanical Keyboard
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Strike RGB Mechanical Keyboard$q$, $q$nyxon-strike-rgb-mechanical-keyboard$q$, $q$Compact tenkeyless mechanical gaming keyboard with per-key RGB.$q$, $q$Nyxon Strike uses tactile mechanical switches for fast, satisfying key presses. Customise the per-key RGB lighting and macros to match your games.$q$,
  array[$q$Tactile mechanical switches$q$, $q$Per-key RGB lighting$q$, $q$Hot-swappable switches$q$, $q$Detachable USB-C cable$q$]::text[],
  $q$[["Layout","Tenkeyless (87 keys)"],["Switches","Tactile mechanical, hot-swap"],["Lighting","Per-key RGB"],["Connection","USB-C wired"]]$q$::jsonb,
  (select id from public.categories where slug = $q$gaming-gear$q$),
  (select id from public.brands where slug = $q$nyxon$q$),
  49999, null, 8, 4.6, 141, false,
  $q$2026-08-05T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$nyxon-strike-rgb-mechanical-keyboard$q$), $q$https://images.unsplash.com/photo-1635987391914-cb84b567e68f?w=1200&q=80&auto=format&fit=crop$q$, $q$Black and white mechanical keyboard with red keys$q$, 0);

-- p18: Echo 7.1 Surround Gaming Headset
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Echo 7.1 Surround Gaming Headset$q$, $q$nyxon-echo-7-1-surround-gaming-headset$q$, $q$Comfortable gaming headset with 7.1 virtual surround sound.$q$, $q$Hear footsteps before they reach you. Nyxon Echo's 7.1 surround sound and 50 mm drivers give clear positional audio, and the noise-cancelling mic keeps your voice clear for your team.$q$,
  array[$q$7.1 virtual surround sound$q$, $q$50 mm drivers$q$, $q$Detachable noise-cancelling mic$q$, $q$Memory-foam ear cushions$q$]::text[],
  $q$[["Drivers","50 mm"],["Sound","7.1 virtual surround"],["Connection","USB / 3.5 mm"],["Weight","300 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$gaming-gear$q$),
  (select id from public.brands where slug = $q$nyxon$q$),
  24999, 21999, 30, 4.7, 459, false,
  $q$2026-04-09T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$nyxon-echo-7-1-surround-gaming-headset$q$), $q$https://images.unsplash.com/photo-1610041321327-b794c052db27?w=1200&q=80&auto=format&fit=crop$q$, $q$Black gaming headset on a desk lit in purple and blue$q$, 0);

-- p19: Pulse Wireless Game Controller
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Pulse Wireless Game Controller$q$, $q$nyxon-pulse-wireless-game-controller$q$, $q$Wireless controller for PC and mobile with Hall-effect sticks.$q$, $q$Nyxon Pulse works with PC, Android and iOS. Hall-effect joysticks resist drift, and the rumble motors and textured grips make every game feel more alive.$q$,
  array[$q$Hall-effect sticks (no drift)$q$, $q$Works with PC, Android and iOS$q$, $q$Dual rumble motors$q$, $q$Up to 20 hours of battery$q$]::text[],
  $q$[["Connection","Bluetooth, 2.4 GHz, USB-C"],["Compatibility","PC, Android, iOS"],["Battery","Up to 20 hours"],["Weight","230 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$gaming-gear$q$),
  (select id from public.brands where slug = $q$nyxon$q$),
  21999, null, 19, 4.8, 377, false,
  $q$2026-07-22T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$nyxon-pulse-wireless-game-controller$q$), $q$https://images.unsplash.com/photo-1768166206522-dfffc0783b0c?w=1200&q=80&auto=format&fit=crop$q$, $q$White wireless game controller on a black background$q$, 0);

-- p20: Extended Desk Gaming Mouse Pad
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Extended Desk Gaming Mouse Pad$q$, $q$nyxon-extended-desk-gaming-mouse-pad$q$, $q$Large desk-size mouse pad with a smooth, fast surface.$q$, $q$The Nyxon Extended pad covers your keyboard and mouse area with a smooth, fast surface. The rubber base stays put, and a water-resistant coating makes spills easy to wipe away.$q$,
  array[$q$Desk-size 80 × 30 cm surface$q$, $q$Water-resistant coating$q$, $q$Non-slip rubber base$q$, $q$Stitched edges against fraying$q$]::text[],
  $q$[["Size","80 × 30 cm"],["Thickness","4 mm"],["Surface","Smooth micro-weave cloth"],["Base","Non-slip rubber"]]$q$::jsonb,
  (select id from public.categories where slug = $q$gaming-gear$q$),
  (select id from public.brands where slug = $q$nyxon$q$),
  3499, 2999, 70, 4.3, 205, false,
  $q$2026-02-27T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$nyxon-extended-desk-gaming-mouse-pad$q$), $q$https://images.unsplash.com/photo-1727417453138-7d8efdd70fb3?w=1200&q=80&auto=format&fit=crop$q$, $q$Gaming mouse on a large dark desk pad$q$, 0);

-- p21: Flow Wireless Ergonomic Mouse
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Flow Wireless Ergonomic Mouse$q$, $q$orvio-flow-wireless-ergonomic-mouse$q$, $q$Comfortable wireless mouse for long work days.$q$, $q$Orvio Flow is shaped to support your hand through long work sessions. It glides on almost any surface, switches between three devices, and lasts up to 70 days on a charge.$q$,
  array[$q$Ergonomic, hand-supporting shape$q$, $q$Switch between 3 devices$q$, $q$Quiet clicks$q$, $q$Up to 70 days per charge$q$]::text[],
  $q$[["Sensor","8,000 DPI"],["Connection","Bluetooth, USB receiver"],["Battery","Up to 70 days"],["Weight","141 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$computer-accessories$q$),
  (select id from public.brands where slug = $q$orvio$q$),
  29999, null, 20, 4.9, 512, true,
  $q$2026-09-09T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$orvio-flow-wireless-ergonomic-mouse$q$), $q$https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&q=80&auto=format&fit=crop$q$, $q$Grey and black wireless computer mouse$q$, 0);

-- p22: Slim Wireless Keyboard
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Slim Wireless Keyboard$q$, $q$orvio-slim-wireless-keyboard$q$, $q$Low-profile wireless keyboard with quiet, comfortable keys.$q$, $q$Orvio Slim brings a clean look to your desk. Its quiet, low-profile keys are comfortable for hours of typing, and backlighting turns on automatically when your hands come near.$q$,
  array[$q$Quiet low-profile keys$q$, $q$Smart backlighting$q$, $q$Connect up to 3 devices$q$, $q$USB-C rechargeable$q$]::text[],
  $q$[["Layout","Full-size"],["Connection","Bluetooth, USB receiver"],["Battery","Up to 10 days (backlight on)"],["Charging","USB-C"]]$q$::jsonb,
  (select id from public.categories where slug = $q$computer-accessories$q$),
  (select id from public.brands where slug = $q$orvio$q$),
  32999, 29999, 13, 4.7, 198, false,
  $q$2026-06-23T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$orvio-slim-wireless-keyboard$q$), $q$https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&q=80&auto=format&fit=crop$q$, $q$Slim white wireless keyboard$q$, 0);

-- p23: 7-Port USB 3.0 Hub with Power Switches
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$7-Port USB 3.0 Hub with Power Switches$q$, $q$corelink-7-port-usb-3-0-hub-with-power-switches$q$, $q$Seven fast USB ports, each with its own on/off switch.$q$, $q$Corelink's hub turns one USB port into seven. Each port has its own switch and light, so you can power devices on and off without unplugging them.$q$,
  array[$q$7 × USB 3.0 ports$q$, $q$On/off switch for every port$q$, $q$Up to 5 Gbps transfer speed$q$, $q$LED light for each port$q$]::text[],
  $q$[["Ports","7× USB-A 3.0"],["Speed","Up to 5 Gbps"],["Switches","One per port"],["Cable","USB-A, 1 m"]]$q$::jsonb,
  (select id from public.categories where slug = $q$computer-accessories$q$),
  (select id from public.brands where slug = $q$corelink$q$),
  5999, 4999, 42, 4.5, 233, false,
  $q$2026-05-14T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$corelink-7-port-usb-3-0-hub-with-power-switches$q$), $q$https://images.unsplash.com/photo-1760376789487-994070337c76?w=1200&q=80&auto=format&fit=crop$q$, $q$Black USB hub with seven ports and power switches$q$, 0);

-- p24: Lift Aluminium Laptop Stand
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Lift Aluminium Laptop Stand$q$, $q$orvio-lift-aluminium-laptop-stand$q$, $q$Adjustable aluminium stand that raises your laptop to eye level.$q$, $q$Orvio Lift raises your screen to a healthier height and helps your laptop stay cool. It folds flat to fit in your bag, and the rubber pads keep it steady.$q$,
  array[$q$Raises screen to eye level$q$, $q$Six height settings$q$, $q$Folds flat for travel$q$, $q$Fits 10–17 inch laptops$q$]::text[],
  $q$[["Material","Aluminium"],["Fits","10–17 inch laptops"],["Max load","8 kg"],["Weight","260 g"]]$q$::jsonb,
  (select id from public.categories where slug = $q$computer-accessories$q$),
  (select id from public.brands where slug = $q$orvio$q$),
  6999, null, 35, 4.6, 167, false,
  $q$2026-01-30T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$orvio-lift-aluminium-laptop-stand$q$), $q$https://images.unsplash.com/photo-1629317480826-910f729d1709?w=1200&q=80&auto=format&fit=crop$q$, $q$Laptop on a silver aluminium stand on a wooden desk$q$, 0);

-- p25: Vision 1080p HD Webcam
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Vision 1080p HD Webcam$q$, $q$orvio-vision-1080p-hd-webcam$q$, $q$Full HD webcam with auto-focus and dual microphones.$q$, $q$Look sharp on every call. Orvio Vision records in 1080p at 60 fps, adjusts to low light automatically, and its dual microphones pick up your voice clearly.$q$,
  array[$q$1080p at 60 fps$q$, $q$Auto-focus and low-light correction$q$, $q$Dual noise-reducing mics$q$, $q$Privacy shutter$q$]::text[],
  $q$[["Resolution","1080p, 60 fps"],["Field of view","90°"],["Microphones","Dual"],["Connection","USB-C"]]$q$::jsonb,
  (select id from public.categories where slug = $q$computer-accessories$q$),
  (select id from public.brands where slug = $q$orvio$q$),
  21999, 18999, 4, 4.6, 284, false,
  $q$2026-08-16T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$orvio-vision-1080p-hd-webcam$q$), $q$https://images.unsplash.com/photo-1762681290673-ba1ad4ea0875?w=1200&q=80&auto=format&fit=crop$q$, $q$Webcam mounted on top of a computer monitor$q$, 0);

-- p26: Mini Smart Speaker
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Mini Smart Speaker$q$, $q$lumora-mini-smart-speaker$q$, $q$Compact voice-controlled speaker for music and smart home control.$q$, $q$Lumora Mini answers questions, plays music and controls your lights and plugs with your voice. It fits on any shelf and fills a small room with clear sound.$q$,
  array[$q$Voice assistant built in$q$, $q$Controls smart lights and devices$q$, $q$360° sound$q$, $q$Mic mute switch for privacy$q$]::text[],
  $q$[["Connection","Wi-Fi, Bluetooth"],["Speaker","360°"],["Size","9.8 × 8.4 cm"],["Power","Wall adapter"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-home$q$),
  (select id from public.brands where slug = $q$lumora$q$),
  13999, null, 27, 4.5, 143, false,
  $q$2026-04-30T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$lumora-mini-smart-speaker$q$), $q$https://images.unsplash.com/photo-1640826808046-6d4d4faa30c8?w=1200&q=80&auto=format&fit=crop$q$, $q$Small round grey smart speaker on a table$q$, 0);

-- p27: Home 360° Smart Speaker
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Home 360° Smart Speaker$q$, $q$lumora-home-360-smart-speaker$q$, $q$Room-filling smart speaker with rich 360° sound.$q$, $q$Lumora Home pairs powerful 360° sound with a built-in voice assistant. It adapts its sound to your room and acts as the hub for your Lumora and Hivo smart devices.$q$,
  array[$q$Rich 360° room-filling sound$q$, $q$Voice assistant built in$q$, $q$Smart home hub$q$, $q$Room-adaptive sound tuning$q$]::text[],
  $q$[["Connection","Wi-Fi, Bluetooth"],["Speaker","360°, woofer + 5 tweeters"],["Height","17 cm"],["Power","Wall adapter"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-home$q$),
  (select id from public.brands where slug = $q$lumora$q$),
  15999, 13999, 24, 4.6, 219, true,
  $q$2026-10-25T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$lumora-home-360-smart-speaker$q$), $q$https://images.unsplash.com/photo-1761384409444-2f8359d67a69?w=1200&q=80&auto=format&fit=crop$q$, $q$White fabric-covered smart speaker$q$, 0);

-- p28: Cam 360 Wi-Fi Security Camera
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Cam 360 Wi-Fi Security Camera$q$, $q$hivo-cam-360-wi-fi-security-camera$q$, $q$Wi-Fi security camera with night vision and motion alerts.$q$, $q$Hivo Cam 360 lets you check on your home from your phone. It sends alerts when it sees motion, sees clearly at night, and lets you talk through the built-in speaker.$q$,
  array[$q$1080p video with night vision$q$, $q$Motion alerts to your phone$q$, $q$Two-way talk$q$, $q$Weather-resistant$q$]::text[],
  $q$[["Resolution","1080p"],["Night vision","Up to 10 m"],["Connection","2.4 GHz Wi-Fi"],["Storage","microSD up to 256 GB"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-home$q$),
  (select id from public.brands where slug = $q$hivo$q$),
  8499, 7299, 38, 4.5, 306, false,
  $q$2026-07-15T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$hivo-cam-360-wi-fi-security-camera$q$), $q$https://images.unsplash.com/photo-1549109926-58f039549485?w=1200&q=80&auto=format&fit=crop$q$, $q$White home security camera mounted on a wall$q$, 0);

-- p29: Smart LED Colour Bulb
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Smart LED Colour Bulb$q$, $q$lumora-smart-led-colour-bulb$q$, $q$App and voice controlled bulb with 16 million colours.$q$, $q$Set the mood in any room with Lumora's colour bulb. Choose from 16 million colours or warm and cool whites, set schedules, and control it with your voice or phone.$q$,
  array[$q$16 million colours + tunable white$q$, $q$Voice and app control$q$, $q$Schedules and scenes$q$, $q$No hub needed$q$]::text[],
  $q$[["Brightness","806 lumens"],["Power","9 W (60 W equivalent)"],["Base","E27"],["Connection","Wi-Fi"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-home$q$),
  (select id from public.brands where slug = $q$lumora$q$),
  2999, null, 90, 4.3, 178, false,
  $q$2026-03-05T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$lumora-smart-led-colour-bulb$q$), $q$https://images.unsplash.com/photo-1712294252418-680891540aa8?w=1200&q=80&auto=format&fit=crop$q$, $q$Smart LED bulb glowing pink and orange$q$, 0);

-- p30: Smart Wi-Fi Thermostat
insert into public.products (name, slug, short_description, description, highlights, specs, category_id, brand_id,
  price, discount_price, stock_quantity, rating, review_count, is_featured, created_at, updated_at)
values ($q$Smart Wi-Fi Thermostat$q$, $q$hivo-smart-wi-fi-thermostat$q$, $q$Learning thermostat that keeps your home comfortable and saves energy.$q$, $q$Hivo's thermostat learns the temperatures you like and builds a schedule automatically. Adjust it from your phone on the way home, and see how much energy you save each month.$q$,
  array[$q$Learns your schedule$q$, $q$Control from your phone$q$, $q$Energy-saving reports$q$, $q$Clear, bright display$q$]::text[],
  $q$[["Connection","Wi-Fi"],["Display","Colour, round"],["Control","App, voice, touch ring"],["Installation","Wall-mounted"]]$q$::jsonb,
  (select id from public.categories where slug = $q$smart-home$q$),
  (select id from public.brands where slug = $q$hivo$q$),
  24999, 21999, 55, 4.4, 121, false,
  $q$2026-09-24T09:00:00Z$q$::timestamptz, now());
insert into public.product_images (product_id, url, alt_text, sort_order)
values ((select id from public.products where slug = $q$hivo-smart-wi-fi-thermostat$q$), $q$https://images.unsplash.com/photo-1545259742-b4fd8fea67e4?w=1200&q=80&auto=format&fit=crop$q$, $q$Round smart thermostat with a blue display on a wall$q$, 0);

commit;
