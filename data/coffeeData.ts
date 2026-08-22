export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'special-blends' | 'filter-coffee' | 'combo' | 'reserve';
  price: number; // in INR
  originalPrice?: number; // for sale items in INR
  weight: string;
  weightGrams: number;
  origin: string;
  country: string;
  region: string;
  producer: string;
  elevation: string;
  elevationNum: number;
  process: string;
  varietal: string;
  cuppingScore: number;
  roastLevel: number; // 1 (Light) to 5 (Dark)
  roastLevelName: string;
  blendRatio: string;
  tastingNotes: string[];
  description: string;
  story: string;
  suitableFor?: {
    fine: string;
    medium: string;
    coarse: string;
  };
  image: string;
  videoPreview: string;
  badge?: string;
  flavorProfile: {
    acidity: number;
    sweetness: number;
    body: number;
    floral: number;
    fruit: number;
    complexity: number;
  };
}

export interface OriginRegion {
  id: string;
  name: string;
  country: string;
  region: string;
  elevation: string;
  annualRainfall: string;
  harvestSeason: string;
  keyVarietals: string[];
  partnerSince: string;
  heroVideo: string;
  heroImage: string;
  description: string;
  producerHighlight: {
    name: string;
    farm: string;
    avgPricePaid: string;
    cMarketDiff: string;
    quote: string;
  };
  featuredCoffeeId: string;
}

