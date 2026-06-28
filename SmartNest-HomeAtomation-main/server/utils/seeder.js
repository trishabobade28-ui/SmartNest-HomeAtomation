const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Product = require('../models/Product');

const seedData = async () => {
  try {
    // 1. Seed Admin
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const email = process.env.ADMIN_EMAIL || 'admin@smartnest.com';
      const password = process.env.ADMIN_PASSWORD || 'Admin123!';
      const passwordHash = await bcrypt.hash(password, 10);
      
      await Admin.create({
        email,
        passwordHash,
        role: 'admin'
      });
      console.log(`[SEEDER] Admin user seeded successfully. (${email} / ${password})`);
    }

    // 2. Seed Categories
    const categoryCount = await Category.countDocuments();
    let categoriesMap = {};
    const categoriesToSeed = [
      {
        name: 'Smart Door Locks',
        slug: 'smart-door-locks',
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80',
        order: 1
      },
      {
        name: 'CCTV & Security Cameras',
        slug: 'cctv-and-security-cameras',
        image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
        order: 2
      },
      {
        name: 'Smart Lighting',
        slug: 'smart-lighting',
        image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=600&q=80',
        order: 3
      },
      {
        name: 'Smart Sensors',
        slug: 'smart-sensors',
        image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80',
        order: 4
      },
      {
        name: 'Smart Home Panels & Hubs',
        slug: 'smart-home-panels-and-hubs',
        image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=600&q=80',
        order: 5
      },
      {
        name: 'Curtain Automation',
        slug: 'curtain-automation',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
        order: 6
      },
      {
        name: 'Smart Appliances & Smart Plugs',
        slug: 'smart-appliances-and-smart-plugs',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        order: 7
      },
      {
        name: 'Smart Thermostats & IR Controllers',
        slug: 'smart-thermostats-and-ir-controllers',
        image: 'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&w=600&q=80',
        order: 8
      },
      {
        name: 'Smart Video Doorbells',
        slug: 'smart-video-doorbells',
        image: 'https://images.unsplash.com/photo-1621508603526-f38b7405e4bd?auto=format&fit=crop&w=600&q=80',
        order: 9
      }
    ];

    if (categoryCount === 0) {
      for (const cat of categoriesToSeed) {
        const createdCat = await Category.create(cat);
        categoriesMap[createdCat.slug] = createdCat._id;
      }
      console.log('[SEEDER] Categories seeded successfully.');
    } else {
      // Ensure all standard categories exist by checking or creating missing ones
      for (const cat of categoriesToSeed) {
        let existing = await Category.findOne({ slug: cat.slug });
        if (!existing) {
          existing = await Category.create(cat);
        }
        categoriesMap[cat.slug] = existing._id;
      }
    }

    // 3. Seed Brands
    const brandCount = await Brand.countDocuments();
    let brandsMap = {};
    const brandsToSeed = [
      { name: 'Yale', slug: 'yale', logo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200&q=80' },
      { name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80' },
      { name: 'Philips Hue', slug: 'philips-hue', logo: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=200&q=80' },
      { name: 'Aqara', slug: 'aqara', logo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80' },
      { name: 'Google Nest', slug: 'google-nest', logo: 'https://images.unsplash.com/photo-1621508603526-f38b7405e4bd?auto=format&fit=crop&w=200&q=80' },
      { name: 'Somfy', slug: 'somfy', logo: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=200&q=80' },
      { name: 'Honeywell', slug: 'honeywell', logo: 'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&w=200&q=80' },
      { name: 'TP-Link', slug: 'tp-link', logo: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=200&q=80' },
      { name: 'Ring', slug: 'ring', logo: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=200&q=80' },
      { name: 'SmartNest', slug: 'smartnest', logo: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=200&q=80' }
    ];

    if (brandCount === 0) {
      for (const brand of brandsToSeed) {
        const createdBrand = await Brand.create(brand);
        brandsMap[createdBrand.slug] = createdBrand._id;
      }
      console.log('[SEEDER] Brands seeded successfully.');
    } else {
      for (const brand of brandsToSeed) {
        let existing = await Brand.findOne({ slug: brand.slug });
        if (!existing) {
          existing = await Brand.create(brand);
        }
        brandsMap[brand.slug] = existing._id;
      }
    }

    // 4. Seed Products
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      const productsToSeed = [];

      // Helper to generate a slug
      const generateSlug = (text) => {
        return text.toString().toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-').replace(/^-+/, '').replace(/-+$/, '');
      };

      // Helper to push product
      const addProduct = (catSlug, brandSlug, name, sku, price, isStock, desc, features, specs, tags) => {
        productsToSeed.push({
          name,
          slug: generateSlug(name),
          sku,
          description: desc,
          image: '', // Will replace with dynamic urls below
          category: categoriesMap[catSlug],
          brand: brandsMap[brandSlug],
          price,
          availabilityStatus: isStock ? 'In Stock' : 'Out of Stock',
          features,
          specifications: Object.keys(specs).map(k => ({ key: k, value: specs[k] })),
          tags,
          isActive: true
        });
      };

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 1: Smart Door Locks
      addProduct('smart-door-locks', 'yale', 'Yale Assure Lock 2', 'YL-AS2-01', 16999, true,
        'The next generation smart lock with sleek keypad, premium biometric fingerprint reader, and Wi-Fi interface.',
        ['Fingerprint Unlock', 'Backlit Touchscreen Keypad', 'Auto-Lock & Unlock Sensing', 'Voice Assistant Integration'],
        { 'Unlock Methods': 'Fingerprint, PIN, App, Mechanical Key', 'Connectivity': 'Wi-Fi 2.4GHz, Bluetooth 5.0', 'Material': 'Zinc Alloy', 'Battery Life': 'Up to 12 months' },
        ['door lock', 'biometric', 'keyless', 'yale']);

      addProduct('smart-door-locks', 'samsung', 'Samsung Smart Lock SHP-DH538', 'SS-DH538-02', 22499, true,
        'Elegant door security with a mechanical push-pull handle and ultra-precise fingerprint scanner.',
        ['Biometric Access', 'Emergency Double Locking', 'Intrusion Alarm System', 'Anti-Panic Handle'],
        { 'Unlock Methods': 'Fingerprint, RFID Tag, PIN, Key', 'Connectivity': 'Bluetooth 4.2', 'Material': 'Aluminum & ABS', 'Battery Life': 'Up to 10 months' },
        ['door lock', 'samsung', 'biometric']);

      addProduct('smart-door-locks', 'aqara', 'Aqara Smart Lock U100', 'AQ-U100-03', 18999, true,
        'Apple Home Key compatible smart deadbolt with built-in fast fingerprint scanning and Zigbee 3.0 controller.',
        ['Apple Home Key Support', 'Biometric Scanner', 'Local Passcodes', 'Mechanical Key Override'],
        { 'Unlock Methods': 'Apple Home Key, Fingerprint, PIN, NFC, App', 'Connectivity': 'Zigbee 3.0, Bluetooth', 'Material': 'Premium Metal Alloy', 'Battery Life': 'Up to 8 months' },
        ['door lock', 'aqara', 'apple home']);

      addProduct('smart-door-locks', 'yale', 'Yale Premium YDM4109+', 'YL-YDM41-04', 24999, true,
        'Heavy duty mortise smart lock featuring mechanical key cylinder and robust anti-theft design.',
        ['Smart Touchpad', 'Voice Guide Support', 'Break-in / Damage Alarm', 'Scramble PIN Code Protection'],
        { 'Unlock Methods': 'Fingerprint, PIN, App, Mechanical Key', 'Connectivity': 'Zigbee 3.0 (with module)', 'Material': 'Solid Brass & Die-Cast Steel', 'Battery Life': 'Up to 12 months' },
        ['door lock', 'yale', 'mortise']);

      addProduct('smart-door-locks', 'samsung', 'Samsung Push-Pull Lock SHP-DP738', 'SS-DP738-05', 29999, true,
        'Premium modern push-pull model featuring smartphone pairing and real-time arrival alerts.',
        ['Push-Pull Ergonomic Design', 'Smart Welcoming Feature', 'One-touch Fingerprint Sensor', 'High Temp Warning Alarm'],
        { 'Unlock Methods': 'Fingerprint, PIN, App', 'Connectivity': 'Bluetooth, Wi-Fi Option', 'Material': 'Zinc, Aluminum', 'Battery Life': 'Up to 12 months' },
        ['door lock', 'samsung', 'premium']);

      addProduct('smart-door-locks', 'aqara', 'Aqara D100 Zigbee Lock', 'AQ-D100-06', 32999, true,
        'Fully automatic push-pull smart lock with multiple unlocking modes and direct HomeKit integration.',
        ['Fully Automatic Locking', 'Dual Speaker Audio', 'Apple HomeKit & Google Assistant', 'Fast Fingerprint Identification'],
        { 'Unlock Methods': 'Fingerprint, Password, NFC, Bluetooth, HomeKit', 'Connectivity': 'Zigbee 3.0, Bluetooth 5.0', 'Material': 'Tempered Glass & Metal', 'Battery Life': 'Up to 12 months' },
        ['door lock', 'aqara', 'automatic']);

      addProduct('smart-door-locks', 'smartnest', 'SmartNest Biometric Lock X1', 'SN-LOCK-X1', 14999, true,
        'A sleek, budget-friendly smart lock featuring direct Wi-Fi application access and mechanical backup.',
        ['Local App Access', 'Fingerprint Unlocking', 'Temporary Pin Generator', 'Auto Lock Timer'],
        { 'Unlock Methods': 'Fingerprint, Password, Card, App, Key', 'Connectivity': 'Wi-Fi 2.4GHz', 'Material': 'Aluminum Alloy', 'Battery Life': 'Up to 10 months' },
        ['door lock', 'smartnest', 'biometric']);

      addProduct('smart-door-locks', 'yale', 'Yale Assure Lever Lock', 'YL-ASLEV-08', 15499, true,
        'Perfect for side entries, home offices, and utility rooms where a lever lock is needed.',
        ['Keyfree Touchscreen', 'Voice Guidance', 'Sleek Lever Handle', 'Auto-relock option'],
        { 'Unlock Methods': 'PIN, App Access', 'Connectivity': 'Bluetooth, Zigbee Option', 'Material': 'Zinc Alloy', 'Battery Life': 'Up to 12 months' },
        ['door lock', 'yale', 'lever']);

      addProduct('smart-door-locks', 'yale', 'August Smart Lock Pro', 'AG-PRO-09', 19999, true,
        'Attaches to your existing deadbolt inside your door, making your current lock smart.',
        ['Keep Existing Keys', 'DoorSense Auto-locking', 'Remote Guest Keys', 'Works with Alexa & Google'],
        { 'Unlock Methods': 'App, Auto-Unlock, Original Key', 'Connectivity': 'Wi-Fi, Z-Wave Plus, Bluetooth', 'Material': 'Aluminum', 'Battery Life': 'Up to 6 months' },
        ['door lock', 'august', 'retro']);

      addProduct('smart-door-locks', 'smartnest', 'SmartNest Touch Deadbolt', 'SN-DB-10', 12499, false,
        'Simplified sleek deadbolt lock featuring touch access control panel and backup micro-USB power slot.',
        ['Keyless Touchscreen Keypad', 'USB Emergency Power Port', 'One-touch Lock Control', 'Auto Relock'],
        { 'Unlock Methods': 'Passcode, App, Override Key', 'Connectivity': 'Bluetooth', 'Material': 'Alloy Steel', 'Battery Life': 'Up to 10 months' },
        ['door lock', 'smartnest', 'deadbolt']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 2: CCTV & Security Cameras
      addProduct('cctv-and-security-cameras', 'google-nest', 'Google Nest Cam Outdoor', 'GG-NCOUT-01', 18999, true,
        'Weather-resistant outdoor security camera with smart alerts and intelligent animal/person detection.',
        ['Intelligent Alerts', '24/7 Live Video Feed', 'Weatherproof Body', 'HDR Video & Color Night Vision'],
        { 'Resolution': '1080p Full HD', 'Field of View': '130 degrees', 'Connectivity': 'Wi-Fi 2.4/5GHz', 'Power Source': 'Wired / Rechargeable Battery' },
        ['camera', 'cctv', 'google nest', 'outdoor']);

      addProduct('cctv-and-security-cameras', 'ring', 'Ring Spotlight Cam Plus', 'RG-SCPLUS-02', 16499, true,
        'Premium outdoor camera with built-in led spotlights, custom motion detection, and active alarm siren.',
        ['Built-in Spotlights', 'Two-Way Talk with Noise Cancel', 'Emergency Siren Alarm', 'Color Night Vision'],
        { 'Resolution': '1080p HD', 'Field of View': '140 degrees', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Source': 'Rechargeable Battery / Solar Option' },
        ['camera', 'cctv', 'ring', 'outdoor']);

      addProduct('cctv-and-security-cameras', 'smartnest', 'Hikvision Pro 4K Bullet Cam', 'HK-8MPBU-03', 12999, true,
        'Industrial-grade 8MP outdoor camera featuring ColorVu night visibility and PoE connection.',
        ['4K Ultra HD Resolution', 'ColorVu 24/7 Color Recording', 'Power over Ethernet (PoE)', 'Smart Analytics'],
        { 'Resolution': '8MP 4K (3840x2160)', 'Field of View': '102 degrees', 'Connectivity': 'RJ45 Ethernet (PoE)', 'Material': 'IP67 Metal Casing' },
        ['camera', 'cctv', 'hikvision', 'outdoor']);

      addProduct('cctv-and-security-cameras', 'aqara', 'Aqara Camera Hub G3', 'AQ-CHG3-04', 10999, true,
        '2K pan-and-tilt security camera featuring local AI gesture/facial recognition and integrated Zigbee hub.',
        ['Local AI Face Recognition', '360 degree Pan and Tilt', 'Built-in Zigbee 3.0 Hub', 'IR Remote Control'],
        { 'Resolution': '2K (2304x1296)', 'Field of View': '360 degree tracking', 'Connectivity': 'Wi-Fi dual-band, Zigbee', 'Power Source': 'USB-C 5V' },
        ['camera', 'cctv', 'aqara', 'indoor']);

      addProduct('cctv-and-security-cameras', 'ring', 'Ring Stick Up Cam Battery', 'RG-SUCAM-05', 9999, true,
        'Versatile indoor/outdoor security camera with a flexible mounting stand and convenient battery pack.',
        ['Versatile Mounting', 'Real-Time Alerts', 'Two-Way Audio Comm', 'Works with Alexa'],
        { 'Resolution': '1080p HD', 'Field of View': '130 degrees', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Source': 'Quick-Release Battery Pack' },
        ['camera', 'cctv', 'ring']);

      addProduct('cctv-and-security-cameras', 'google-nest', 'Google Nest Cam Indoor', 'GG-NCIND-06', 14999, true,
        'Sleek tabletop camera that knows the difference between a person and a pet with activity zoning.',
        ['Familiar Face Alerts', 'Activity Zones Setting', 'Continuous Recording Option', 'Magnetic Table Stand'],
        { 'Resolution': '1080p HD', 'Field of View': '135 degrees', 'Connectivity': 'Wi-Fi Dual Band', 'Power Source': 'USB Cable Power' },
        ['camera', 'cctv', 'google nest', 'indoor']);

      addProduct('cctv-and-security-cameras', 'smartnest', 'Hikvision Dome Cam DS-2CD2143G0-I', 'HK-DM4MP-07', 7499, true,
        'Vandal-resistant dome security camera with IR night vision range up to 30 meters.',
        ['IK10 Vandal-Proof Casing', '30m Infrared Range', 'Smart Intrusion Alert', 'MicroSD Local Storage'],
        { 'Resolution': '4MP HD', 'Field of View': '98 degrees', 'Connectivity': 'PoE / RJ45', 'Material': 'Metal Casing IP67' },
        ['camera', 'cctv', 'hikvision']);

      addProduct('cctv-and-security-cameras', 'aqara', 'Aqara Camera Hub G2H Pro', 'AQ-G2H-08', 6999, true,
        'HomeKit Secure Video camera with local Zigbee sensor pairing and two-way voice communications.',
        ['Apple HomeKit Secure Video', '146 degree Wide Angle lens', 'Custom Ringtones', 'Zigbee Controller'],
        { 'Resolution': '1080p HD', 'Field of View': '146 degrees', 'Connectivity': 'Wi-Fi, Zigbee 3.0', 'Power Source': 'Micro-USB 5V' },
        ['camera', 'cctv', 'aqara', 'homekit']);

      addProduct('cctv-and-security-cameras', 'smartnest', 'SmartNest 360 PTZ Outdoor Cam', 'SN-PTZ-09', 8999, true,
        'Full weather-proof motorized pan-tilt outdoor Wi-Fi camera with automatic humanoid tracking.',
        ['Auto Human Tracking', 'Dual Spotlight Night Color', 'Two-Way Audio intercom', 'IP66 Weather Rating'],
        { 'Resolution': '1080p HD', 'Field of View': '360 degree pan, 90 degree tilt', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Source': '12V DC Adapter' },
        ['camera', 'cctv', 'smartnest']);

      addProduct('cctv-and-security-cameras', 'smartnest', 'SmartNest Dome NightVision Pro', 'SN-DOME-10', 5499, false,
        'Budget-friendly indoor static dome camera with high intensity IR LEDs for absolute darkness.',
        ['Enhanced IR Night Vision', 'MicroSD Slot up to 128GB', 'Motion Alerts to App', 'Compact Size'],
        { 'Resolution': '1080p HD', 'Field of View': '110 degrees', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Source': '5V DC Adapter' },
        ['camera', 'cctv', 'smartnest']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 3: Smart Lighting
      addProduct('smart-lighting', 'philips-hue', 'Philips Hue Starter Kit (3 Bulbs + Hub)', 'PH-STKIT-01', 14999, true,
        'The absolute standard in smart color lighting. Sync lights with movies, games, and music.',
        ['16 Million Colors', 'Sync with Screen media', 'Smart Hub Controller Included', 'Voice Control Enabled'],
        { 'Bulb Connection': 'Zigbee, Bluetooth', 'Luminous Flux': '806 lumens', 'Wattage': '9W (Equivalent to 60W)', 'Cap Type': 'E27 / B22' },
        ['lighting', 'philips hue', 'color bulb']);

      addProduct('smart-lighting', 'philips-hue', 'Philips Hue Play Light Bar (Dual Pack)', 'PH-PLAY-02', 11999, true,
        'Backlighting fixtures perfect for mounting behind TVs or placing on media desks.',
        ['Ambient Accent Glow', 'Horizontal / Vertical Stand', 'Power Supply for 3 Bars', 'Syncs with Hue Sync App'],
        { 'Luminous Flux': '530 lumens per bar', 'Connectivity': 'Zigbee', 'Power Consumption': '6.6W', 'Life Span': '25,000 hours' },
        ['lighting', 'philips hue', 'lightbar']);

      addProduct('smart-lighting', 'philips-hue', 'Philips Hue Lightstrip Plus 2M', 'PH-LSTRIP-03', 7499, true,
        'Flexible adhesive light strip that can be cut or extended up to 10 meters for coves.',
        ['Bendable & Extendable', 'Strong Adhesive Tape', 'RGB and Tunable White', 'Instant App Control'],
        { 'Length': '2 Meters base', 'Luminous Flux': '1600 lumens', 'Connectivity': 'Bluetooth & Zigbee', 'Power': '20W' },
        ['lighting', 'philips hue', 'strip']);

      addProduct('smart-lighting', 'aqara', 'Aqara LED Light Strip T1', 'AQ-LSTR-04', 4999, true,
        'Zigbee 3.0 addressable RGB strip that integrates with Apple Home and Aqara lighting grids.',
        ['Addressable LED Segments', 'Syncs with Music / Sound', 'Built-in Controller', 'Works with Matter'],
        { 'Length': '2 Meters base', 'Connectivity': 'Zigbee 3.0', 'Voltage': '24V DC', 'Smart Protocols': 'Matter, HomeKit, Aqara' },
        ['lighting', 'aqara', 'strip']);

      addProduct('smart-lighting', 'smartnest', 'SmartNest RGB Smart Bulb 9W', 'SN-BULB-05', 12999, true, // Updated Price to fit INR
        'Affordable standalone Wi-Fi smart bulb that does not require an external bridge or gateway.',
        ['16M Colors & Warm White', 'No Hub Required (Wi-Fi)', 'App Scheduling & Scenes', 'Music Sync Mode'],
        { 'Cap Type': 'B22 / E27', 'Wattage': '9W', 'Brightness': '810 lumens', 'Connectivity': 'Wi-Fi 2.4GHz' },
        ['lighting', 'smartnest', 'bulb']);

      addProduct('smart-lighting', 'philips-hue', 'Philips Hue Filament Vintage Bulb', 'PH-FIL-06', 2999, true,
        'Vintage style LED Edison bulb with warm white glowing filament inside clear glass.',
        ['Classic Retro Look', 'Soft Dimmable Warm Glow', 'Bluetooth App Control', 'Works with Voice Assistants'],
        { 'Style': 'ST19 Edison', 'Luminous Flux': '550 lumens', 'Color Temp': '2100K Warm White', 'Cap Type': 'E27' },
        ['lighting', 'philips hue', 'filament']);

      addProduct('smart-lighting', 'smartnest', 'SmartNest Ambient Panel Lights', 'SN-APN-07', 8499, true,
        'Modular hexagonal LED wall panels to configure custom design structures and ambient glows.',
        ['Modular Hexagonal Plates', 'Custom Layout Shapes', 'Dynamic Scene Controller', 'Touch Sensitive Activation'],
        { 'Number of Panels': '6 Panels in kit', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Source': '24V Wall Adapter', 'Color Palette': 'RGBIC Addressable' },
        ['lighting', 'smartnest', 'panels']);

      addProduct('smart-lighting', 'aqara', 'Aqara Smart Spotlight H1', 'AQ-SPOT-08', 3499, true,
        'Recessed smart spotlight with tunable white lighting for precise architectural accents.',
        ['Tunable White 2700K-6500K', 'Deep Dimming down to 1%', 'Zigbee 3.0 protocol', 'Narrow beam direction'],
        { 'Mounting Type': 'Recessed Ceiling', 'Wattage': '6W', 'Beam Angle': '36 degrees', 'Connectivity': 'Zigbee 3.0' },
        ['lighting', 'aqara', 'spotlight']);

      addProduct('smart-lighting', 'smartnest', 'SmartNest Smart Dimmer Switch', 'SN-DIM-09', 2499, true,
        'Retrofit smart dimmer module that fits behind standard wall switches to dim regular LEDs.',
        ['Convert Traditional Switches', 'Zero Flicker Dimming', 'Voice Dimming control', 'Zigbee 3.0 Module'],
        { 'Load Capacity': 'Max 200W LED', 'Wiring': 'Neutral required', 'Connectivity': 'Zigbee / SmartNest Hub', 'Dimensions': '42x42x20 mm' },
        ['lighting', 'smartnest', 'switch']);

      addProduct('smart-lighting', 'philips-hue', 'Philips Hue Go Portable Light', 'PH-GO-10', 7999, false,
        'Rechargeable portable smart lamp that can project color onto walls or serve as a centerpiece.',
        ['Built-in Rechargeable Battery', 'Portable & Wirefree', 'On-product Control Button', 'Color Sync with Music'],
        { 'Battery Life': 'Up to 18 hours', 'Luminous Flux': '520 lumens', 'Connectivity': 'Bluetooth & Zigbee', 'Power': '6W LED' },
        ['lighting', 'philips hue', 'portable']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 4: Smart Sensors
      addProduct('smart-sensors', 'aqara', 'Aqara Motion Sensor P1', 'AQ-MSP1-01', 2499, true,
        'Highly configurable PIR motion sensor with a massive 5-year battery life and light sensor.',
        ['5-Year Battery Life', 'Built-in Light Sensor', 'Adjustable Timeout Interval', '170 degree Detection Angle'],
        { 'Detection Type': 'PIR (Passive Infrared)', 'Battery Type': '2x CR2450', 'Connectivity': 'Zigbee 3.0', 'Range': 'Up to 7 meters' },
        ['sensor', 'motion', 'aqara']);

      addProduct('smart-sensors', 'aqara', 'Aqara Door and Window Sensor T1', 'AQ-DW-02', 1899, true,
        'Ultra compact magnetic sensor that triggers automation routines when doors or windows open.',
        ['Compact Discrete Design', '2-Year Battery Life', 'Instant Phone Alerts', 'Zigbee Smart Routines'],
        { 'Sensor Type': 'Magnetic Reed Switch', 'Battery Type': 'CR1632', 'Connectivity': 'Zigbee 3.0', 'Max Gap': '22 mm' },
        ['sensor', 'door window', 'aqara']);

      addProduct('smart-sensors', 'google-nest', 'Google Nest Protect Smoke + CO Alarm', 'GG-NPRT-03', 11999, true,
        'Smart smoke and carbon monoxide detector that speaks to you and tells you where the emergency is.',
        ['Split-Spectrum Sensor', 'Speaks voice warnings', 'Carbon Monoxide Detection', 'Self-Testing Functionality'],
        { 'Sensor types': 'Split-Spectrum Smoke, Electrochemical CO', 'Power Source': 'Battery / Wired option', 'Connectivity': 'Wi-Fi 2.4GHz', 'Siren Volume': '85dB' },
        ['sensor', 'smoke detector', 'google nest']);

      addProduct('smart-sensors', 'aqara', 'Aqara Water Leak Sensor', 'AQ-LEAK-04', 1999, true,
        'IP67 waterproof sensor that detects water immersion and shuts off valves when paired with valves.',
        ['IP67 Waterproof Rating', 'Nickel Plated Contacts', 'Immediate Siren Trigger', 'Local automation control'],
        { 'Battery Type': 'CR2032', 'Connectivity': 'Zigbee 3.0', 'Operating Temp': '-10 to 55 C', 'Weight': '20g' },
        ['sensor', 'water leak', 'aqara']);

      addProduct('smart-sensors', 'smartnest', 'SmartNest Temperature Sensor', 'SN-THS-05', 1499, true,
        'Miniature sensor that reads real-time temperature and humidity and pushes data to smart panels.',
        ['Real-Time Readings', 'LCD Display panel', 'Historical Graph Logs', 'Triggers Air Conditioners'],
        { 'Temp Accuracy': '0.3 degrees C', 'Humidity Accuracy': '3%', 'Connectivity': 'Wi-Fi 2.4GHz', 'Battery': 'CR2430' },
        ['sensor', 'temperature', 'humidity', 'smartnest']);

      addProduct('smart-sensors', 'aqara', 'Aqara Vibration Sensor', 'AQ-VIB-06', 1999, true,
        'Detects vibration, tilt, and drop events to secure drawers, artwork, and windows.',
        ['Sensitivity Adjustments', 'Built-in Accelerometer', 'Detects break-ins instantly', 'Compact size'],
        { 'Sensor Type': '3-axis Acceleration', 'Battery': 'CR2032', 'Connectivity': 'Zigbee 3.0', 'Range': '100m open area' },
        ['sensor', 'vibration', 'aqara']);

      addProduct('smart-sensors', 'smartnest', 'SmartNest Gas Leak Detector', 'SN-GAS-07', 3499, true,
        'Wall plug LPG and Natural Gas detector with high-pitch local buzzer and smartphone push notifications.',
        ['High Decibel Warning Siren', 'Digital PPM Display Screen', 'Wall Plug Powered', 'Wi-Fi Linkage'],
        { 'Detected Gases': 'LPG, CNG, Coal Gas', 'Siren Level': '85dB at 1 meter', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': 'AC 220V' },
        ['sensor', 'gas leak', 'smartnest']);

      addProduct('smart-sensors', 'aqara', 'Aqara Presence Sensor FP2', 'AQ-FP2-08', 7999, true,
        'State-of-the-art millimeter wave radar sensor that detects human presence even if static.',
        ['Millimeter-Wave Radar', 'Multi-Person Zone Tracking', 'Fall Detection Mode', 'Ultra-precise mapping'],
        { 'Radar Frequency': '60GHz', 'Detection Range': 'Up to 40 sq meters', 'Connectivity': 'Wi-Fi 2.4GHz, Bluetooth', 'Power Source': 'USB-C 5V' },
        ['sensor', 'radar', 'presence', 'aqara']);

      addProduct('smart-sensors', 'smartnest', 'SmartNest Multi-Sensor Guard', 'SN-MSG-09', 4499, true,
        'All-in-one environmental sensor reading motion, light, temp, and air quality.',
        ['4-in-1 Sensor Hub', 'Air Quality VOC Indexing', 'Motion PIR detection', 'Ambient Lux Meter'],
        { 'PIR Range': '8 meters', 'Lux Range': '0-100000 lux', 'Connectivity': 'Zigbee 3.0', 'Power': '2x AA Batteries' },
        ['sensor', 'multi sensor', 'smartnest']);

      addProduct('smart-sensors', 'aqara', 'Aqara Temp & Humidity Sensor', 'AQ-THS-10', 1799, false,
        'Tiny battery-powered sensor with no display, dedicated to clean discrete placement.',
        ['Miniature Footprint', 'Zigbee 3.0 low power', 'Triggers Humidifiers', '2-Year Battery'],
        { 'Dimensions': '36x36x9 mm', 'Connectivity': 'Zigbee 3.0', 'Battery': 'CR2032', 'Smart Integration': 'HomeKit, Aqara' },
        ['sensor', 'temperature', 'aqara']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 5: Smart Home Panels & Hubs
      addProduct('smart-home-panels-and-hubs', 'google-nest', 'Google Nest Hub Max', 'GG-HBMAX-01', 19999, true,
        'The ultimate command center with a 10-inch HD screen, built-in Nest Cam, and premium speakers.',
        ['10" HD Touchscreen', 'Built-in Security Camera', 'Stereo Speakers & Subwoofer', 'Face Match Custom Views'],
        { 'Screen Size': '10.1 Inches', 'Camera': '6.5 Megapixel', 'Connectivity': 'Wi-Fi 802.11ac, Bluetooth 5.0', 'Dimensions': '250 x 182 x 101 mm' },
        ['hub', 'panel', 'google nest', 'screen']);

      addProduct('smart-home-panels-and-hubs', 'google-nest', 'Google Nest Hub (2nd Gen)', 'GG-HUB2-02', 8999, true,
        'Sleek 7-inch display featuring Sleep Sensing radar technology and full speaker.',
        ['7" Touchscreen Display', 'Soli Radar Sleep Tracker', 'Thread & Matter Ready', 'Gestures Control Support'],
        { 'Screen Size': '7.0 Inches', 'Speakers': 'Full-range speaker', 'Connectivity': 'Wi-Fi, Bluetooth, Thread', 'Camera': 'None (Privacy Design)' },
        ['hub', 'panel', 'google nest']);

      addProduct('smart-home-panels-and-hubs', 'aqara', 'Aqara Hub M2', 'AQ-HM2-03', 5999, true,
        'Aqaras most advanced hub with 360 degree infrared control, Ethernet port, and Zigbee 3.0.',
        ['360 degree IR Remote control', 'Ethernet Port for stability', 'Zigbee 3.0 Control Hub', 'Matter Controller Support'],
        { 'Connection Ports': 'RJ45 Ethernet, Micro-USB', 'Wireless': 'Zigbee 3.0, IR, Wi-Fi 2.4GHz', 'IR Range': 'Up to 10 meters', 'Power': '5V 1A' },
        ['hub', 'aqara', 'zigbee gateway']);

      addProduct('smart-home-panels-and-hubs', 'aqara', 'Aqara Hub M1S Gen 2', 'AQ-HM1S-04', 4499, true,
        'Wall plug Zigbee hub with built-in RGB ring light speaker that functions as alarm siren.',
        ['Built-in 18 LED Ring Light', 'Internal Speaker Siren', 'Wall Plug Design', 'Zigbee 3.0 up to 128 devices'],
        { 'Connectivity': 'Zigbee 3.0, Wi-Fi 2.4GHz', 'Plug Type': 'EU/Indian Plug', 'Siren Level': '85dB', 'Light Spectrum': 'RGB colors' },
        ['hub', 'aqara', 'plug gateway']);

      addProduct('smart-home-panels-and-hubs', 'smartnest', 'SmartNest Elite 10 Command Panel', 'SN-ELT10-05', 28999, true,
        'Wall mounted premium tablet panel with customized SmartNest OS to control entire house devices.',
        ['Wall Flush Mount Panel', 'IPS Scratch-Resistant Glass', 'Control Lighting, Audio, ACs', 'RJ45 POE Powered'],
        { 'Screen Size': '10.1 Inches IPS', 'OS': 'SmartNest OS', 'Connectivity': 'RJ45 PoE, Wi-Fi, Zigbee 3.0, Z-Wave', 'Dimensions': '242 x 160 x 12 mm' },
        ['hub', 'panel', 'smartnest', 'premium']);

      addProduct('smart-home-panels-and-hubs', 'smartnest', 'SmartNest Touch Panel Lite 4"', 'SN-LITE4-06', 14999, true,
        'Fits inside a standard double-gang switch box, replacing physical keys with a modern touch screen.',
        ['Replaces Traditional Switchboard', '4-Inch Color Touchscreen', 'Integrated Relay Outputs', 'Built-in Zigbee Gateway'],
        { 'Screen': '3.95" Color Capacitive Touch', 'Relays': '2 Built-in Relays', 'Connectivity': 'Wi-Fi, Zigbee 3.0', 'Power': '110-240V AC' },
        ['hub', 'panel', 'smartnest', 'switch replacement']);

      addProduct('smart-home-panels-and-hubs', 'aqara', 'Aqara Camera Hub G3 (Hub functionality)', 'AQ-CHG3-HUB', 10999, true,
        'High-end 2K security camera that doubles as a Zigbee 3.0 controller and infrared blaster.',
        ['Integrated Gateway Controls', 'Gesture Trigger Automations', 'Face ID User Profiles', 'Dual Band Wi-Fi antenna'],
        { 'Device Support': 'Up to 128 Aqara devices', 'IR Control': 'Built-in 360 degree IR', 'Connectivity': 'Wi-Fi, Zigbee 3.0', 'OS Compatibility': 'iOS, Android' },
        ['hub', 'aqara', 'camera']);

      addProduct('smart-home-panels-and-hubs', 'smartnest', 'SmartNest Zigbee Gateway Hub', 'SN-ZGW-08', 3999, true,
        'Low-cost gateway supporting Zigbee 3.0 standard. Connects up to 50 local sensors and dimmers.',
        ['Zigbee 3.0 Standard Support', 'USB-C Powered', 'Compact discreet casing', 'App Device Pairing Helper'],
        { 'Max Connected Devices': '50 Devices', 'Connectivity': 'Wi-Fi 2.4GHz, Zigbee 3.0', 'Dimensions': '65 x 65 x 15 mm', 'Power': '5V 1A USB-C' },
        ['hub', 'gateway', 'smartnest']);

      addProduct('smart-home-panels-and-hubs', 'google-nest', 'Google Nest Mini', 'GG-NMINI-09', 3999, true,
        'Smallest Google Assistant voice control hub with rich sound and convenient wall-mount slot.',
        ['Google Assistant voice hub', 'Convenient Wall Mount Slot', 'Fabric Mesh Eco Casing', 'Improved Bass Audio Output'],
        { 'Voice Assistant': 'Google Assistant built-in', 'Speakers': '40mm Driver', 'Connectivity': 'Wi-Fi, Bluetooth', 'Power': '15W Adapter' },
        ['hub', 'voice', 'google nest']);

      addProduct('smart-home-panels-and-hubs', 'smartnest', 'SmartNest Pro Gateway Rackmount', 'SN-RACK-10', 34999, false,
        'Enterprise rack-mount controller for luxury smart villas with multi-subnet routing.',
        ['19" Rack Mount Enclosure', 'Dual Gigabit Ethernet WAN', 'Internal Zigbee + Z-Wave antennas', 'Sub-millisecond latency processing'],
        { 'Form Factor': '1U Rackmount', 'Connectivity': '2x RJ45 Gigabit, Wi-Fi Dual, Coaxial RF', 'Processor': 'Quad-Core 1.8GHz ARM', 'Power': 'Internal AC PSU' },
        ['hub', 'rackmount', 'smartnest']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 6: Curtain Automation
      addProduct('curtain-automation', 'somfy', 'Somfy Glydea Ultra Curtain Motor', 'SF-GLY-01', 38999, true,
        'The quietest motor in the luxury curtain segment. Supports heavy fabrics up to 60kg.',
        ['Ultra Silent Operation', 'Heavy Load Capability', 'Soft Start and Soft Stop', 'Manual Tug Auto Activation'],
        { 'Noise Level': 'Less than 30dB', 'Load Limit': '60kg Max', 'Connectivity': 'Dry Contact, RTS Radio', 'Power Source': 'AC 230V' },
        ['curtain', 'motor', 'somfy', 'silent']);

      addProduct('curtain-automation', 'aqara', 'Aqara Curtain Driver E1 (Track)', 'AQ-CDE1-TR', 8999, true,
        'Battery-powered robot that hooks onto your existing curtain tracks to motorize them instantly.',
        ['No Wiring Required (Rechargeable)', 'Hooks onto U/I Tracks', 'Light Sensor Auto Mode', 'Matter over Zigbee Support'],
        { 'Battery Capacity': '6000mAh Lithium', 'Battery Life': 'Up to 10 months', 'Load Capacity': '12kg Max', 'Connectivity': 'Zigbee 3.0' },
        ['curtain', 'motor', 'aqara', 'battery']);

      addProduct('curtain-automation', 'aqara', 'Aqara Curtain Driver E1 (Rod)', 'AQ-CDE1-RD', 9499, true,
        'Rod version of the E1 driver, designed to roll along standard curtain poles and grommets.',
        ['Works on Grommet & Rod poles', '6000mAh Battery Power', 'Built-in Ambient Light Sensor', 'Voice Trigger Enabled'],
        { 'Supported Pole Diameter': '25-32 mm', 'Load Capacity': '12kg Max', 'Connectivity': 'Zigbee 3.0', 'Charging': 'USB-C 5V' },
        ['curtain', 'motor', 'aqara']);

      addProduct('curtain-automation', 'smartnest', 'SmartNest GlideTrack Motorized Rail', 'SN-GLID-05', 14999, true,
        'A complete package containing a 3-meter custom cut motorized rail track and silent DC motor.',
        ['Custom Track Lengths', 'Quiet DC Brushless Motor', 'Wi-Fi Direct Connection', 'Full Ceiling Mount Brackets'],
        { 'Rail Length': '3 Meters (Extendable)', 'Noise Level': 'Less than 35dB', 'Load Capacity': '35kg', 'Connectivity': 'Wi-Fi 2.4GHz' },
        ['curtain', 'motor', 'smartnest', 'track']);

      addProduct('curtain-automation', 'somfy', 'Somfy Irismo WireFree RTS', 'SF-IRIS-05', 29999, true,
        'Wire-free curtain motor with rechargeable battery, bypassing wall power routing challenges.',
        ['Wire-free Installation', 'Rechargeable Battery Wand', 'RTS Remote Controlled', 'Standard Somfy Reliability'],
        { 'Power Source': 'Rechargeable Li-ion battery', 'Load Limit': '45kg Max', 'Connectivity': 'RTS Radio, dry contact', 'Noise Level': '35dB' },
        ['curtain', 'motor', 'somfy']);

      addProduct('curtain-automation', 'smartnest', 'SmartNest Roller Shade Motor', 'SN-ROLL-06', 7999, true,
        'Motor insert for roller blinds and window shades. Easily program schedules for morning sun.',
        ['Fits Standard Roller Tubes', 'Schedule Shade heights', 'App Custom Level positioning', 'Compact In-Tube design'],
        { 'Tube Diameter Compatibility': '38 mm', 'Torque': '1.1 Nm', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': 'DC 24V' },
        ['curtain', 'motor', 'smartnest', 'roller shade']);

      addProduct('curtain-automation', 'somfy', 'Somfy Sonesse Ultra Quiet Motor', 'SF-SON-07', 32999, true,
        'Engineered for premium home theater blackout shades, offering zero vibration and absolute silence.',
        ['Theater Grade Blind Motor', 'Near Silent Operation', 'High Torque Lift', 'RS485 Protocol Controller'],
        { 'Torque': '6 Nm', 'Speed': '28 rpm', 'Noise Level': 'Less than 25dB', 'Connectivity': 'Wired / RS485' },
        ['curtain', 'motor', 'somfy']);

      addProduct('curtain-automation', 'aqara', 'Aqara Roller Shade Driver E1', 'AQ-RSHD-08', 5999, true,
        'Retrofit controller that pulls the beaded cords of your existing vertical/roller shades.',
        ['Retrofits beaded cords', 'Rechargeable Battery Pack', 'App Shade Calibration', 'Zigbee 3.0 protocol'],
        { 'Supported Cord Thickness': '3-6 mm', 'Battery Capacity': '1000mAh', 'Connectivity': 'Zigbee 3.0', 'Charging': 'USB-C' },
        ['curtain', 'motor', 'aqara', 'beaded cord']);

      addProduct('curtain-automation', 'smartnest', 'SmartNest Curtain Switch Module', 'SN-CSW-09', 18999, true, // Updated Price to fit INR
        'In-wall dual relay module to control traditional motorized curtain rails via touch panels.',
        ['Dual Relay Motor Direction', 'Fits inside switchboard', 'Calibrates transit times', 'Safety overload cutout'],
        { 'Max Load': '500W Inductive', 'Connectivity': 'Wi-Fi, Zigbee', 'Dimensions': '44 x 44 x 22 mm', 'Input Voltage': '100-240V AC' },
        ['curtain', 'switch', 'smartnest']);

      addProduct('curtain-automation', 'somfy', 'Somfy Pergola Pergola Motor', 'SF-PERG-10', 45999, false,
        'Heavy duty external motor designed for motorized patio pergolas and weather awnings.',
        ['IP55 Outdoor Weatherproof', 'Heavy Torque for external winds', 'Obstacle detection sensors', 'RTS Remote Control'],
        { 'Torque': '40 Nm', 'Speed': '12 rpm', 'Protection Rating': 'IP55', 'Connectivity': 'RTS Radio, Wired' },
        ['curtain', 'motor', 'somfy', 'pergola']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 7: Smart Appliances & Smart Plugs
      addProduct('smart-appliances-and-smart-plugs', 'tp-link', 'TP-Link Kasa Smart Plug Mini', 'TL-KSPM-01', 1999, true,
        'Ultra compact Wi-Fi plug that fits two in a standard outlet. Tracks real-time power metrics.',
        ['Energy Monitoring Analytics', 'Compact Space-saving size', 'Works with Alexa & Google', 'No Bridge Required'],
        { 'Max Current': '15A Max Load', 'Connectivity': 'Wi-Fi 2.4GHz', 'Dimensions': '38 x 66 x 60 mm', 'Input': 'AC 120-240V' },
        ['appliance', 'plug', 'tp link']);

      addProduct('smart-appliances-and-smart-plugs', 'tp-link', 'TP-Link Kasa Smart Power Strip', 'TL-KSPS-02', 3999, true,
        'Power strip with 3 independently controlled smart outlets and 2 USB charging ports.',
        ['3 Independent Smart Ports', 'USB Charge outlets', 'Surge Protection circuitry', 'Schedule timer setups'],
        { 'Outlets': '3 Smart Outlets, 2 USB', 'Surge Rating': '800 Joules', 'Connectivity': 'Wi-Fi 2.4GHz', 'Cord Length': '3 Feet' },
        ['appliance', 'plug', 'tp link', 'power strip']);

      addProduct('smart-appliances-and-smart-plugs', 'aqara', 'Aqara Smart Plug (Zigbee)', 'AQ-PLG-03', 2499, true,
        'Zigbee smart plug that acts as a router/repeater for your local smart network.',
        ['Extends Zigbee Network Range', 'Overload Protection Safety', 'Energy Usage logs', 'HomeKit Compatible'],
        { 'Max Current': '10A Max Load', 'Connectivity': 'Zigbee 3.0', 'Plug standard': 'Indian / EU type', 'Voltage': '220V' },
        ['appliance', 'plug', 'aqara']);

      addProduct('smart-appliances-and-smart-plugs', 'smartnest', 'SmartNest 16A Heavy Duty Plug', 'SN-HPG-04', 1499, true,
        'Designed for high-load appliances like air conditioners, geysers, and refrigerators.',
        ['Supports Geysers & ACs', 'High Wattage Capacity', 'Overheat Fuse cutoff', 'Schedule AC cycles'],
        { 'Max Current': '16A Max Load', 'Connectivity': 'Wi-Fi 2.4GHz', 'Material': 'Flame-retardant Polycarbonate', 'Protective Switch': 'Built-in Fuse' },
        ['appliance', 'plug', 'smartnest', 'heavy duty']);

      addProduct('smart-appliances-and-smart-plugs', 'tp-link', 'TP-Link Tapo Smart Plug', 'TL-TAPO-05', 1299, true,
        'Tapo ecosystem compatible plug featuring Away Mode to turn devices on/off randomly.',
        ['Away Mode anti-theft setting', 'Sleek Mini housing', 'Flame-retardant ABS', 'Google Home pairing'],
        { 'Max Current': '10A Max', 'Connectivity': 'Wi-Fi 2.4GHz', 'App support': 'Tapo App', 'Power Rating': '2300W' },
        ['appliance', 'plug', 'tp link']);

      addProduct('smart-appliances-and-smart-plugs', 'smartnest', 'SmartNest Quad Plug Adapter', 'SN-QP-06', 2999, true,
        'Sits on standard wall boards and splits one socket into four separately addressable smart plugs.',
        ['4 Sockets in one block', 'Individual App Controls', 'Master manual override', 'USB Fast charging port'],
        { 'Sockets count': '4 Indian standard sockets', 'USB Outputs': '2x USB 5V 2.1A', 'Connectivity': 'Wi-Fi 2.4GHz', 'Max combined load': '16A' },
        ['appliance', 'plug', 'smartnest']);

      addProduct('smart-appliances-and-smart-plugs', 'aqara', 'Aqara Dual Smart Relay Module', 'AQ-DRL-07', 2899, true,
        'Dual channel switch controller to hide inside wall boxes, automating two switches.',
        ['Automate Two switches', 'Interlock protection setting', 'External Switch connection', 'Zigbee Mesh Repeater'],
        { 'Channels count': '2 independent relays', 'Max Current': '10A Combined', 'Connectivity': 'Zigbee 3.0', 'Dimensions': '40 x 38 x 20 mm' },
        ['appliance', 'switch', 'aqara']);

      addProduct('smart-appliances-and-smart-plugs', 'tp-link', 'TP-Link Kasa Outdoor Plug', 'TL-OUTP-08', 2799, true,
        'Weatherproof dual outlet plug ideal for garden lights, pools, and Christmas lighting.',
        ['IP64 Weatherproof body', 'Dual independent outlets', 'Long Wi-Fi range antenna', 'Schedules for patio lighting'],
        { 'IP Rating': 'IP64 Dust/Water', 'Connectivity': 'Wi-Fi 2.4GHz long-range', 'Outlets': '2 Outdoor Outlets', 'Power Cord': '6 Inches' },
        ['appliance', 'plug', 'tp link', 'outdoor']);

      addProduct('smart-appliances-and-smart-plugs', 'smartnest', 'SmartNest Smart IR Feeder Plug', 'SN-PET-09', 3499, true,
        'Smart controller for pet feeders, featuring scheduled plug activation and sound reminders.',
        ['Schedule pet feedings', 'Acoustic buzzer reminders', 'Manual trigger feed button', 'Low energy design'],
        { 'Volt input': 'AC 220V', 'Max load': '5A', 'Connectivity': 'Wi-Fi 2.4GHz', 'Material': 'ABS Food-safe safe plastic' },
        ['appliance', 'plug', 'smartnest']);

      addProduct('smart-appliances-and-smart-plugs', 'smartnest', 'SmartNest Retrofit Switch', 'SN-RFS-10', 1899, false,
        'Single relay switch board retrofit module. Upgrade any wall fan or light to smart control.',
        ['Upgrade Wall Fans & Lights', 'Voice control companion', 'Retain mechanical switch function', 'Fits 2-module boxes'],
        { 'Load Capacity': 'Max 1000W resistive', 'Connectivity': 'Zigbee 3.0', 'Voltage': '100-240V AC', 'Dimensions': '46 x 46 x 18 mm' },
        ['appliance', 'switch', 'smartnest']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 8: Smart Thermostats & IR Controllers
      addProduct('smart-thermostats-and-ir-controllers', 'google-nest', 'Google Nest Learning Thermostat', 'GG-NTHM-01', 22999, true,
        ' Learns your schedule and programs itself to save energy. Displays temp on sleek metal ring.',
        ['Auto-Schedule Learning', 'Auto-Away Energy Saver', 'Farsight temperature display', 'Energy History logs'],
        { 'Screen': '2.0" Color Display', 'Ring Material': 'Stainless Steel', 'Connectivity': 'Wi-Fi, Bluetooth, Thread', 'HVAC Compatibility': '95% of 24V systems' },
        ['thermostat', 'google nest', 'climate']);

      addProduct('smart-thermostats-and-ir-controllers', 'google-nest', 'Google Nest Thermostat', 'GG-NTH2-02', 12999, true,
        'Simplified smart thermostat featuring mirrored display screen and touch-slide control bar.',
        ['Mirrored Glass Display', 'Touch-slide adjustment', 'Saves up to 15% on heating/cooling', 'Alerts for filter replacements'],
        { 'Screen': 'Mirrored LCD', 'Connectivity': 'Wi-Fi, Bluetooth', 'Power Source': 'C-wire or Power Connector', 'Material': 'Recycled Plastic Casing' },
        ['thermostat', 'google nest']);

      addProduct('smart-thermostats-and-ir-controllers', 'honeywell', 'Honeywell Home T9 Thermostat', 'HW-T9-03', 18499, true,
        'Includes smart room sensors to focus climate comfort on occupied spaces.',
        ['Smart Room Sensors included', 'Multi-room temp balancing', 'Geofencing auto-away mode', 'Humidity readings'],
        { 'Screen': 'Color Touchscreen', 'Wireless Sensor Range': '200 Feet', 'Connectivity': 'Wi-Fi 2.4GHz', 'HVAC Compatibility': 'Conventional C-Wire' },
        ['thermostat', 'honeywell']);

      addProduct('smart-thermostats-and-ir-controllers', 'honeywell', 'Honeywell Home T5 Thermostat', 'HW-T5-04', 11999, true,
        'Simple rectangular touchscreen smart thermostat with geofence routing support.',
        ['Location-based Climate Control', '7-Day Scheduling options', 'Adaptive recovery learning', 'Filter alerts'],
        { 'Screen': 'Monochrome Touchscreen', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': 'C-Wire Required', 'Wiring': '7-Terminal HVAC' },
        ['thermostat', 'honeywell']);

      addProduct('smart-thermostats-and-ir-controllers', 'aqara', 'Aqara Smart Thermostat E1', 'AQ-RTV-05', 6499, true,
        'Radiator thermostat valve to automate individual room heaters and water lines.',
        ['Radiator Valve Replacement', 'Geofencing heating trigger', 'External Temp Sensor linking', 'Frost Protection mode'],
        { 'Valve Type': 'M30 x 1.5mm adapter', 'Battery': '2x AA Batteries', 'Connectivity': 'Zigbee 3.0', 'Battery Life': 'Up to 1 year' },
        ['thermostat', 'radiator valve', 'aqara']);

      addProduct('smart-thermostats-and-ir-controllers', 'smartnest', 'SmartNest Universal IR Blaster', 'SN-IRB-06', 1999, true,
        'Tiny USB-powered device that replicates remote controls for TVs, ACs, and setups.',
        ['360 degree IR coverage', 'Massive remote database library', 'Custom DIY button learning', 'Schedule TV & AC states'],
        { 'Power Input': '5V 1A Micro-USB', 'IR Frequency': '38 KHz', 'IR Range': 'Up to 8 meters', 'Connectivity': 'Wi-Fi 2.4GHz' },
        ['ir controller', 'blaster', 'smartnest']);

      addProduct('smart-thermostats-and-ir-controllers', 'aqara', 'Aqara Hub M2 (IR controller)', 'AQ-HM2-IR', 5999, true,
        'Smart gateway with integrated infrared transmitter array, controlling older home appliances.',
        ['Gateway & IR Transmitter Combo', 'Ethernet Port backhaul', 'Apple Home climate sync', 'Local automations offline'],
        { 'IR Range': '360 degree 10m', 'Zigbee Range': 'Up to 30 meters indoors', 'Connectivity': 'Ethernet, IR, Zigbee', 'Power': '5V DC' },
        ['ir controller', 'hub', 'aqara']);

      addProduct('smart-thermostats-and-ir-controllers', 'smartnest', 'SmartNest AC Controller Pro', 'SN-ACPRO-08', 4999, true,
        'Wall display panel that wires directly to your split AC unit for smart touch climate inputs.',
        ['Direct AC interface wiring', 'Sleek glass touchscreen', 'Local ambient temp reads', 'Automates Fan Speeds'],
        { 'Display': '2.8" LCD Screen', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power Input': 'AC 220V', 'Dimensions': '86 x 86 x 35 mm' },
        ['thermostat', 'ac controller', 'smartnest']);

      addProduct('smart-thermostats-and-ir-controllers', 'honeywell', 'Honeywell Smart Zone Controller', 'HW-ZC-09', 24999, true,
        'Multi-zone HVAC damper control box to regulate airflow across multiple floors.',
        ['Controls up to 4 Zones', 'Integrated Damper LEDs', 'Heavy duty relays', 'Professional HVAC integration'],
        { 'Zone Support': '4 Zones standard', 'Power': '24V AC Transformer', 'Connectivity': 'Wired / HVAC bus', 'Casing': 'Flame retardant plastic' },
        ['thermostat', 'zone controller', 'honeywell']);

      addProduct('smart-thermostats-and-ir-controllers', 'google-nest', 'Google Nest Temperature Sensor', 'GG-NTS-10', 3999, false,
        'Tiny puck sensor that reports ambient temperature to your Nest Thermostat to balance room temps.',
        ['Discreet Puck design', 'Place on walls or shelves', 'Balances room temperature splits', 'Long-life Lithium battery'],
        { 'Dimensions': '50 x 50 x 20 mm', 'Battery Type': 'CR2 Lithium', 'Battery Life': 'Up to 2 years', 'Connectivity': 'Bluetooth LE' },
        ['sensor', 'temperature', 'google nest']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      // CATEGORY 9: Smart Video Doorbells
      addProduct('smart-video-doorbells', 'ring', 'Ring Video Doorbell Pro 2', 'RG-VDP2-01', 24999, true,
        'Premium wired doorbell with head-to-toe video, 3D Motion Detection, and built-in Alexa greetings.',
        ['Head-to-Toe 1536p HD Video', '3D Motion Detection Radar', 'Alexa greetings automated replies', 'Dual-band Wi-Fi connectivity'],
        { 'Resolution': '1536p HD Video', 'Field of View': '150 degrees vertical/horizontal', 'Connectivity': 'Wi-Fi 2.4/5GHz', 'Power': 'Hardwired' },
        ['doorbell', 'video doorbell', 'ring']);

      addProduct('smart-video-doorbells', 'ring', 'Ring Video Doorbell (2020)', 'RG-VD20-02', 9999, true,
        'The classic smart doorbell featuring clear 1080p video, real-time alerts, and simple battery mount.',
        ['1080p HD Video resolution', 'Real-Time ring alerts', 'Built-in rechargeable battery', 'Simple installation steps'],
        { 'Resolution': '1080p HD', 'Field of View': '155 degrees horizontal', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': 'Rechargeable Battery / Wired' },
        ['doorbell', 'ring']);

      addProduct('smart-video-doorbells', 'google-nest', 'Google Nest Doorbell (Battery)', 'GG-NDB-03', 17999, true,
        'Intelligent video doorbell that knows the difference between people, parcels, animals, and vehicles.',
        ['Intelligent Alerts built-in', 'Tall 3:4 aspect ratio video', 'Local backup video storage', 'Wire-free battery installation'],
        { 'Resolution': '960 x 1280 Video', 'Aspect Ratio': '3:4 Portrait view', 'Connectivity': 'Wi-Fi, Bluetooth LE', 'Power': 'Rechargeable Battery' },
        ['doorbell', 'google nest']);

      addProduct('smart-video-doorbells', 'google-nest', 'Google Nest Doorbell (Wired)', 'GG-NDW-04', 18999, true,
        'Continuous 24/7 recording doorbell with crystal clear HDR night vision and sleek glass chassis.',
        ['24/7 Continuous Recording option', 'HDR Video with Night Vision', 'Sleek scratch resistant glass', 'Familiar Face recognition alerts'],
        { 'Resolution': '1600 x 1200 Video', 'Framerate': '30 fps', 'Connectivity': 'Wi-Fi 802.11ac', 'Power': 'Hardwired HVAC transformer' },
        ['doorbell', 'google nest']);

      addProduct('smart-video-doorbells', 'aqara', 'Aqara Video Doorbell G4', 'AQ-VDB-05', 12999, true,
        'Direct local storage chime kit and Apple HomeKit Secure Video support. Operates on battery or wire.',
        ['Apple HomeKit Secure Video', 'Free Local Cloud Storage', 'Wireless Chime Repeater included', 'Local Face Recognition AI'],
        { 'Resolution': '1080p HD', 'Field of View': '162 degrees', 'Connectivity': 'Wi-Fi 2.4GHz, Zigbee Chime', 'Power': '6x AA Batteries / Wired' },
        ['doorbell', 'aqara', 'homekit']);

      addProduct('smart-video-doorbells', 'ring', 'Ring Video Doorbell 4', 'RG-VD4-06', 19999, true,
        'Battery powered doorbell featuring Pre-Roll color video previews to see events before they ring.',
        ['Color Pre-Roll Video preview', 'Quick release battery cartridge', 'Customizable motion privacy zones', 'Works with Echo Show screens'],
        { 'Resolution': '1080p HD', 'Connectivity': 'Wi-Fi 2.4/5GHz', 'Power': 'Rechargeable Battery wand', 'Battery Life': 'Up to 6 months' },
        ['doorbell', 'ring']);

      addProduct('smart-video-doorbells', 'smartnest', 'SmartNest Video Doorbell View', 'SN-VDB-07', 7999, true,
        'Cost-effective smart doorbell featuring local SD card recording and direct Wi-Fi app linkage.',
        ['MicroSD Card slot support', 'Two-Way voice response system', 'IP65 Weather Rating construction', 'App Push on press event'],
        { 'Resolution': '1080p HD', 'Field of View': '140 degrees', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': '2x Rechargeable Batteries' },
        ['doorbell', 'smartnest']);

      addProduct('smart-video-doorbells', 'ring', 'Ring Video Doorbell Elite', 'RG-VDELT-08', 34999, true,
        'Flush-mount PoE doorbell for absolute power stability and zero lag high speed video streams.',
        ['PoE Power and Ethernet connection', 'Flush Wall Mount casing', 'HD Video and Two Way talk', 'Professional security build'],
        { 'Resolution': '1080p HD', 'Connectivity': 'RJ45 Ethernet (PoE)', 'Material': 'Interchangeable Faceplates', 'Dimensions': '119 x 69 x 9.6 mm' },
        ['doorbell', 'ring', 'premium']);

      addProduct('smart-video-doorbells', 'aqara', 'Aqara Doorbell Chime Extension', 'AQ-CHM-09', 2499, true,
        'Indoor plug-in chime receiver to extend doorbell alerts to basement, terrace, or backyard.',
        ['95dB high-pitch sound chime', 'Custom audio ringtones', 'Acts as Zigbee bridge node', 'Volume controls on body'],
        { 'Power': 'Wall plug AC 220V', 'Siren Volume': '95dB Max', 'Connectivity': 'Zigbee 3.0', 'Dimensions': '65 x 65 x 30 mm' },
        ['doorbell', 'chime', 'aqara']);

      addProduct('smart-video-doorbells', 'smartnest', 'SmartNest Intercom Adapter', 'SN-ICA-10', 5999, false,
        'Retrofit module to bridge old analog indoor building intercom handsets into modern smartphones.',
        ['Automate Building Intercoms', 'Remote door buzzer triggers', 'Audio sync to smartphone', 'Retrofit hidden module'],
        { 'Wiring Compatibility': '2-wire / 5-wire systems', 'Connectivity': 'Wi-Fi 2.4GHz', 'Power': 'USB 5V / Internal battery', 'Dimensions': '50 x 50 x 15 mm' },
        ['doorbell', 'intercom adapter', 'smartnest']);

      // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

      // Setup images mapping corresponding to their categories to present stunning visuals
      const imagesByCategory = {
        'smart-door-locks': [
          'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80'
        ],
        'cctv-and-security-cameras': [
          'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-lighting': [
          'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-sensors': [
          'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-home-panels-and-hubs': [
          'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
        ],
        'curtain-automation': [
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-appliances-and-smart-plugs': [
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-thermostats-and-ir-controllers': [
          'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
        ],
        'smart-video-doorbells': [
          'https://images.unsplash.com/photo-1621508603526-f38b7405e4bd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80'
        ]
      };

      // Populate images for all the 90 devices
      for (const prod of productsToSeed) {
        const catSlug = Object.keys(categoriesMap).find(key => categoriesMap[key].toString() === prod.category.toString());
        prod.image = (imagesByCategory[catSlug] && imagesByCategory[catSlug][0]) || 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80';
      }

      await Product.create(productsToSeed);
      console.log(`[SEEDER] ${productsToSeed.length} Products seeded successfully (10 per category).`);
    }
  } catch (error) {
    console.error('Error running seeder:', error);
  }
};

module.exports = seedData;
