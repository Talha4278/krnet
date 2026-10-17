export const PRODUCTS = [
  {
    id: 'football-pro-5mm',
    name: 'Pro-Match Stadium Football Net',
    category: 'Football',
    configuratorType: 'football',
    tagline: 'FIFA Tournament Grade 11-a-side & Academy Goal Netting',
    meshType: 'Hexagonal Diamond',
    twineThickness: '5.0mm',
    material: 'UV-Treated HDPE (High-Density Polyethylene)',
    tensileStrength: '240 kgf per strand',
    lifespan: '7-10 Years Outdoor',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Engineered in Sialkot for FIFA international tournament standard goal posts. Heavy-duty 5.0mm high-tenacity braided cord resists maximum shot impact velocity up to 140 km/h without knot distortion or fiber breakdown.',
    features: [
      'Engineered for standard full-size 7.32m x 2.44m FIFA stadium frames and youth goals',
      'Dual-lock hexagonal mesh weave dissipates kinetic impact evenly across adjacent nodes',
      'Infused with 500+ kLy UV stabilizers for zero rot and 10-year outdoor weather endurance',
      'Reinforced 8mm overlocked braided border rope for sag-free attachment to goal tension bars',
      'Compliant with FIFA Stadium Regulations and EN 748 Safety Standards'
    ],
    featured: true,
    specs: {
      meshSize: '120mm x 120mm Hexagonal',
      knotType: 'Double Knot Reinforced / Knotless Hex',
      colors: ['Pure White', 'KR Crimson & White Hex', 'Royal Blue & White', 'Fluorescent Yellow'],
      dimensions: '7.32m x 2.44m x 1.8m (Full Size 11-a-side)',
      weight: '8.4 kg / pair',
      uvRating: '500+ kLy (UV Stabilized Masterbatch)',
      temperatureRange: '-35°C to +75°C',
      knotBreakingStrength: '240 kgf (2.35 kN per strand)',
      cordConstruction: '48-Ply Interlocked Braided Core',
      borderRope: '8.0mm Heavy Braided Polypropylene with Brass Tie Eyelets'
    },
    configuratorOptions: {
      defaultDimensions: '11v11',
      dimensionPresets: [
        { label: 'Full Size 11-a-side (FIFA Match)', width: 7.32, height: 2.44, depth: 1.80, id: '11v11' },
        { label: 'Youth 9-a-side Goal', width: 6.40, height: 2.13, depth: 1.50, id: '9v9' },
        { label: 'Junior 7-a-side Goal', width: 4.88, height: 1.83, depth: 1.20, id: '7v7' },
        { label: 'Futsal / 5-a-side Goal', width: 3.00, height: 2.00, depth: 1.00, id: '5v5' },
        { label: 'Custom Dimension Goal', width: 7.32, height: 2.44, depth: 1.80, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 3.5, label: '3.5mm Training Grade', multiplier: 0.85, breakKgf: 175 },
        { gauge: 4.0, label: '4.0mm Club Match Standard', multiplier: 1.0, breakKgf: 205 },
        { gauge: 5.0, label: '5.0mm FIFA Stadium Pro (Default)', multiplier: 1.35, breakKgf: 240 },
        { gauge: 6.0, label: '6.0mm Ultra Heavy Armor Cord', multiplier: 1.7, breakKgf: 310 }
      ],
      meshStyles: [
        { id: 'hex', label: 'Hexagonal Diamond Mesh (120mm)', defaultAperture: 120 },
        { id: 'box', label: 'Standard Square Box Mesh (100mm)', defaultAperture: 100 }
      ],
      colors: ['Pure White', 'KR Crimson & White Hex', 'Royal Blue & White', 'Fluorescent Yellow', 'Black & White'],
      materials: ['hdpe', 'nylon']
    },
    b2bInfo: {
      moq: '25 Pairs / Custom Sizing Available',
      leadTime: '7-12 Business Days for standard batches',
      cartonPackaging: '2 Pairs per heavy waterproof export woven carton (60cm x 40cm x 35cm)',
      palletCapacity: '48 Cartons (96 Pairs) per standard Euro-pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'cricket-cage-hdpe',
    name: 'Sialkot Master Cricket Cage Netting',
    category: 'Cricket',
    configuratorType: 'cricket',
    tagline: 'High-Impact Academy Batting Tunnel & Lane Enclosures',
    meshType: 'Square Mesh',
    twineThickness: '3.0mm',
    material: 'High Tensile Nylon & HDPE Blend',
    tensileStrength: '185 kgf per strand',
    lifespan: '8+ Years Outdoor',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589801258579-18e091f4ca26?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Designed and woven in Sialkot for national cricket academies and county practice tunnels. Absorbs relentless high-speed leather cricket ball impact (up to 155+ km/h pace bowling) without fiber stretching, knot slipping, or tear damage.',
    features: [
      'Narrow 45mm x 45mm aperture guarantees zero ball pass-through even from sharp pull shots',
      'Specialized energy-dispersing braid dampens ball rebound to keep batting practice safe',
      'Seamless one-piece roof and sidewall options to eliminate dangerous gap seams',
      'High UV masterbatch prevents brittleness in intense tropical sun and humid monsoon climates',
      'ICC Academy specification approved for permanent outdoor frames and indoor batting cages'
    ],
    featured: true,
    specs: {
      meshSize: '45mm x 45mm Square Grid',
      knotType: 'Square Knotless Precision Machine Weave',
      colors: ['Dark Forest Green', 'Midnight Black', 'Optic White'],
      dimensions: 'Custom Enclosure Tunnels (12m x 3.6m x 3m)',
      weight: 'Custom roll sizing (~260 g/m²)',
      uvRating: '550 kLy (Outdoor Weather Rated)',
      temperatureRange: '-30°C to +70°C',
      knotBreakingStrength: '185 kgf (1.81 kN per strand)',
      cordConstruction: '32-Ply High Tensile Braided Blend',
      borderRope: '6.0mm Reinforced Selvage Edge on all sides'
    },
    configuratorOptions: {
      defaultDimensions: 'single-12',
      dimensionPresets: [
        { label: 'Standard Single Bay Tunnel (12m x 3.6m x 3m)', length: 12, width: 3.6, height: 3.0, id: 'single-12' },
        { label: 'Extended Run-Up Bay (18m x 3.6m x 3.6m)', length: 18, width: 3.6, height: 3.6, id: 'single-18' },
        { label: 'Double Academy Tunnel (12m x 7.2m x 3.0m)', length: 12, width: 7.2, height: 3.0, id: 'double-12' },
        { label: 'Triple Lane Complex (15m x 10.8m x 3.6m)', length: 15, width: 10.8, height: 3.6, id: 'triple-15' },
        { label: 'Custom Tunnel Dimensions', length: 15, width: 3.6, height: 3.0, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 2.5, label: '2.5mm Light Indoor Cage', multiplier: 0.85, breakKgf: 145 },
        { gauge: 3.0, label: '3.0mm Academy Standard (Default)', multiplier: 1.0, breakKgf: 185 },
        { gauge: 3.5, label: '3.5mm Heavy Duty Club Spec', multiplier: 1.25, breakKgf: 220 },
        { gauge: 4.0, label: '4.0mm High Velocity Heavy Armor', multiplier: 1.5, breakKgf: 260 }
      ],
      meshStyles: [
        { id: '45mm', label: '45mm Standard Cricket Square', defaultAperture: 45 },
        { id: '40mm', label: '40mm Ultra-Dense Academy Guard', defaultAperture: 40 }
      ],
      colors: ['Dark Forest Green', 'Midnight Black', 'Optic White'],
      materials: ['hdpe', 'nylon']
    },
    b2bInfo: {
      moq: '200 Square Meters / Custom Bay Configurations',
      leadTime: '8-14 Business Days',
      cartonPackaging: 'Heavy duty UV protective export bales with reinforced polypropylene wrapping',
      palletCapacity: '1,200 Square Meters per standard shipping pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'hockey-impact-pro',
    name: 'Titan Hockey High-Velocity Netting',
    category: 'Hockey',
    configuratorType: 'hockey',
    tagline: 'FIH Standard Field Hockey Heavy Impact Goal Netting',
    meshType: 'Square Knot Mesh',
    twineThickness: '4.5mm',
    material: 'UV-Treated Braided Polypropylene (PP)',
    tensileStrength: '210 kgf per strand',
    lifespan: '6-8 Years',
    image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-dense 40mm aperture knot pattern crafted specifically for field hockey ball strikes reaching over 130 km/h. Reinforced with high-abrasion braided polypropylene and heavy vinyl bottom wear skirts to resist backboard friction.',
    features: [
      'Micro-aperture 40mm mesh prevents compact hockey ball passthrough and wedging',
      'Heavy-density braided knotting absorbs acute kinetic energy without excessive trampoline rebound',
      'Optional 450mm reinforced bottom PVC wear-skirt prevents damage against goal timber backboards',
      'Zero moisture absorption keeps netting lightweight even during wet artificial turf watering',
      'Complies with International Hockey Federation (FIH) tournament regulations'
    ],
    featured: false,
    specs: {
      meshSize: '40mm x 40mm Dense Square',
      knotType: 'Machine Precision Double Knot with Thermal Setting',
      colors: ['Optic White', 'Navy Blue', 'KR Crimson Red'],
      dimensions: '3.66m x 2.14m x 1.2m (FIH Regulation Goal)',
      weight: '6.2 kg / set',
      uvRating: '450 kLy Polypropylene Blend',
      temperatureRange: '-25°C to +70°C',
      knotBreakingStrength: '210 kgf (2.05 kN per strand)',
      cordConstruction: '36-Ply Intertwined Braid',
      borderRope: '8.0mm Heavy Tensioning Headcord'
    },
    configuratorOptions: {
      defaultDimensions: 'fih-standard',
      dimensionPresets: [
        { label: 'FIH Official Goal (3.66m x 2.14m x 1.2m)', width: 3.66, height: 2.14, depth: 1.20, id: 'fih-standard' },
        { label: 'Deep Box Goal (3.66m x 2.14m x 1.5m)', width: 3.66, height: 2.14, depth: 1.50, id: 'deep-box' },
        { label: 'Youth Field Hockey (3.0m x 1.8m x 1.0m)', width: 3.00, height: 1.80, depth: 1.00, id: 'youth-hockey' },
        { label: 'Custom Hockey Goal Sizing', width: 3.66, height: 2.14, depth: 1.20, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 3.5, label: '3.5mm Club Practice Grade', multiplier: 0.85, breakKgf: 165 },
        { gauge: 4.5, label: '4.5mm Heavy FIH Pro Match (Default)', multiplier: 1.0, breakKgf: 210 },
        { gauge: 5.0, label: '5.0mm Armored Extreme Impact', multiplier: 1.3, breakKgf: 250 }
      ],
      meshStyles: [
        { id: '40mm', label: '40mm Anti-Ball Pocketing Square', defaultAperture: 40 },
        { id: '45mm', label: '45mm Tournament Standard', defaultAperture: 45 }
      ],
      colors: ['Optic White', 'Navy Blue', 'KR Crimson Red', 'Dark Green'],
      materials: ['pp', 'nylon']
    },
    b2bInfo: {
      moq: '20 Goal Sets',
      leadTime: '6-10 Business Days',
      cartonPackaging: '1 Set per polybag, 5 Sets per master export carton',
      palletCapacity: '35 Master Cartons per container pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'volleyball-champ-net',
    name: 'Olympic Tournament Volleyball Net',
    category: 'Volleyball',
    configuratorType: 'volleyball',
    tagline: 'FIVB Certified Professional Tournament Competition Net',
    meshType: 'Square Mesh',
    twineThickness: '3.5mm',
    material: 'Heavy Duty Nylon with Canvas Band',
    tensileStrength: '195 kgf',
    lifespan: '5-7 Years',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Features a 3-inch quad-stitched white vinyl canvas top headband with anti-rust brass grommets and a high-tensile PVC-coated steel cable tensioner for zero-sag net height fidelity in international championship matches.',
    features: [
      'Quadruple-stitched heavy 0.6mm PVC vinyl headband for extreme tension without ripout',
      '38ft / 11.5m aircraft-grade steel cable core with 1,200 kgf tensile capacity',
      'Standard side antenna pockets with hook-and-loop velcro fastening tabs',
      'Dense 100mm square knotless mesh with non-glare matte black finish',
      'FIVB and NCAA competition compliance standard'
    ],
    featured: true,
    specs: {
      meshSize: '100mm x 100mm Square Aperture',
      knotType: 'Knotless Precision Weave',
      colors: ['Matte Black Net with White Band'],
      dimensions: '9.5m x 1.0m (FIVB Standard) with 11.5m steel cable',
      weight: '3.8 kg / net complete with cable',
      uvRating: '400 kLy UV-Treated Nylon',
      temperatureRange: '-20°C to +65°C',
      knotBreakingStrength: '195 kgf (Twine Break Load)',
      cordConstruction: 'High-Elasticity Braided Nylon',
      borderRope: 'Heavy 3-inch Vinyl Top Band & 2-inch Bottom Canvas'
    },
    configuratorOptions: {
      defaultDimensions: 'fivb-indoor',
      dimensionPresets: [
        { label: 'FIVB Indoor Regulation (9.5m x 1.0m)', length: 9.5, height: 1.0, id: 'fivb-indoor' },
        { label: 'Olympic Beach Volleyball (8.5m x 1.0m)', length: 8.5, height: 1.0, id: 'beach-pro' },
        { label: 'High School / Tournament Long (10.0m x 1.0m)', length: 10.0, height: 1.0, id: 'tournament-10' },
        { label: 'Custom Net Length', length: 9.5, height: 1.0, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 3.0, label: '3.0mm School & Club Grade', multiplier: 0.85, breakKgf: 160 },
        { gauge: 3.5, label: '3.5mm Tournament Pro Match (Default)', multiplier: 1.0, breakKgf: 195 },
        { gauge: 4.0, label: '4.0mm Heavy Duty Championship', multiplier: 1.25, breakKgf: 235 }
      ],
      meshStyles: [
        { id: '100mm', label: '100mm FIVB Regulation Square', defaultAperture: 100 }
      ],
      colors: ['Matte Black Net with White Band', 'All White', 'Red Trim & White Band'],
      materials: ['nylon', 'pp']
    },
    b2bInfo: {
      moq: '30 Units',
      leadTime: '5-9 Business Days',
      cartonPackaging: 'Individually boxed with cable & side tension ropes, 10 units per export carton',
      palletCapacity: '40 Cartons per standard export pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'barrier-stadium-containment',
    name: 'Perimeter Stadium Barrier & Safety Netting',
    category: 'Barrier Nets',
    configuratorType: 'barrier',
    tagline: 'High-Strength Spectator Safety & Field Perimeter Boundary Netting',
    meshType: 'Square Grid',
    twineThickness: '2.5mm - 6.0mm Custom',
    material: 'Flame Retardant UV-HDPE',
    tensileStrength: '160 - 320 kgf',
    lifespan: '10+ Years',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Large-scale spectator protection, ball-stop barriers, and stadium perimeter netting. Engineered for severe outdoor weather exposure, extreme wind shear resistance, and zero structural decay across 10+ years of continuous stadium deployment.',
    features: [
      'Custom woven by the square meter to match exact stadium suspension wire spans',
      'Aerodynamically optimized square apertures minimize wind drag on tall support masts',
      'Flame-retardant NFPA 701 and DIN 4102 B1 fire rating options available for indoor arenas',
      'Continuous 10mm perimeter boundary rope machine-stitched along every outer edge',
      'Available with stainless steel snap hooks and tensioning carabiners every 300mm'
    ],
    featured: false,
    specs: {
      meshSize: '25mm to 150mm Custom Apertures',
      knotType: 'Double Knotted & Knotless Interlocked',
      colors: ['Midnight Black', 'Forest Green', 'Translucent White', 'KR Crimson Red'],
      dimensions: 'Custom Manufactured by the Square Meter (Up to 150m runs)',
      weight: '120g - 450g / m² depending on twine gauge',
      uvRating: '650+ kLy UV-Stabilized Masterbatch',
      temperatureRange: '-40°C to +80°C',
      knotBreakingStrength: '160 - 320 kgf (1.57 - 3.14 kN)',
      cordConstruction: 'Polymer Braided Core with High Abrasion Jacket',
      borderRope: '10mm Heavy Machine-Overlocked Selvage with Grommets'
    },
    configuratorOptions: {
      defaultDimensions: 'perimeter-50',
      dimensionPresets: [
        { label: 'Medium Arena Run (50m x 6m = 300 m²)', length: 50, height: 6, id: 'perimeter-50' },
        { label: 'Large Stadium Backstop (80m x 10m = 800 m²)', length: 80, height: 10, id: 'perimeter-80' },
        { label: 'High Elevation Barrier (30m x 12m = 360 m²)', length: 30, height: 12, id: 'perimeter-high' },
        { label: 'Custom Perimeter Dimensions', length: 40, height: 8, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 2.5, label: '2.5mm Light Spectator Net', multiplier: 0.85, breakKgf: 150 },
        { gauge: 3.5, label: '3.5mm Multi-Sport Standard (Default)', multiplier: 1.0, breakKgf: 200 },
        { gauge: 4.5, label: '4.5mm Heavy Ballstop Guard', multiplier: 1.3, breakKgf: 260 },
        { gauge: 6.0, label: '6.0mm Ultra-High Impact Stadium Shield', multiplier: 1.7, breakKgf: 340 }
      ],
      meshStyles: [
        { id: '25mm', label: '25mm Micro-Mesh (Golf & Cricket)', defaultAperture: 25 },
        { id: '45mm', label: '45mm Anti-Ball (Baseball & Cricket Cage)', defaultAperture: 45 },
        { id: '100mm', label: '100mm Multi-Sport & Football Perimeter', defaultAperture: 100 },
        { id: '120mm', label: '120mm Stadium Crowd & Roof Barrier', defaultAperture: 120 }
      ],
      colors: ['Midnight Black', 'Forest Green', 'Translucent White', 'KR Crimson Red'],
      materials: ['hdpe', 'nylon']
    },
    b2bInfo: {
      moq: '300 Square Meters',
      leadTime: '8-14 Business Days',
      cartonPackaging: 'High density UV-wrapped export bales on heavy wooden skids',
      palletCapacity: '2,500 Square Meters per container pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'padel-court-pro-net',
    name: 'Pro-Tour Padel Court & Enclosure Netting',
    category: 'Padel',
    configuratorType: 'padel',
    tagline: 'FIP Compliant 10m Padel Court Netting & Panoramic Glass Buffer Mesh',
    meshType: 'High-Density Knotless Square',
    twineThickness: '3.5mm - 4.5mm',
    material: 'UV-Treated Braided Polypropylene & High Tenacity Nylon',
    tensileStrength: '210 kgf per strand',
    lifespan: '7+ Years Outdoor',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Engineered specifically for modern panoramic padel tennis courts according to International Padel Federation (FIP) standards. Features heavy-duty 45mm knotless mesh with quad-stitched vinyl headbands, high-tension steel cable, and custom roof/upper wall ball-containment nets.',
    features: [
      'FIP regulation 10.0m x 0.92m court net with heavy-duty white PVC coated headband',
      'Anti-sag 6mm PVC coated steel wire cable with brass eyelets and tensioning turnbuckles',
      'Knotless 45mm square mesh prevents ball entrapment and deflection distortions',
      'Optional 4m high upper cage containment netting for indoor/outdoor club courts',
      'UV-stabilized for extreme sun exposure in Mediterranean and Middle Eastern climates'
    ],
    featured: true,
    specs: {
      meshSize: '45mm x 45mm Knotless Square',
      knotType: 'High-Precision Interlocked Weave',
      colors: ['Matte Black Net with White Band', 'All White', 'Ocean Blue'],
      dimensions: '10.0m x 0.92m (FIP Standard) / Custom Upper Enclosures',
      weight: '4.5 kg complete with cable',
      uvRating: '550+ kLy UV Stabilized Masterbatch',
      temperatureRange: '-30°C to +75°C',
      knotBreakingStrength: '210 kgf (2.05 kN per strand)',
      cordConstruction: '36-Ply Intertwined Braided Polypropylene',
      borderRope: 'Heavy 3-inch Vinyl Headband & Reinforced Overlocked Edges'
    },
    configuratorOptions: {
      defaultDimensions: 'fip-court',
      dimensionPresets: [
        { label: 'FIP Regulation Court Net (10.0m x 0.92m)', length: 10.0, height: 0.92, id: 'fip-court' },
        { label: 'Upper Glass Buffer Cage (20m x 2m = 40 m²)', length: 20.0, height: 2.0, id: 'buffer-cage' },
        { label: 'Full Court Roof Canopy Net (20m x 10m = 200 m²)', length: 20.0, height: 10.0, id: 'roof-canopy' },
        { label: 'Custom Padel Dimensions', length: 10.0, height: 1.0, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 3.0, label: '3.0mm Club Training Grade', multiplier: 0.85, breakKgf: 165 },
        { gauge: 3.5, label: '3.5mm FIP Pro Tour Match (Default)', multiplier: 1.0, breakKgf: 210 },
        { gauge: 4.5, label: '4.5mm Heavy Duty Club Enclosure', multiplier: 1.3, breakKgf: 260 }
      ],
      meshStyles: [
        { id: '45mm', label: '45mm FIP Tournament Square', defaultAperture: 45 }
      ],
      colors: ['Matte Black Net with White Band', 'All White', 'Ocean Blue'],
      materials: ['pp', 'nylon']
    },
    b2bInfo: {
      moq: '25 Units / Custom Court Packs',
      leadTime: '6-10 Business Days',
      cartonPackaging: 'Heavy duty individual cartons with tensioning cables',
      palletCapacity: '40 Cartons per standard export pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'safety-industrial-fall-arrest',
    name: 'Industrial Fall-Arrest & Safety Netting',
    category: 'Safety',
    configuratorType: 'safety',
    tagline: 'EN 1263-1 Standard Heavy-Duty Construction & Warehouse Fall Catch System',
    meshType: 'High-Energy Absorption Knotted Grid',
    twineThickness: '5.0mm - 6.0mm High Tensile',
    material: 'High-Tenacity Virgin Polyamide (Nylon 6.6) & High-Elasticity HDPE',
    tensileStrength: '350+ kgf per strand (High Energy Absorption)',
    lifespan: '8-10 Years Heavy Duty',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Certified industrial safety netting engineered in Sialkot according to EN 1263-1 (System S) standards. Designed for personnel fall arrest on high-rise construction sites, bridge building, scaffolding, and warehouse rack fall protection.',
    features: [
      'Certified under EN 1263-1 / OSHA standards for personnel fall-arrest up to 6m drop height',
      '12mm heavy braided poly perimeter border rope with minimum 30 kN breaking load',
      'Energy-dissipating knot construction decelerates falling masses smoothly without sudden shock rebound',
      'Optional micro-debris overlay mesh (20mm) prevents hand tools and rubble from falling through',
      'Includes tracking test cords for mandatory annual elongation and tensile safety audits'
    ],
    featured: true,
    specs: {
      meshSize: '60mm / 100mm Certified Apertures',
      knotType: 'High Tensile Double Knotted Machine Weave',
      colors: ['Safety Blue with Red Border', 'High-Vis Orange', 'Industrial Black'],
      dimensions: '5m x 10m / 7m x 15m / Custom Rig Spans',
      weight: '380g - 650g / m²',
      uvRating: '600+ kLy UV & Weather Resisting Treatment',
      temperatureRange: '-35°C to +80°C',
      knotBreakingStrength: '350+ kgf (3.43 kN per strand)',
      cordConstruction: 'Nylon 6.6 High-Tenacity Multi-Filament Core',
      borderRope: '12.0mm Heavy Braided Polypropylene with Tested 30 kN Break Load'
    },
    configuratorOptions: {
      defaultDimensions: 'system-s-10',
      dimensionPresets: [
        { label: 'Standard Bay Module (10m x 5m = 50 m²)', length: 10.0, height: 5.0, id: 'system-s-10' },
        { label: 'Long Scaffolding Span (15m x 5m = 75 m²)', length: 15.0, height: 5.0, id: 'system-s-15' },
        { label: 'Bridge / Heavy Span (20m x 8m = 160 m²)', length: 20.0, height: 8.0, id: 'system-s-20' },
        { label: 'Custom Industrial Rig Dimensions', length: 12.0, height: 6.0, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 4.5, label: '4.5mm Debris & Material Catch', multiplier: 0.85, breakKgf: 260 },
        { gauge: 5.0, label: '5.0mm EN 1263-1 Standard Personnel Fall (Default)', multiplier: 1.0, breakKgf: 350 },
        { gauge: 6.0, label: '6.0mm Heavy Armored Offshore Safety Net', multiplier: 1.35, breakKgf: 440 }
      ],
      meshStyles: [
        { id: '60mm', label: '60mm Heavy Personnel Fall Arrest', defaultAperture: 60 },
        { id: '100mm', label: '100mm EN 1263-1 System S', defaultAperture: 100 }
      ],
      colors: ['Safety Blue with Red Border', 'High-Vis Orange', 'Industrial Black'],
      materials: ['nylon', 'hdpe']
    },
    b2bInfo: {
      moq: '150 Square Meters / Custom Rig Packs',
      leadTime: '8-12 Business Days',
      cartonPackaging: 'Baled in heavy waterproof export wrapping with safety test tags',
      palletCapacity: '1,000 Square Meters per container pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  },
  {
    id: 'golf-baffle-impact-cage',
    name: 'Master Golf Impact Baffle & Simulator Netting',
    category: 'Golf',
    configuratorType: 'golf',
    tagline: 'High-Velocity 20mm Micro-Aperture Golf Driving Range & Simulator Cage',
    meshType: 'High-Density Archery Grade Micro-Mesh',
    twineThickness: '2.5mm - 3.2mm',
    material: 'High-Impact UV Stabilized Polyethylene & Braided Nylon',
    tensileStrength: '175 kgf per strand',
    lifespan: '8+ Years Outdoor / Lifetime Indoor',
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-dense 20mm micro-aperture netting specifically woven to safely absorb full-power golf driver impacts exceeding 220 km/h (140+ mph ball speed). Ideal for commercial driving ranges, residential golf simulator bays, and golf academy practice cages.',
    features: [
      'Ultra-compact 20mm square mesh guarantees zero golf ball pass-through or seam tearing',
      'Dead-stop kinetic absorption minimizes aggressive ball bounce-back toward the golfer',
      'Dual-layer baffle impact curtain options for high-volume commercial driving simulators',
      'Smooth knotless finish prevents ball scuffing, dimple damage, or premature wear',
      'Heavy 8mm perimeter leadline bottom rope option prevents ball escape under net bottom'
    ],
    featured: true,
    specs: {
      meshSize: '20mm x 20mm Micro-Aperture Grid',
      knotType: 'Knotless High-Density Raschel Weave',
      colors: ['Midnight Black', 'Forest Green', 'Indoor Studio White'],
      dimensions: '3m x 3m x 3m Simulator Bay / Custom Range Spans (Up to 100m)',
      weight: '210g - 360g / m²',
      uvRating: '600+ kLy UV Stabilized',
      temperatureRange: '-25°C to +75°C',
      knotBreakingStrength: '175 kgf (High Velocity Puncture Resistance)',
      cordConstruction: '30-Ply Intertwined Braided Polyethylene',
      borderRope: '8.0mm Heavy Overlocked Polypropylene Border with Eyelets'
    },
    configuratorOptions: {
      defaultDimensions: 'sim-bay-3',
      dimensionPresets: [
        { label: 'Simulator Bay Enclosure (3m x 3m x 3m)', length: 3.0, height: 3.0, id: 'sim-bay-3' },
        { label: 'Pro Studio Impact Screen (4m x 3m)', length: 4.0, height: 3.0, id: 'studio-4' },
        { label: 'Driving Range Barrier Run (30m x 8m = 240 m²)', length: 30.0, height: 8.0, id: 'range-run' },
        { label: 'Custom Golf Cage Dimensions', length: 5.0, height: 3.0, id: 'custom' }
      ],
      twineOptions: [
        { gauge: 2.2, label: '2.2mm Range Barrier Netting', multiplier: 0.85, breakKgf: 140 },
        { gauge: 2.8, label: '2.8mm High-Impact Baffle Standard (Default)', multiplier: 1.0, breakKgf: 175 },
        { gauge: 3.5, label: '3.5mm Commercial Simulator Heavy Duty', multiplier: 1.35, breakKgf: 230 }
      ],
      meshStyles: [
        { id: '20mm', label: '20mm Anti-Pass Through Golf Micro-Square', defaultAperture: 20 }
      ],
      colors: ['Midnight Black', 'Forest Green', 'Indoor Studio White'],
      materials: ['hdpe', 'nylon']
    },
    b2bInfo: {
      moq: '100 Square Meters / Custom Simulator Bay Kits',
      leadTime: '6-10 Business Days',
      cartonPackaging: 'Heavy duty UV protective export bales with reinforced corner edging',
      palletCapacity: '1,500 Square Meters per container pallet',
      fobPort: 'Sialkot Dry Port / Karachi Sea Port'
    }
  }
];

export const EXPORT_DESTINATIONS = [
  { country: 'United States & Canada', code: 'US', coordinates: { x: 22, y: 35 }, volume: '120,000+ Units/Yr', clients: 'MLS Academies, NCAA Facilities' },
  { country: 'United Kingdom & EU', code: 'GB', coordinates: { x: 48, y: 28 }, volume: '95,000+ Units/Yr', clients: 'Premier Football Clubs & County Cricket Cages' },
  { country: 'United Arab Emirates & Gulf', code: 'AE', coordinates: { x: 62, y: 46 }, volume: '60,000+ Units/Yr', clients: 'Sports Cities & FIFA Training Grounds' },
  { country: 'Australia & New Zealand', code: 'AU', coordinates: { x: 84, y: 72 }, volume: '50,000+ Units/Yr', clients: 'State Cricket Boards & Field Hockey Stadiums' },
  { country: 'Sialkot HQ (Manufacturing Hub)', code: 'PK', coordinates: { x: 67, y: 40 }, volume: 'Global Production Hub', clients: 'Khalil-Ur-Rehman Sports Complex, Sialkot' }
];

export const COMPLIANCE_BADGES = [
  { title: 'ISO 9001:2015 Certified', desc: 'International Quality Management Standard for Sporting Goods Manufacturing', icon: 'ShieldCheck' },
  { title: 'FIFA Standard Compliant', desc: 'Dimension, mesh aperture, and break tension adherence for match goals', icon: 'Award' },
  { title: 'ICC Specification Approved', desc: 'Cricket practice cage netting elasticity and high impact resistance rated', icon: 'CheckCircle2' },
  { title: 'Sialkot Craftsmanship', desc: 'Over 40 years of precision net spinning & hand-finishing heritage', icon: 'Flame' }
];

export const materials = [
  {
    name: 'UV-Treated Virgin HDPE (High-Density Polyethylene)',
    short: 'HDPE 500 kLy',
    description: 'Rot-proof virgin polymer infused with 500+ kLy UV stabilizers. 10-year outdoor stadium endurance.',
    color: '#C8102E',
  },
  {
    name: 'High-Tenacity Braided Nylon (Polyamide 6.6)',
    short: 'Nylon PA 6.6',
    description: 'Superior kinetic shock absorption and elastic memory. Ideal for high-velocity ball strikes.',
    color: '#3B82F6',
  },
  {
    name: 'Braided Knotless Polypropylene (PP)',
    short: 'Braided PP',
    description: 'Ultra-lightweight knotless weave with zero moisture retention and high drag resistance.',
    color: '#10B981',
  },
];