export interface BrewMethod {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  defaultCoffeeGrams: number;
  ratio: number; // water = coffee * ratio
  grindSize: string;
  waterTemp: string;
  totalTime: string;
  equipment: string[];
  stepImages?: string[];
  steps: {
    stage: string;
    time: string;
    timeSeconds: number;
    waterTarget: string;
    waterPercentage: number;
    instruction: string;
  }[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'olive-backed-sunbird',
    name: 'Olive Backed Sunbird',
    subtitle: '100% Arabica Single Estate Blend',
    category: 'special-blends',
    price: 750.00,
    weight: '500 gms',
    weightGrams: 500,
    origin: 'Chikmagalur Highlands, Karnataka',
    country: 'India',
    region: 'Western Ghats / Baba Budangiri',
    producer: 'BNR Enterprises & Estate Growers',
    elevation: '1,200 - 1,550 MASL',
    elevationNum: 1375,
    process: 'Washed & Sun-Dried on Raised Beds',
    varietal: '100% Arabica (Selection 795 & Chandragiri)',
    cuppingScore: 89.5,
    roastLevel: 2,
    roastLevelName: 'Medium-Light Signature',
    blendRatio: '100% Arabica Coffee',
    tastingNotes: ['Mild Fruit Nectar', 'Roasted Hazelnut', 'Wild Honey', 'Silky Crema'],
    description: '100% Arabica Coffee. This premier artisan blend offers coffee lovers delicate mild fruity brightness layered over warm roasted hazelnut aromatics and a clean, uplifting finish.',
    story: 'Named in honor of the vibrant Olive Backed Sunbird that thrives in the biodiverse shade canopy of the Western Ghats. Only top-grade Arabica beans harvested at peak ripeness are selected and gently roasted to reveal inherent floral sweetness.',
    suitableFor: {
      fine: 'Espresso, Moka Pot, Turkish',
      medium: 'Flat Bottom Drip, Siphon, Aeropress, South Indian Filter',
      coarse: 'French Press, Percolator, Chemex, Cold Brew'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2023/04/olive-n.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: '100% Arabica Signature',
    flavorProfile: {
      acidity: 78,
      sweetness: 92,
      body: 65,
      floral: 88,
      fruit: 90,
      complexity: 89
    }
  },
  {
    id: 'greater-racket-tailed-drongo',
    name: 'Greater Racket-Tailed Drongo',
    subtitle: 'Arabica & Robusta Master Harmonization',
    category: 'special-blends',
    price: 700.00,
    weight: '500 gms',
    weightGrams: 500,
    origin: 'Chikmagalur & Hassan Foothills, Karnataka',
    country: 'India',
    region: 'Western Ghats Biodiversity Belt',
    producer: 'BNR Master Roasters',
    elevation: '1,050 - 1,400 MASL',
    elevationNum: 1225,
    process: 'Washed Arabica & Monsooned Robusta Blend',
    varietal: 'Arabica S.795 & Premium Robusta Parchment',
    cuppingScore: 88.0,
    roastLevel: 3,
    roastLevelName: 'Medium Golden Roast',
    blendRatio: 'Arabica & Robusta Master Harmony',
    tastingNotes: ['Golden Honey', 'Nutty Caramel', 'Warm Cocoa', 'Dense Crema'],
    description: 'This blend offers coffee lovers lush honey tones with a balanced nutty caramel feel. Combining all-round sweetness of high-grown Arabica with the thick, persistent crema of premium Robusta.',
    story: 'Inspired by the agile Greater Racket-Tailed Drongo, a celebrated bird of Karnataka’s rainforests. Crafted for coffee lovers seeking intense flavor density without harsh bitterness.',
    suitableFor: {
      fine: 'Espresso, Moka Pot, Turkish',
      medium: 'Flat Bottom Drip, Siphon, Aeropress, South Indian Filter',
      coarse: 'French Press, Percolator, Chemex, Cold Brew'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2023/04/greater-n.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: 'Signature Honey & Crema',
    flavorProfile: {
      acidity: 58,
      sweetness: 88,
      body: 86,
      floral: 60,
      fruit: 70,
      complexity: 85
    }
  },
  {
    id: 'red-whiskered-bulbul',
    name: 'Red Whiskered Bulbul',
    subtitle: 'Artisan Medium Roast with Fruit Notes',
    category: 'special-blends',
    price: 650.00,
    weight: '500 gms',
    weightGrams: 500,
    origin: 'Sakleshpur & Hassan Foothills, Karnataka',
    country: 'India',
    region: 'Western Ghats Rainforest Corridor',
    producer: 'BNR Enterprises',
    elevation: '950 - 1,300 MASL',
    elevationNum: 1125,
    process: 'Pulp Sun-Dried & Washed Micro-Lots',
    varietal: 'Specialty Selection Blend',
    cuppingScore: 87.5,
    roastLevel: 3,
    roastLevelName: 'Medium Roast Balanced',
    blendRatio: 'Specialty Estate Blend',
    tastingNotes: ['Mild Fruity', 'Rich Bodied Cocoa', 'Velvety Crema', 'Almond Toffee'],
    description: 'This medium roast blend delivers a rich-bodied, comforting cup with mild fruity top notes and a luscious crema that lingers gracefully after every sip.',
    story: 'Named after the spirited Red Whiskered Bulbul, common across South Indian coffee estates. Roasted in small batches in our Hassan roasting unit to bring forth vibrant, balanced aromatics.',
    suitableFor: {
      fine: 'Espresso, Moka Pot, Turkish',
      medium: 'Flat Bottom Drip, Siphon, Aeropress, South Indian Filter',
      coarse: 'French Press, Percolator, Chemex, Cold Brew'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2023/04/red-n.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: 'Rich Bodied Roast',
    flavorProfile: {
      acidity: 62,
      sweetness: 82,
      body: 84,
      floral: 65,
      fruit: 78,
      complexity: 82
    }
  },
  {
    id: 'flame-baked-woodpecker',
    name: 'Flame Baked Woodpecker',
    subtitle: '100% Bold Robusta Roasted to Perfection',
    category: 'special-blends',
    price: 500.00,
    weight: '500 gms',
    weightGrams: 500,
    origin: 'Coorg & Hassan Lowlands, Karnataka',
    country: 'India',
    region: 'Karnataka Western Ghats',
    producer: 'BNR Enterprises',
    elevation: '800 - 1,100 MASL',
    elevationNum: 950,
    process: 'Natural Sun-Dried & Flame Roasted',
    varietal: '100% Bold Grade-A Robusta',
    cuppingScore: 86.0,
    roastLevel: 5,
    roastLevelName: 'Dark Umber Bold',
    blendRatio: '100% Robusta Coffee',
    tastingNotes: ['Dark Chocolate', 'Roasted Nuts', 'Earthy Woods', 'Syrupy Crema'],
    description: 'This is 100% Robusta Coffee. Formulated especially for those who crave a powerful, earthy punch with profound dark chocolate nut undertones and intense crema.',
    story: 'Flame Baked Woodpecker pays homage to the bold spirit of Indian shade-grown Robusta. Flame roasting under precise thermal curves produces a low-acid, full-throttle morning brew.',
    suitableFor: {
      fine: 'Espresso, Moka Pot, Turkish',
      medium: 'Flat Bottom Drip, Siphon, Aeropress, South Indian Filter',
      coarse: 'French Press, Percolator, Chemex, Cold Brew'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2023/04/flame-n.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: '100% Bold Robusta',
    flavorProfile: {
      acidity: 30,
      sweetness: 65,
      body: 98,
      floral: 25,
      fruit: 35,
      complexity: 76
    }
  },
  {
    id: 'surprise-filter-coffee-500g',
    name: 'Surprise Filter Coffee (500 gms)',
    subtitle: 'Authentic 70:30 South Indian Kaapi',
    category: 'filter-coffee',
    price: 410.00,
    weight: '500 gms',
    weightGrams: 500,
    origin: 'Chikmagalur & Hassan, Karnataka',
    country: 'India',
    region: 'South Indian Kaapi Heritage Belt',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,450 MASL',
    elevationNum: 1200,
    process: 'Estate Roasted & Precision Ground',
    varietal: '70% Graded Coffee & 30% Fine Chicory',
    cuppingScore: 89.0,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Classic Kaapi Aroma', 'Malty Caramel', 'Dark Cocoa', 'Velvety Milk Froth'],
    description: 'Our 500 gms family pack ensures that the love for authentic South Indian Filter Coffee stays strong all month. Master-blended with 70% graded coffee and 30% fine chicory for the thickest, most aromatic decoction.',
    story: 'Continuing the iconic Kaapi legacy pioneered by legendary figures like Kaapi Pudi Sakamma. Expertly roasted at our Hassan facility and sealed in aroma-lock freshness pouches.',
    suitableFor: {
      fine: 'South Indian Brass Filter, Moka Pot',
      medium: 'Traditional Drip Decoction Maker, Aeropress',
      coarse: 'French Press Kaapi'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/500-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: 'Top Bestseller Filter Kaapi',
    flavorProfile: {
      acidity: 45,
      sweetness: 86,
      body: 95,
      floral: 40,
      fruit: 55,
      complexity: 88
    }
  },
  {
    id: 'surprise-filter-coffee-200g',
    name: 'Surprise Filter Coffee (200 gms)',
    subtitle: 'Daily Morning Ritual Kaapi Pack',
    category: 'filter-coffee',
    price: 165.00,
    weight: '200 gms',
    weightGrams: 200,
    origin: 'Chikmagalur & Hassan, Karnataka',
    country: 'India',
    region: 'South Karnataka Coffee Belt',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,450 MASL',
    elevationNum: 1200,
    process: 'Estate Roasted & Precision Ground',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 88.5,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Caramelized Chicory', 'Roasted Chicory Aroma', 'Dark Chocolate', 'Rich Decoction'],
    description: 'Our 200 gms pack can quench the need for coffee for days. Combined with value for money, it is the ideal morning ritual pack for your home.',
    story: 'Freshly ground to the exact micrometric particle size required for traditional stainless steel and brass South Indian filters.',
    suitableFor: {
      fine: 'South Indian Brass Filter, Moka Pot',
      medium: 'Drip Decoction, Aeropress',
      coarse: 'French Press'
    },
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/200-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: 'Daily Essential Pack',
    flavorProfile: {
      acidity: 45,
      sweetness: 85,
      body: 94,
      floral: 40,
      fruit: 50,
      complexity: 86
    }
  },
  {
    id: 'surprise-filter-coffee-50g',
    name: 'Surprise Filter Coffee (50 gms Trial)',
    subtitle: 'Pocket-Friendly Trial Pack',
    category: 'filter-coffee',
    price: 45.00,
    weight: '50 gms',
    weightGrams: 50,
    origin: 'Chikmagalur, Karnataka',
    country: 'India',
    region: 'Western Ghats',
    producer: 'BNR Enterprises',
    elevation: '1,100 - 1,400 MASL',
    elevationNum: 1250,
    process: 'Estate Roasted 70:30 Blend',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 88.0,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Golden Decoction', 'Malty Cocoa', 'Toasted Caramel', 'Fresh Aroma'],
    description: 'Our 50 gms pack is ideal for your trial. A pocket-friendly buy for the experience of awesomeness before you go for a bigger pack.',
    story: 'Experience the signature taste of Surprise Coffee without commitment. Yields 6-8 authentic cups of traditional filter coffee.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/200-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: 'Pocket Trial Pack',
    flavorProfile: {
      acidity: 45,
      sweetness: 85,
      body: 92,
      floral: 38,
      fruit: 48,
      complexity: 84
    }
  },
  {
    id: 'surprise-ultimate-pack-1kg',
    name: 'Surprise Ultimate Pack (1 Kg)',
    subtitle: 'Master Roasted Bulk Heritage Bag',
    category: 'reserve',
    price: 680.00,
    weight: '1 Kg (1000 gms)',
    weightGrams: 1000,
    origin: 'Chikmagalur & Hassan Estates',
    country: 'India',
    region: 'Western Ghats Highlands',
    producer: 'BNR Enterprises',
    elevation: '1,100 - 1,500 MASL',
    elevationNum: 1300,
    process: 'Slow Drum Roasted in Hassan HQ',
    varietal: '70% Premium Graded Coffee : 30% Chicory',
    cuppingScore: 90.0,
    roastLevel: 4,
    roastLevelName: 'Artisan Medium-Dark',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Intense Roasted Cocoa', 'Golden Molasses', 'Silky Viscosity', 'Long Sweet Aftertaste'],
    description: 'The ultimate bulk pack for true coffee lovers, bustling joint families, and boutique cafes. Slow drum-roasted to preserve every nuance of fragrant oils.',
    story: 'Packed in a heavy-duty foil bag with degassing valve and zip seal, guaranteeing bakery-fresh aroma cup after cup.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/ult-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: '1 Kg Ultimate Heritage Pack',
    flavorProfile: {
      acidity: 48,
      sweetness: 90,
      body: 96,
      floral: 45,
      fruit: 60,
      complexity: 91
    }
  },
  {
    id: 'combo-200x2-500',
    name: 'Surprise Combo: 200g x 2 + 500g',
    subtitle: 'Super Saver Family Bundle (900g Total)',
    category: 'combo',
    price: 705.00,
    originalPrice: 740.00,
    weight: '900 gms (2x200g + 1x500g)',
    weightGrams: 900,
    origin: 'Hassan & Chikmagalur Estates',
    country: 'India',
    region: 'Karnataka',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,450 MASL',
    elevationNum: 1200,
    process: 'Estate Roasted 70:30 Blend',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 89.0,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Rich Malty Body', 'Dark Chocolate', 'Aromatic Decoction'],
    description: 'Special promotional bundle featuring two 200g pouches and one 500g pouch. Provides optimal flexibility for freshness and daily brewing.',
    story: 'Keep the 500g pouch in your kitchen pantry while carrying a fresh 200g bag on weekend trips or gifting to loved ones.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/200-x-500-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: 'Save ₹35 • Best Value Bundle',
    flavorProfile: {
      acidity: 45,
      sweetness: 86,
      body: 95,
      floral: 40,
      fruit: 55,
      complexity: 88
    }
  },
  {
    id: 'combo-500x2',
    name: 'Surprise Combo: 500g x 2 (Twin Pack)',
    subtitle: '1 Kg Twin Pack for True Kaapi Connoisseurs',
    category: 'combo',
    price: 781.00,
    originalPrice: 820.00,
    weight: '1000 gms (2x500g)',
    weightGrams: 1000,
    origin: 'Hassan & Chikmagalur Estates',
    country: 'India',
    region: 'Karnataka',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,450 MASL',
    elevationNum: 1200,
    process: 'Estate Roasted 70:30 Blend',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 89.0,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Classic Kaapi Aroma', 'Rich Decoction', 'Malty Caramel'],
    description: 'Double your joy with two 500g pouches of authentic South Indian Filter Coffee. Sealed with fresh aroma-locks to ensure zero loss of volatility.',
    story: 'Crafted for daily double-tumbler drinkers who never want their morning filter kaapi ritual interrupted.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/ggx2-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: 'Save ₹39 • Twin 500g Pack',
    flavorProfile: {
      acidity: 45,
      sweetness: 86,
      body: 95,
      floral: 40,
      fruit: 55,
      complexity: 88
    }
  },
  {
    id: 'combo-200x5',
    name: 'Surprise Combo: 200g x 5 (Mega Pack)',
    subtitle: 'Freshness Guaranteed in 5 Separate Pouches',
    category: 'combo',
    price: 786.00,
    originalPrice: 825.00,
    weight: '1000 gms (5x200g)',
    weightGrams: 1000,
    origin: 'Hassan & Chikmagalur Estates',
    country: 'India',
    region: 'Karnataka',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,450 MASL',
    elevationNum: 1200,
    process: 'Estate Roasted 70:30 Blend',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 89.0,
    roastLevel: 4,
    roastLevelName: 'Medium-Dark Traditional',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Freshness First', 'Velvety Milk Froth', 'Deep Caramel'],
    description: 'Five individual 200g packs. Open one at a time to maintain peak bean aroma and essential oils from the first day to the last.',
    story: 'Eliminates flavor degradation from repeated bag opening. Each 200g pouch delivers restaurant-quality frothy filter coffee.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/200X5-Web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    badge: 'Save ₹39 • 5x Freshness Pack',
    flavorProfile: {
      acidity: 45,
      sweetness: 85,
      body: 94,
      floral: 40,
      fruit: 50,
      complexity: 86
    }
  },
  {
    id: 'combo-500-1kg-ult',
    name: 'Surprise Combo: 500g + Ultimate Pack 1 Kg',
    subtitle: '1.5 Kg Grand Master Heritage Bundle',
    category: 'combo',
    price: 1038.00,
    originalPrice: 1090.00,
    weight: '1500 gms (1x500g + 1x1Kg)',
    weightGrams: 1500,
    origin: 'Hassan & Chikmagalur Estates',
    country: 'India',
    region: 'Karnataka',
    producer: 'BNR Enterprises',
    elevation: '1,000 - 1,500 MASL',
    elevationNum: 1250,
    process: 'Slow Drum Roasted Heritage Roast',
    varietal: '70% Coffee & 30% Chicory',
    cuppingScore: 90.0,
    roastLevel: 4,
    roastLevelName: 'Master Medium-Dark',
    blendRatio: '70% Coffee & 30% Chicory',
    tastingNotes: ['Maximum Value', 'Dark Cocoa', 'Golden Decoction', 'Heavy Body'],
    description: 'Our largest bundle: 1.5 kilograms of authentic South Indian Filter Coffee combining one 500g pouch and one 1Kg Ultimate bulk pack.',
    story: 'Unbeatable value for genuine filter kaapi devotees. Freshly dispatched direct from our Hassan Growth Centre roastery.',
    image: 'https://surprisecoffee.in/wp-content/uploads/2022/10/500-1-kg-web.png',
    videoPreview: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    badge: 'Save ₹52 • 1.5 Kg Grand Bundle',
    flavorProfile: {
      acidity: 46,
      sweetness: 88,
      body: 96,
      floral: 42,
      fruit: 58,
      complexity: 90
    }
  }
];

export const ORIGIN_REGIONS: OriginRegion[] = [
  {
    id: 'chikmagalur',
    name: 'Chandragiri Hills & Baba Budangiri',
    country: 'Chikmagalur, Karnataka',
    region: 'The Birthplace of Indian Coffee',
    elevation: '1,100 - 1,600 MASL',
    annualRainfall: '1,800 - 2,400 mm',
    harvestSeason: 'November – February (Arabica Peak)',
    keyVarietals: ['Selection 795', 'Chandragiri', 'Selection 9', 'Cauvery'],
    partnerSince: '2004 (BNR Legacy)',
    heroVideo: 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4',
    heroImage: 'https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-23-at-1.17.48-PM.jpeg',
    description: 'Legend tells that 17th-century Sufi saint Baba Budan smuggled seven raw coffee seeds in his beard from Yemen and planted them on the sacred Chandragiri hills of Chikmagalur. Today, these mist-shrouded high-altitude peaks produce India’s most aromatic, shade-grown Arabicas under canopies of silver oak, fig, and rosewood trees.',
    producerHighlight: {
      name: 'Baba Budangiri Estate Smallholders',
      farm: 'Chandragiri Highlands Micro-Lots',
      avgPricePaid: '₹420 / kg green bean',
      cMarketDiff: '+48% above local mandi benchmark',
      quote: 'Growing coffee under natural native forest shade protects soil fertility and lets coffee cherries mature slowly, concentrating natural sugars.'
    },
    featuredCoffeeId: 'olive-backed-sunbird'
  },
  {
    id: 'hassan-roastery',
    name: 'Hassan Growth Centre Roastery',
    country: 'Hassan, Karnataka',
    region: 'BNR Enterprises Roasting & Packaging HQ',
    elevation: '960 MASL',
    annualRainfall: '1,050 mm',
    harvestSeason: 'Year-Round Small-Batch Roasting',
    keyVarietals: ['Graded Plantation A', 'Robusta Cherry', 'Fine Roasted Chicory'],
    partnerSince: '2004',
    heroVideo: 'https://videos.pexels.com/video-files/2675510/2675510-hd_1920_1080_24fps.mp4',
    heroImage: 'https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-11-at-11.47.43-AM.jpeg',
    description: 'Located at Plot No 1, 118, S.No.115/P, Hassan Growth Centre, KIADB Industrial Area. Our state-of-the-art in-house roasting facility houses precision profiling roasters with strict temperature curve controls and flat-bottom zipper packaging with one-way degassing valves to lock in aroma.',
    producerHighlight: {
      name: 'BNR Enterprises Master Craftsmen',
      farm: 'Surprise Coffee Hassan Roasting Campus',
      avgPricePaid: '100% Direct Sourced',
      cMarketDiff: 'Zero Brokerage / Direct Estate Trade',
      quote: 'We roast green beans to their fullest flavor potential, grinding to exact micron tolerances for the ultimate South Indian Kaapi decoction.'
    },
    featuredCoffeeId: 'surprise-filter-coffee-500g'
  },
  {
    id: 'coorg-sakleshpur',
    name: 'Coorg & Sakleshpur Rainforest Corridor',
    country: 'Kodagu / Western Ghats, Karnataka',
    region: 'Biodiversity Hotspot Shade Estates',
    elevation: '900 - 1,400 MASL',
    annualRainfall: '2,500 - 3,200 mm',
    harvestSeason: 'December – March (Robusta & Arabica)',
    keyVarietals: ['Robusta Parchment', 'S.274', 'Arabica S.795'],
    partnerSince: '2010',
    heroVideo: 'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4',
    heroImage: 'https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-11-at-11.38.57-AM.jpeg',
    description: 'The lush, evergreen rainforest belt of Coorg and Sakleshpur provides an abundance of rainfall, fertile volcanic soil, and multi-tiered shade where coffee beans grow alongside cardamom, black pepper, and orange groves.',
    producerHighlight: {
      name: 'Western Ghats Rainforest Collective',
      farm: 'Sakleshpur High-Canopy Farms',
      avgPricePaid: '₹390 / kg green bean',
      cMarketDiff: '+35% above commodity baseline',
      quote: 'Inter-cropping with black pepper and cardamom infuses our robust beans with distinct spicy and nutty undertones found nowhere else on earth.'
    },
    featuredCoffeeId: 'greater-racket-tailed-drongo'
  }
];

export const BREW_METHODS: BrewMethod[] = [
  {
    id: 'south-indian-filter',
    name: 'South Indian Filter (Authentic Kaapi)',
    icon: 'Coffee',
    tagline: 'The timeless 4-step ritual of brewing golden South Indian decoction',
    defaultCoffeeGrams: 20,
    ratio: 5.0, // 1:5 ratio for powder to hot water
    grindSize: 'Fine to Medium-Fine Filter Grind',
    waterTemp: '92°C – 94°C (Boil 2 mins, pause 10 secs)',
    totalTime: '10:00 – 15:00',
    equipment: [
      'Traditional Brass / Stainless Steel Filter (Upper & Lower Chamber)',
      'Perforated Pressing Umbrella Disc',
      'Tumbler and Davarah (Dabarah) Set',
      'Fresh Boiled Whole Milk & Sugar to taste'
    ],
    stepImages: [
      'https://surprisecoffee.in/wp-content/uploads/2021/10/f1-1.png',
      'https://surprisecoffee.in/wp-content/uploads/2021/10/f2-1.png',
      'https://surprisecoffee.in/wp-content/uploads/2021/10/f3-1.png',
      'https://surprisecoffee.in/wp-content/uploads/2021/10/f4-1.jpg'
    ],
    steps: [
      {
        stage: 'Step 1: Add Powder & Level',
        time: '0:00 - 0:30',
        timeSeconds: 0,
        waterTarget: '0ml',
        waterPercentage: 0,
        instruction: 'Add 2 to 3 teaspoons (approx 15-20g) of Surprise Filter Coffee powder into the upper pierced chamber. Place the pressing umbrella disc gently on top to level the bed without compressing too hard.'
      },
      {
        stage: 'Step 2: Pour Hot Water & Bloom',
        time: '0:30 - 2:00',
        timeSeconds: 30,
        waterTarget: '50ml - 75ml',
        waterPercentage: 100,
        instruction: 'Boil water for 2 mins (ideal temp 92°C to 94°C). Count 1 to 10 before pouring 50-75ml of hot water onto the pressing disc. Leave the lid open for 2 to 3 minutes to inhale the magical blossoming aroma of freshly brewing coffee.'
      },
      {
        stage: 'Step 3: Brew Rich Decoction',
        time: '2:00 - 12:00',
        timeSeconds: 120,
        waterTarget: 'Decoction Collection',
        waterPercentage: 100,
        instruction: 'Cover with the lid and allow the thick, viscous golden decoction to slowly drip into the lower chamber over 7 to 15 minutes. Pure science + art = ultimate coffee.'
      },
      {
        stage: 'Step 4: Mix with Hot Milk & Froth',
        time: '12:00 - 15:00',
        timeSeconds: 720,
        waterTarget: '150ml Milk (1:4 Ratio)',
        waterPercentage: 100,
        instruction: 'Mix 1 part decoction with 3 to 4 parts (approx 150ml) of steaming hot thick milk. Add sugar to taste. Pour back and forth between the Tumbler and Davarah from a height to generate a frothy crema crown. Sip to Refresh Your Senses!'
      }
    ]
  },
  {
    id: 'pour-over',
    name: 'Pour Over / Drip (V60 & Chemex)',
    icon: 'Droplet',
    tagline: 'Ideal for highlight single estate florals in Sunbird & Drongo',
    defaultCoffeeGrams: 18,
    ratio: 16.0,
    grindSize: 'Medium Grind (Kosher salt consistency)',
    waterTemp: '93°C / 200°F',
    totalTime: '3:00',
    equipment: ['Hario V60 or Chemex Dripper', 'Paper Filter (Rinsed)', 'Gooseneck Kettle', 'Digital Scale'],
    steps: [
      {
        stage: 'Bloom Phase',
        time: '0:00 - 0:45',
        timeSeconds: 0,
        waterTarget: '55g',
        waterPercentage: 19,
        instruction: 'Pour 55g of 93°C water in gentle concentric spirals from the center outwards. Allow coffee bed to expand and degas for 45 seconds.'
      },
      {
        stage: 'Main Concentric Pour',
        time: '0:45 - 1:45',
        timeSeconds: 45,
        waterTarget: '180g',
        waterPercentage: 62,
        instruction: 'Pour steadily in smooth circular rings without touching the filter walls, keeping the slurry temperature high and agitated.'
      },
      {
        stage: 'Final Fill & Drawdown',
        time: '1:45 - 3:00',
        timeSeconds: 105,
        waterTarget: '288g',
        waterPercentage: 100,
        instruction: 'Complete the pour to 288g total weight. Give one gentle swirl to flatten the coffee bed and allow clean drawdown to complete by 3:00.'
      }
    ]
  },
  {
    id: 'moka-pot',
    name: 'Moka Pot / Stovetop Espresso',
    icon: 'Flame',
    tagline: 'Deep, syrupy extraction suited for Flame Baked Woodpecker',
    defaultCoffeeGrams: 18,
    ratio: 7.0,
    grindSize: 'Fine Grind (slightly coarser than espresso)',
    waterTemp: 'Pre-heated boiling water in base',
    totalTime: '4:30',
    equipment: ['Bialetti 3-Cup Moka Pot', 'Pre-heated Water Kettle', 'Damp cold towel for cooling'],
    steps: [
      {
        stage: 'Base Chamber Preparation',
        time: '0:00 - 1:00',
        timeSeconds: 0,
        waterTarget: 'Fill below pressure valve (120ml)',
        waterPercentage: 100,
        instruction: 'Fill bottom reservoir with pre-boiled hot water up to the safety release valve. Pre-heating avoids cooking the grounds prematurely.'
      },
      {
        stage: 'Basket Loading',
        time: '1:00 - 1:30',
        timeSeconds: 60,
        waterTarget: '18g Level Bed',
        waterPercentage: 100,
        instruction: 'Fill basket loosely with finely ground coffee. Level flat with your finger without tamping down.'
      },
      {
        stage: 'Stovetop Extraction',
        time: '1:30 - 4:30',
        timeSeconds: 90,
        waterTarget: 'Rich Creamy Stream',
        waterPercentage: 100,
        instruction: 'Place over low heat with the lid open. As hazelnut-colored crema begins to stream into the upper column, reduce heat. Remove and cool base on damp cloth once it sputters.'
      }
    ]
  },
  {
    id: 'french-press-coldbrew',
    name: 'French Press & Cold Brew Immersion',
    icon: 'Clock',
    tagline: 'Full immersion brewing for rich body and zero bitterness',
    defaultCoffeeGrams: 30,
    ratio: 12.0,
    grindSize: 'Coarse Sand / Sea Salt Grind',
    waterTemp: '94°C (Hot) or Ambient Filtered (Cold Brew)',
    totalTime: '4:00 (Hot) / 16:00:00 (Cold)',
    equipment: ['French Press (8-Cup)', 'Bamboo Stirrer', 'Timer'],
    steps: [
      {
        stage: 'Immersion Saturation',
        time: '0:00 - 1:00',
        timeSeconds: 0,
        waterTarget: '360g',
        waterPercentage: 100,
        instruction: 'Add coarsely ground Surprise Coffee into the carafe. Pour all 360g hot water vigorously to saturate all grounds uniformly.'
      },
      {
        stage: 'Steeping & Crust Break',
        time: '1:00 - 4:00',
        timeSeconds: 60,
        waterTarget: '4-Minute Immersion',
        waterPercentage: 100,
        instruction: 'At 4 minutes, gently stir the floating crust with a spoon. Skim off any excess foam or chaff with two spoons for ultra-clean mouthfeel.'
      },
      {
        stage: 'Gentle Press & Decant',
        time: '4:00 - 4:30',
        timeSeconds: 240,
        waterTarget: 'Serve Clean Cup',
        waterPercentage: 100,
        instruction: 'Insert plunger and press down gently without forcing. Decant immediately into cups to avoid over-extraction.'
      }
    ]
  }
];

export const TRANSPARENCY_METRICS = {
  directTradePercent: '100%',
  directTradeLabel: 'Directly Sourced Karnataka Estates',
  heritageYears: '20+ Years',
  heritageLabel: 'BNR Enterprises Roasting Mastery',
  coffeeChicoryRatio: '70 : 30',
  coffeeChicoryLabel: 'Golden Filter Kaapi Formula',
  freshnessSeal: 'Triple-Layer',
  freshnessLabel: 'Flat-Bottom Zipper Aroma Protection'
};
