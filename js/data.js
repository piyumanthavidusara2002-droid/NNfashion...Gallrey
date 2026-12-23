/* =========================================================
   NN FASHION GALLERY — Product Catalog & Brand Data
   Pure Vanilla JS (Zero Backend / Zero Node.js)
   All product photos stored locally in assets/images/
   ========================================================= */

window.NN_CONFIG = {
  brandName: 'NN Fashion Gallery',
  whatsappNumber: '94771234567',
  phoneDisplay: '+94 77 123 4567',
  email: 'hello@nnfashiongallery.lk',
  address: 'No. 42, Ward Place, Colombo 07, Sri Lanka',
  hours: 'Mon – Sun: 10:00 AM – 8:30 PM',
  freeShippingLKR: 15000,
  standardShippingLKR: 450,
  expressShippingLKR: 850,
  usdRate: 300,
  promoCodes: {
    NN10: { type: 'percent', value: 10, label: '10% Off Your Order' },
    WELCOME15: { type: 'percent', value: 15, label: '15% Welcome Offer' },
    FREESHIP: { type: 'shipping', value: 0, label: 'Free Island-Wide Delivery' }
  },
  districts: [
    'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Galle', 'Matara',
    'Kurunegala', 'Negombo', 'Ratnapura', 'Anuradhapura', 'Jaffna',
    'Badulla', 'Batticaloa', 'Trincomalee', 'Hambantota', 'Kegalle',
    'Matale', 'Nuwara Eliya', 'Puttalam', 'Polonnaruwa'
  ]
};

window.NN_PRODUCTS = [
  {
    id: 'nn-01',
    name: 'Aurelia Belted Linen Midi Dress',
    category: 'women',
    collection: 'Monsoon Linen Edit',
    price: 8900,
    comparePrice: 10500,
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 42,
    stock: 9,
    sku: 'NN-W-101',
    images: [
      'assets/images/prod-linen-dress.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/editorial-boutique.jpg'
    ],
    colors: [
      { name: 'Ivory Cream', hex: '#F3EFE6' },
      { name: 'Warm Sand', hex: '#D4C3AD' },
      { name: 'Espresso', hex: '#3A2E27' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% European Flax Linen (Breathable 175 GSM)',
    care: 'Gentle cold machine wash or hand wash. Line dry in shade. Warm steam iron inside out.',
    fit: 'Relaxed tailored bodice with adjustable waist buckle belt. Midi length hits mid-calf.',
    description: 'Cut from breathable European flax linen tailored for warm island days, the Aurelia Midi Dress features sculpted puff sleeves, a flattering V-neckline, and a waist-defining belted sash that moves gracefully from brunch to evening cocktails.'
  },
  {
    id: 'nn-02',
    name: 'Savile Sand Double-Breasted Blazer Set',
    category: 'women',
    collection: 'Colombo Tailoring',
    price: 16500,
    comparePrice: 18900,
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 28,
    stock: 6,
    sku: 'NN-W-102',
    images: [
      'assets/images/prod-blazer-set.jpg',
      'assets/images/editorial-boutique.jpg',
      'assets/images/prod-linen-dress.jpg'
    ],
    colors: [
      { name: 'Warm Sand', hex: '#D8C7B2' },
      { name: 'Oatmeal', hex: '#E6DDD1' },
      { name: 'Charcoal', hex: '#2F2E2C' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Structured Linen-Viscose Tailoring Twill',
    care: 'Dry clean only. Hang blazer on wide wooden shoulder hanger to preserve lapel shape.',
    fit: 'Relaxed double-breasted jacket paired with elongating high-waist wide-leg trousers.',
    description: 'Sharp modern tailoring softened for tropical climates. Sold as a coordinated two-piece suit featuring matte horn buttons, breathable half-lining, and fluid pleated wide-leg trousers crafted for boardroom polish or gallery openings.'
  },
  {
    id: 'nn-03',
    name: 'Veranda Resort Linen Wrap Dress',
    category: 'women',
    collection: 'Monsoon Linen Edit',
    price: 9600,
    comparePrice: 11200,
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 36,
    stock: 7,
    sku: 'NN-W-103',
    images: [
      'assets/images/hero-main.jpg',
      'assets/images/prod-linen-dress.jpg',
      'assets/images/editorial-boutique.jpg'
    ],
    colors: [
      { name: 'Champagne Ivory', hex: '#EFE7DA' },
      { name: 'Sandstone', hex: '#D0BCA5' },
      { name: 'Soft Sage', hex: '#7A8678' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% Organic Stonewashed Flax Linen',
    care: 'Cold gentle hand or machine wash. Line dry out of direct sun.',
    fit: 'True wrap silhouette allowing effortless waist adjustment and three-quarter cuffed sleeves.',
    description: 'The centerpiece of our 2026 flagship campaign. Sunlit, breathable, and quietly luxurious, the Veranda Wrap Dress drapes softly across the body and transitions smoothly from coastal getaways to city evenings.'
  },
  {
    id: 'nn-04',
    name: 'Noir Espresso Unstructured Linen Blazer',
    category: 'men',
    collection: 'Colombo Tailoring',
    price: 18900,
    comparePrice: 21500,
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 31,
    stock: 8,
    sku: 'NN-M-201',
    images: [
      'assets/images/prod-men-blazer.jpg',
      'assets/images/prod-men-kurta.jpg',
      'assets/images/editorial-boutique.jpg'
    ],
    colors: [
      { name: 'Espresso Brown', hex: '#43332B' },
      { name: 'Warm Stone', hex: '#B9AC9B' },
      { name: 'Charcoal Slate', hex: '#2E2F30' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Breathable Wool-Linen Hopsack Weave',
    care: 'Dry clean only. Brush lightly with a garment brush after wear.',
    fit: 'Modern tailored slim fit with natural unpadded shoulders and patch pockets.',
    description: 'Refined smart-casual elegance without the heaviness. Tailored in an airy espresso hopsack wool-linen weave with butterfly half-lining to keep you cool at Colombo rooftop dinners, weddings, and client meetings.'
  },
  {
    id: 'nn-05',
    name: 'Ceylon Textured Festive Kurta',
    category: 'ethnic',
    collection: 'Festive Heritage',
    price: 9400,
    comparePrice: null,
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 51,
    stock: 12,
    sku: 'NN-E-301',
    images: [
      'assets/images/prod-men-kurta.jpg',
      'assets/images/prod-men-blazer.jpg',
      'assets/images/editorial-boutique.jpg'
    ],
    colors: [
      { name: 'Warm Ivory', hex: '#EFE9DE' },
      { name: 'Champagne Stone', hex: '#D8CCBA' },
      { name: 'Pearl Sand', hex: '#E4D8C6' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Handloom Silk-Cotton Slub Blend',
    care: 'Hand wash cold or gentle dry clean. Steam press from reverse.',
    fit: 'Classic tailored straight cut with side vents and concealed placket.',
    description: 'Understated festive sophistication tailored in breathable silk-cotton slub. Finished with delicate tone-on-tone hand embroidery along the mandarin collar and placket — ideal for Avurudu, Eid, engagements, and cultural evenings.'
  },
  {
    id: 'nn-06',
    name: 'NN Gallery Neutral Linen Capsule Edit',
    category: 'capsule',
    collection: 'Signature Capsule',
    price: 21900,
    comparePrice: 25500,
    isNew: false,
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 19,
    stock: 5,
    sku: 'NN-C-401',
    images: [
      'assets/images/editorial-boutique.jpg',
      'assets/images/prod-linen-dress.jpg',
      'assets/images/prod-blazer-set.jpg'
    ],
    colors: [
      { name: 'Earth Neutral Trio', hex: '#C7B8A5' },
      { name: 'Ivory & Espresso', hex: '#493D34' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Curated 100% Linen Shirt, Relaxed Trousers & Layering Piece',
    care: 'See individual garment tags. Packaged in a reusable NN muslin travel bag.',
    fit: 'Relaxed coordinated wardrobe trio designed to mix and match effortlessly.',
    description: 'Bring home the unmistakable NN Fashion Gallery flagship aesthetic with our curated three-piece neutral wardrobe edit — hand-selected at our Ward Place studio in timeless alabaster, sand, and espresso tones.'
  }
];

window.NN_COLLECTIONS = [
  {
    id: 'monsoon-linen',
    title: 'Monsoon Linen Edit',
    subtitle: 'Season 2026',
    description: 'Sun-washed European flax linen tailored in airy silhouettes designed specifically for Sri Lanka’s tropical elegance. Calm alabaster, oatmeal, and warm stone tones that breathe effortlessly.',
    image: 'assets/images/prod-linen-dress.jpg',
    filterLink: 'shop.html?collection=Monsoon%20Linen%20Edit'
  },
  {
    id: 'colombo-tailoring',
    title: 'Colombo Tailoring',
    subtitle: 'Power & Ease',
    description: 'Structured double-breasted sand suiting for women and airy unstructured espresso blazers for men. Precision silhouettes softened for warm island afternoons and gallery nights.',
    image: 'assets/images/prod-blazer-set.jpg',
    filterLink: 'shop.html?collection=Colombo%20Tailoring'
  },
  {
    id: 'festive-heritage',
    title: 'Festive Heritage',
    subtitle: 'Artisan Series',
    description: 'A refined contemporary tribute to South Asian craftsmanship. Subtle tone-on-tone hand embroidery, handloom silk-cotton slub weaves, and timeless silhouettes for weddings, Eid, and Avurudu.',
    image: 'assets/images/prod-men-kurta.jpg',
    filterLink: 'shop.html?collection=Festive%20Heritage'
  },
  {
    id: 'signature-capsule',
    title: 'The Flagship Capsule',
    subtitle: 'Curated Ward Place Edit',
    description: 'Discover our architectural Colombo 07 studio experience delivered to your doorstep — coordinated earth-toned pieces packaged in keepsake muslin garment bags.',
    image: 'assets/images/editorial-boutique.jpg',
    filterLink: 'shop.html?collection=Signature%20Capsule'
  }
];

window.NN_LOOKBOOK = [
  { image: 'assets/images/hero-main.jpg', title: 'Golden Courtyard', tag: 'Shop Veranda Wrap Dress', productId: 'nn-03' },
  { image: 'assets/images/prod-linen-dress.jpg', title: 'Alabaster Ease', tag: 'Shop Aurelia Midi Dress', productId: 'nn-01' },
  { image: 'assets/images/prod-blazer-set.jpg', title: 'Warm Tailoring', tag: 'Shop Savile Blazer Set', productId: 'nn-02' },
  { image: 'assets/images/prod-men-blazer.jpg', title: 'Evening Espresso', tag: 'Shop Linen Blazer', productId: 'nn-04' },
  { image: 'assets/images/prod-men-kurta.jpg', title: 'Modern Heritage', tag: 'Shop Festive Kurta', productId: 'nn-05' },
  { image: 'assets/images/editorial-boutique.jpg', title: 'Ward Place Atelier', tag: 'Shop Neutral Capsule', productId: 'nn-06' }
];

window.NN_DEFAULT_REVIEWS = [
  {
    productId: 'nn-01',
    name: 'Dilini Perera',
    location: 'Colombo 05',
    rating: 5,
    date: 'December 2026',
    comment: 'The linen quality is unreal — feels like a boutique purchase from Europe! Perfect fit for Sri Lankan weather and delivered next day.'
  },
  {
    productId: 'nn-02',
    name: 'Amaya Jayawardena',
    location: 'Kandy',
    rating: 5,
    date: 'December 2026',
    comment: 'Wore the Savile Sand Blazer Set to a launch event and received endless compliments. The drape and tailoring look effortlessly high-end!'
  },
  {
    productId: 'nn-04',
    name: 'Kasun Wijesekera',
    location: 'Colombo 07',
    rating: 5,
    date: 'December 2026',
    comment: 'Finally a blazer tailored for warm weather! Lightweight, super sharp shoulders, and the espresso shade pairs with everything.'
  },
  {
    productId: 'nn-05',
    name: 'Kavindu Silva',
    location: 'Galle',
    rating: 5,
    date: 'November 2026',
    comment: 'Ordered the Ceylon Festive Kurta via WhatsApp and COD. The collar embroidery and fabric softness are 10/10. Definitely buying more.'
  }
];
