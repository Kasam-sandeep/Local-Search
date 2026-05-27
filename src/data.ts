/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, SubCategory, BusinessListing, Review, Inquiry, SubscriptionPlan, Transaction } from './types.ts';

// Baseline coordinates - Center of New Delhi, India (Connaught Place)
export const METROPOLIS_CENTER = { lat: 28.6304, lng: 77.2177 };

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-electronics',
    name: 'Electronics & Mobiles',
    icon: 'Smartphone',
    description: 'Repair shops, dealers, appliance stores, and system integrators.'
  },
  {
    id: 'cat-healthcare',
    name: 'Healthcare & Medical',
    icon: 'HeartPulse',
    description: 'Cardiologists, dentists, multi-specialty clinics, and pharmacies.'
  },
  {
    id: 'cat-legal',
    name: 'Legal & Advocates',
    icon: 'Scale',
    description: 'Tax attorneys, corporate counselors, and litigation advocates.'
  },
  {
    id: 'cat-education',
    name: 'Education & Classes',
    icon: 'GraduationCap',
    description: 'Tuition hubs, language academies, coaching institutes, and music schools.'
  },
  {
    id: 'cat-finance',
    name: 'Financial & Banking',
    icon: 'Landmark',
    description: 'Nationalised banks, commercial lenders, microfinance, and asset advisors.'
  },
  {
    id: 'cat-government',
    name: 'Government Offices',
    icon: 'Building2',
    description: 'Municipal offices, passport authorities, and civil services hubs.'
  },
  {
    id: 'cat-hospitals',
    name: 'Hospitals',
    icon: 'Hospital',
    description: 'Super-specialty clinical campuses, trauma units, and public health setups.'
  },
  {
    id: 'cat-restaurants',
    name: 'Restaurants',
    icon: 'Utensils',
    description: 'Fine dining outlets, pizzerias, continental bistros, and local eateries.'
  },
  {
    id: 'cat-parks',
    name: 'Parks & Gardens',
    icon: 'Trees',
    description: 'Botanic sanctuaries, public leisure greenspaces, and eco-parks.'
  },
  {
    id: 'cat-gaming',
    name: 'Gaming Zones',
    icon: 'Gamepad2',
    description: 'High-end arcade zones, esports centers, and virtual reality arenas.'
  },
  {
    id: 'cat-resorts',
    name: 'Resorts & Stays',
    icon: 'Palmtree',
    description: 'Luxury beachside gateways, mountain cabins, and corporate wellness centers.'
  },
  {
    id: 'cat-hotels',
    name: 'Hotels',
    icon: 'Hotel',
    description: '5-star boutique hotels, budget guest houses, and business lodgings.'
  },
  {
    id: 'cat-foodcenters',
    name: 'Food Centers',
    icon: 'Soup',
    description: 'Street-food centers, dynamic community kitchens, and fast food hubs.'
  },
  {
    id: 'cat-retail',
    name: 'All Retailers',
    icon: 'ShoppingBag',
    description: 'Multi-brand shopping malls, hypermarkets, apparel shops, and fashion boutiques.'
  },
  {
    id: 'cat-pharmacy',
    name: 'Pharmacy',
    icon: 'Pills',
    description: '24/7 prescription dispensaries, diagnostic clinics, and compounding pharmacy hubs.'
  }
];

export const INITIAL_SUBCATEGORIES: SubCategory[] = [
  // Electronics
  { id: 'sub-mobile-repair', categoryId: 'cat-electronics', name: 'Mobile Phone Repairers', slug: 'mobile-repair' },
  { id: 'sub-appliances', categoryId: 'cat-electronics', name: 'Home Appliance Dealers', slug: 'appliance-dealers' },
  { id: 'sub-computer-sales', categoryId: 'cat-electronics', name: 'Computers & Hardwares', slug: 'computer-sales' },
  // Healthcare
  { id: 'sub-dentists', categoryId: 'cat-healthcare', name: 'Dentists', slug: 'dentists' },
  { id: 'sub-cardiologists', categoryId: 'cat-healthcare', name: 'Cardiologists', slug: 'cardiologists' },
  { id: 'sub-pharmacies', categoryId: 'cat-healthcare', name: 'Pharmacies', slug: 'pharmacies' },
  // Legal
  { id: 'sub-tax-lawyers', categoryId: 'cat-legal', name: 'Tax Attorneys', slug: 'tax-lawyers' },
  { id: 'sub-corp-lawyers', categoryId: 'cat-legal', name: 'Corporate Lawyers', slug: 'corp-lawyers' },
  { id: 'sub-civil-lawyers', categoryId: 'cat-legal', name: 'Advocates & Civil Courts', slug: 'civil-lawyers' },
  // Education
  { id: 'sub-coaching', categoryId: 'cat-education', name: 'Coaching Classes', slug: 'coaching-classes' },
  { id: 'sub-music-schools', categoryId: 'cat-education', name: 'Music & Instrumental', slug: 'music-schools' },
  // Financial & Banking
  { id: 'sub-retail-banks', categoryId: 'cat-finance', name: 'Retail & Commercial Banks', slug: 'retail-banking' },
  { id: 'sub-wealth-managers', categoryId: 'cat-finance', name: 'Asset & Wealth Management', slug: 'wealth-management' },
  // Government Offices
  { id: 'sub-passport-reg', categoryId: 'cat-government', name: 'Passport & Civic Registrar', slug: 'passport-registry' },
  { id: 'sub-municipal-corp', categoryId: 'cat-government', name: 'Municipal City Offices', slug: 'municipal-offices' },
  // Hospitals
  { id: 'sub-hospitals-multi', categoryId: 'cat-hospitals', name: 'Multi-Specialty Healthcare', slug: 'multi-hospitals' },
  { id: 'sub-hospitals-children', categoryId: 'cat-hospitals', name: 'Children Specialty Hospitals', slug: 'children-hospitals' },
  // Restaurants
  { id: 'sub-italian-fine', categoryId: 'cat-restaurants', name: 'Fine Dining & Bistros', slug: 'italian-dining' },
  { id: 'sub-cafes-pizzas', categoryId: 'cat-restaurants', name: 'Cafes & Fast Casuals', slug: 'cafes-pizzas' },
  // Parks
  { id: 'sub-parks-botanic', categoryId: 'cat-parks', name: 'Botanic & Eco Parks', slug: 'botanic-parks' },
  { id: 'sub-parks-theme', categoryId: 'cat-parks', name: 'Theme & Amusement Parks', slug: 'theme-parks' },
  // Gaming Zones
  { id: 'sub-gaming-arcade', categoryId: 'cat-gaming', name: 'Esports & Arcade Center', slug: 'gaming-arcade' },
  { id: 'sub-gaming-vr', categoryId: 'cat-gaming', name: 'Immersive VR Zone', slug: 'vr-zones' },
  // Resorts
  { id: 'sub-resorts-beach', categoryId: 'cat-resorts', name: 'Luxury Beachfront Resorts', slug: 'beach-resorts' },
  { id: 'sub-resorts-spa', categoryId: 'cat-resorts', name: 'Spa & Wellness Retreats', slug: 'spa-retreats' },
  // Hotels
  { id: 'sub-hotels-boutique', categoryId: 'cat-hotels', name: 'Boutique & 5-Star Hotels', slug: 'boutique-hotels' },
  { id: 'sub-hotels-business', categoryId: 'cat-hotels', name: 'Executive Business Stays', slug: 'business-hotels' },
  // Food Centers
  { id: 'sub-food-courts', categoryId: 'cat-foodcenters', name: 'Food Court Plazas', slug: 'food-courts' },
  { id: 'sub-streetfood-lane', categoryId: 'cat-foodcenters', name: 'Street Food Centers', slug: 'streetfood' },
  // All Retailers
  { id: 'sub-retail-supermarkets', categoryId: 'cat-retail', name: 'Supermarkets & Hypermarkets', slug: 'supermarkets' },
  { id: 'sub-retail-apparel', categoryId: 'cat-retail', name: 'Fashion & Apparel Outlets', slug: 'apparel-stores' },
  // Pharmacy
  { id: 'sub-pharmacy-24h', categoryId: 'cat-pharmacy', name: '24/7 Prescription Pharmacy', slug: 'pharmacy-24h' },
  { id: 'sub-pharmacy-wellness', categoryId: 'cat-pharmacy', name: 'Wellness & Compounding', slug: 'pharmacy-wellness' }
];

export const INITIAL_LISTINGS: BusinessListing[] = [
  {
    id: 'list-apex-dental',
    ownerId: 'owner-1',
    name: 'Apex Family Dental Clinic',
    categoryId: 'cat-healthcare',
    subCategoryId: 'sub-dentists',
    description: 'Welcome to Apex Family Dental Clinic. We provide advanced dental healthcare solutions, including pediatric dentistry, implant restoration, Invisalign braces, root canal therapy, and smile designing in a modern, hygienic and professional clinic.',
    address: '402 Safdarjung Dev Enclave, Near Deer Park',
    neighborhood: 'Delhi NCR',
    city: 'New Delhi',
    lat: 28.5685,
    lng: 77.2025,
    phone: '+91 98110 44990',
    email: 'contact@apexdental.com',
    website: 'https://apexdental.com',
    hours: '09:00 AM - 07:00 PM',
    images: [
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Invisalign Aligners', 'General Prophylaxis', 'Dental Implants', 'Teeth Whitening'],
    faqs: [
      { question: 'Do you accept emergency walk-ins?', answer: 'Yes, emergency patients are given priority services.' },
      { question: 'Is parking available?', answer: 'We offer free valet parking for our patients at the clinic.' }
    ],
    rating: 4.8,
    reviewCount: 3,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-01-20T09:00:00Z'
  },
  {
    id: 'list-starlight-appliances',
    ownerId: 'owner-2',
    name: 'Starlight Appliance Depot',
    categoryId: 'cat-electronics',
    subCategoryId: 'sub-appliances',
    description: 'Your premium dealer for modern washing machines, side-by-side refrigerators, smart TVs, and energy-efficient kitchen chimneys. Exclusive distributor of major global brands featuring extended store warranties and same-day home setup across Bangalore.',
    address: '702 Silicon Galleria, MG Road',
    neighborhood: 'Bengaluru',
    city: 'Bengaluru',
    lat: 12.9716,
    lng: 77.5946,
    phone: '+91 80 4040 5820',
    email: 'sales@starlightdepot.co.in',
    website: 'https://starlightdepot.co.in',
    hours: '10:00 AM - 09:00 PM',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Home Delivery', 'Extended Warranty Systems', 'Zero-EMI Financing Options', 'Installation Help'],
    faqs: [
      { question: 'Do you offer exchange offers on old televisions?', answer: 'Yes, we provide instant exchange valuation offsets up to ₹25,000.' }
    ],
    rating: 4.5,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-02-14T11:15:00Z'
  },
  {
    id: 'list-vanguard-legal',
    ownerId: 'owner-3',
    name: 'Vanguard Advocacy & Legal Solutions',
    categoryId: 'cat-legal',
    subCategoryId: 'sub-corp-lawyers',
    description: 'Vanguard Legal Solutions provides boutique corporate counsel, contract draft audits, intellectual property assignments, mergers guidance, and general commercial dispute representation for Indian startups.',
    address: 'Suite 910, Grand Horizon Towers, Nariman Point',
    neighborhood: 'Mumbai',
    city: 'Mumbai',
    lat: 18.9256,
    lng: 72.8242,
    phone: '+91 22 7777 9900',
    email: 'info@vanguardlegal.in',
    website: 'https://vanguardlegal.in',
    hours: '08:30 AM - 05:30 PM',
    images: [
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Contract Drafting', 'IP Patent Filing', 'Corporate Mergers Advisory', 'Startup Cap Table Auditing'],
    faqs: [
      { question: 'Do you charge for the initial consultation?', answer: 'No, initial 30-minute introductory phone calls are free of charge.' }
    ],
    rating: 4.9,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-03-01T08:00:00Z'
  },
  {
    id: 'list-metro-dental',
    ownerId: 'owner-4',
    name: 'Metro Dental Clinic & Surgery',
    categoryId: 'cat-healthcare',
    subCategoryId: 'sub-dentists',
    description: 'Metro Dental Clinic is an affordable neighborhood clinic providing standard root canals, scaling, extractions, and dental fillings in Kolkata. Formed by certified dental fellows with over 10 years of domestic clinical operation.',
    address: '56 Salt Lake City, Sector V',
    neighborhood: 'Kolkata',
    city: 'Kolkata',
    lat: 22.5726,
    lng: 88.3639,
    phone: '+91 33 9090 1234',
    email: 'metrodental@care.com',
    website: '',
    hours: '09:30 AM - 06:30 PM',
    images: [
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Routine Dental Cleanings', 'Emergency Extractions', 'Composite Restorations'],
    faqs: [],
    rating: 4.1,
    reviewCount: 2,
    tier: 'free',
    isVerified: false,
    isApproved: true,
    createdAt: '2026-03-15T15:30:00Z'
  },
  {
    id: 'list-quick-fix-mobiles',
    ownerId: 'owner-5',
    name: 'QuickFix Mobile Repair Express',
    categoryId: 'cat-electronics',
    subCategoryId: 'sub-mobile-repair',
    description: 'On-the-spot display screen replacement, charging port repair, water-damage servicing, and genuine battery swaps. We stock raw displays for all major smartphones in Delhi NCR with original quality parts.',
    address: 'Shop 42, Ground Floor, Lajpat Nagar II Market',
    neighborhood: 'Delhi NCR',
    city: 'New Delhi',
    lat: 28.5695,
    lng: 77.2388,
    phone: '+91 98882 91011',
    email: 'speedy@quickfix.in',
    website: 'https://quickfix.in',
    hours: '10:00 AM - 08:00 PM',
    images: [
      'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['1-Hour Screen Replacements', 'Lithium Battery Diagnostic Checks', 'Micro-device Cleanups', 'Water Damage Recovery'],
    faqs: [
      { question: 'Do you offer a warranty on displays?', answer: 'Yes, we provide 90 days replacement warranty on Premium display panels.' }
    ],
    rating: 4.2,
    reviewCount: 1,
    tier: 'free',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-01T10:00:00Z'
  },
  {
    id: 'list-pulsar-cardiologists',
    ownerId: 'owner-6',
    name: 'Pulsar Advanced Cardiology Center',
    categoryId: 'cat-healthcare',
    subCategoryId: 'sub-cardiologists',
    description: 'Led by premium board-certified cardiologists with state-of-the-art non-invasive echocardiograms, ECG testing, hypertension counseling, and preventive vascular care structures in Bangalore.',
    address: '15 Medical Boulevard, Level 3, Koramangala 5th Block',
    neighborhood: 'Bengaluru',
    city: 'Bengaluru',
    lat: 12.9352,
    lng: 77.6244,
    phone: '+91 80 1111 2244',
    email: 'info@pulsarheart.com',
    website: 'https://pulsarheart.com',
    hours: '08:00 AM - 04:00 PM',
    images: [
      'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Echocardiogram Panel', 'Arrhythmia Diagnostics', 'Lipid Management Counseling', 'Stress Test Labs'],
    faqs: [],
    rating: 4.7,
    reviewCount: 1,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-18T09:20:00Z'
  },
  {
    id: 'list-pending-legal',
    ownerId: 'owner-7',
    name: 'Delhi Civil Rights Defenders',
    categoryId: 'cat-legal',
    subCategoryId: 'sub-civil-lawyers',
    description: 'An upcoming group of energetic civil attorneys in Delhi NCR who support citizens in administrative reviews, real-estate disputes, tenant claims, and public speech defense representation.',
    address: '88 Justice Alley, Tis Hazari Courts',
    neighborhood: 'Delhi NCR',
    city: 'New Delhi',
    lat: 28.6622,
    lng: 77.2120,
    phone: '+91 11 5555 8833',
    email: 'info@civildefenders.in',
    website: '',
    hours: '09:00 AM - 05:00 PM',
    images: [],
    services: ['Tenant Representation', 'Nuisance Disputes', 'Administrative Appeals'],
    faqs: [],
    rating: 0.0,
    reviewCount: 0,
    tier: 'free',
    isVerified: false,
    isApproved: false, // Pending Admin Approval
    createdAt: '2026-05-25T14:00:00Z'
  },
  {
    id: 'list-melody-makers',
    ownerId: 'owner-8',
    name: 'Melody Makers Piano & Guitar School',
    categoryId: 'cat-education',
    subCategoryId: 'sub-music-schools',
    description: 'We believe in music for all ages. Standardized courses for acoustic guitar, classical piano, violin, and drums in Hyderabad. Weekly progresive diagnostics and certificates of mastery.',
    address: '104 Melody Court, Road No 36, Jubilee Hills',
    neighborhood: 'Hyderabad',
    city: 'Hyderabad',
    lat: 17.4312,
    lng: 78.4010,
    phone: '+91 40 9000 7711',
    email: 'lessons@melodymakers.org',
    website: 'https://melodymakers.org',
    hours: '12:00 PM - 08:00 PM',
    images: [
      'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Suzuki Method Violin Instruction', 'Intermediate Classical Piano', 'Acoustic Riff Training', 'Kids Group Classes'],
    faqs: [],
    rating: 4.4,
    reviewCount: 1,
    tier: 'free',
    isApproved: true,
    isVerified: false,
    createdAt: '2026-05-02T13:10:00Z'
  },
  {
    id: 'list-metro-bank',
    ownerId: 'owner-9',
    name: 'State Bank of India - Central Branch',
    categoryId: 'cat-finance',
    subCategoryId: 'sub-retail-banks',
    description: 'Serving Indian commercial interests for decades. We offer premier corporate banking, hassle-free business loans, 24/7 ATM facilities, smart savings products, and dedicated corporate account managers.',
    address: '100 Corporate Tower, Bandra Kurla Complex (BKC)',
    neighborhood: 'Mumbai',
    city: 'Mumbai',
    lat: 19.0596,
    lng: 72.8710,
    phone: '+91 22 4444 2300',
    email: 'info@sbi-corporate.co.in',
    website: 'https://sbi.co.in',
    hours: '08:30 AM - 05:00 PM',
    images: [
      'https://images.unsplash.com/photo-1541354829896-1d4185eba3d7?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Commercial Business Loans', 'Multi-currency Accounts', 'Mortgage Advisory', 'Wealth Management Services'],
    faqs: [
      { question: 'Do you provide instant debit card issuance?', answer: 'Yes, visit any retail branch for on-the-spot personalized debit card printing.' }
    ],
    rating: 4.6,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-10T10:00:00Z'
  },
  {
    id: 'list-municipal-center',
    ownerId: 'owner-10',
    name: 'Municipal Corporation of Greater Mumbai (MCGM)',
    categoryId: 'cat-government',
    subCategoryId: 'sub-municipal-corp',
    description: 'The official Municipal Command and Civic Registry Office for Mumbai. We handle citizen documentation, birth certificate issuance, land tax registry submission, and local city administration planning.',
    address: 'CST Fort Square, Opp CST Railway Station',
    neighborhood: 'Mumbai',
    city: 'Mumbai',
    lat: 18.9400,
    lng: 72.8350,
    phone: '+91 22 9000 1100',
    email: 'helpdesk@mcgmgov.org.in',
    website: 'https://portal.mcgm.gov.in',
    hours: '09:00 AM - 04:30 PM',
    images: [
      'https://images.unsplash.com/photo-1541829019-25f2fc600ed1?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Public Notary Public', 'Voter Registry System', 'Land Tax Processing', 'Transit Pass Issuance'],
    faqs: [],
    rating: 4.2,
    reviewCount: 1,
    tier: 'free',
    isVerified: false,
    isApproved: true,
    createdAt: '2026-03-25T11:00:00Z'
  },
  {
    id: 'list-st-jude-hospital',
    ownerId: 'owner-11',
    name: 'Max Super Specialty Hospital',
    categoryId: 'cat-hospitals',
    subCategoryId: 'sub-hospitals-multi',
    description: 'Providing world-class critical care, 24/7 trauma response, state-of-the-art oncology diagnostic divisions, advanced surgeries, and heart specialty care in New Delhi.',
    address: '1 Press Enclave Marg, Saket District Centre',
    neighborhood: 'Delhi NCR',
    city: 'New Delhi',
    lat: 28.5275,
    lng: 77.2115,
    phone: '+91 11 8000 4000',
    email: 'admissions@maxhealthcare.com',
    website: 'https://maxhealthcare.com',
    hours: '24 Hours Open',
    images: [
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Cardiothoracic Surgery', '24/7 Pediatric Emergency Care', 'Advanced MRI/CT Scanning', 'Rehabilitative Physical Therapy'],
    faqs: [
      { question: 'Do you accept private insurance covers?', answer: 'Yes, we are pre-paneled with all major Indian public and private healthcare insurers.' }
    ],
    rating: 4.9,
    reviewCount: 3,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-02-15T08:00:00Z'
  },
  {
    id: 'list-bella-vista',
    ownerId: 'owner-12',
    name: 'Bella Vista Italian Ristorante',
    categoryId: 'cat-restaurants',
    subCategoryId: 'sub-italian-fine',
    description: 'Authentic stone-oven pizzas, slow-simmered marinara, hand-rolled gnocchi, and fine Italian mocktails served on a romantic candlelit garden courtyard by executive chefs in Chennai.',
    address: '404 Bella Vista Lane, Nungambakkam High Road',
    neighborhood: 'Chennai',
    city: 'Chennai',
    lat: 13.0601,
    lng: 80.2409,
    phone: '+91 44 2222 9988',
    email: 'reservations@bellavistachennai.com',
    website: 'https://bellavistachennai.com',
    hours: '12:00 PM - 11:00 PM',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Fine Dining Table Bookings', 'Private Banquet Catering', 'Stone-oven Custom Pizzas', 'Beverage Tasting Flights'],
    faqs: [],
    rating: 4.8,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-01-10T12:00:00Z'
  },
  {
    id: 'list-botanic-woodland',
    ownerId: 'owner-13',
    name: 'Lalbagh Botanical Garden & Conservatory',
    categoryId: 'cat-parks',
    subCategoryId: 'sub-parks-botanic',
    description: 'Escape the civic hustle in Bengaluru into 240 acres of botanical rose walkways, a climate-regulated glass house, scenic lake jogging tracks, and quiet green lawns.',
    address: 'Mavalli, Near Double Road Gate',
    neighborhood: 'Bengaluru',
    city: 'Bengaluru',
    lat: 12.9507,
    lng: 77.5844,
    phone: '+91 80 7771 2345',
    email: 'info@lalbaghbotanical.org',
    website: 'https://lalbaghbotanical.org',
    hours: '06:00 AM - 08:00 PM',
    images: [
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Guided Horticulture Tours', 'Scenic Lakeside Jogging Pass', 'Botanical Photography Permits', 'Outdoor Concert Amphitheater'],
    faqs: [
      { question: 'Is the park wheelchair accessible?', answer: 'Yes, all major pathways and conservatory viewing decks are paved.' }
    ],
    rating: 4.7,
    reviewCount: 2,
    tier: 'free',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-03-10T07:00:00Z'
  },
  {
    id: 'list-nextgen-cyber',
    ownerId: 'owner-14',
    name: 'NextGen Cyber & VR Arcade Arena',
    categoryId: 'cat-gaming',
    subCategoryId: 'sub-gaming-arcade',
    description: 'The ultimate entertainment destination for active gamers in Bangalore. High-end RTX 4090 PC rigs, immersive wireless Meta Quest 3 VR simulators, retro cabinet pinballs, and a custom mocktail bar.',
    address: '77 Silicon Galleria, Outer Ring Road, Whitefield',
    neighborhood: 'Bengaluru',
    city: 'Bengaluru',
    lat: 12.9279,
    lng: 77.6811,
    phone: '+91 98889 99901',
    email: 'play@nextgengaming.io',
    website: 'https://nextgengaming.io',
    hours: '11:00 AM - 02:00 AM',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['High-Performance PC Gaming Rentals', 'Virtual Reality Co-op Escape Rooms', 'Retro Console Lounges', 'Local Tournament Hosting'],
    faqs: [],
    rating: 4.5,
    reviewCount: 1,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-05-10T14:40:00Z'
  },
  {
    id: 'list-emerald-palm',
    ownerId: 'owner-15',
    name: 'The Emerald Palm Resort & Spa',
    categoryId: 'cat-resorts',
    subCategoryId: 'sub-resorts-beach',
    description: 'A luxurious beachside sanctuary in Chennai ECR featuring infinity pools, relaxing spa therapists, gourmet organic Indian and international cuisines, and oceanfront private chalets.',
    address: '1 East Coast Road (ECR), Kovalam Beach',
    neighborhood: 'Chennai',
    city: 'Chennai',
    lat: 12.7831,
    lng: 80.2482,
    phone: '+91 44 9995 5000',
    email: 'stay@emeraldpalmresort.com',
    website: 'https://emeraldpalmresort.com',
    hours: '24 Hours Open',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Overwater Suite Bookings', 'Holistic Balinese Body Treatments', 'Private Beach Dinner Setups', 'Water Sports Jetski Rentals'],
    faqs: [],
    rating: 5.0,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-01T15:00:00Z'
  },
  {
    id: 'list-grand-sapphire',
    ownerId: 'owner-16',
    name: 'Taj Mahal Palace Luxury Stays',
    categoryId: 'cat-hotels',
    subCategoryId: 'sub-hotels-boutique',
    description: 'Premium boutique luxury stays catering to executive travelers in Colaba. Beautiful sea views, traditional high teas, signature butler services, and iconic Indian heritage layouts.',
    address: 'Apollo Bandar, Colaba, Gateway of India Lounge',
    neighborhood: 'Mumbai',
    city: 'Mumbai',
    lat: 18.9218,
    lng: 72.8333,
    phone: '+91 22 5002 0200',
    email: 'reservations@tajmahalpalace.co.in',
    website: 'https://tajhotels.com',
    hours: '24 Hours Open',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Sea Facing VIP Suites', 'Historic Ballroom Event Space', 'Airport Luxury Chauffeured Shuttles'],
    faqs: [
      { question: 'Do you permit late check-out?', answer: 'Yes, late checkout till 2 PM can be requested for our Prime and loyalty partners free of surcharge.' }
    ],
    rating: 4.8,
    reviewCount: 1,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-15T12:00:00Z'
  },
  {
    id: 'list-spicy-street-food',
    ownerId: 'owner-17',
    name: 'Spicy Street Food Center & Plaza',
    categoryId: 'cat-foodcenters',
    subCategoryId: 'sub-streetfood-lane',
    description: 'Gathering local food masters under one roof in Kolkata. Delicious phuchka, kathi rolls, chowmein, cutlets, sandesh, and hot filter coffee.',
    address: 'Plaza Lane and Gariahat Crossing',
    neighborhood: 'Kolkata',
    city: 'Kolkata',
    lat: 22.5186,
    lng: 88.3683,
    phone: '+91 33 3334 4455',
    email: 'tasty@foodcenterplaza.com',
    website: '',
    hours: '11:00 AM - 10:00 PM',
    images: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Counter Food Pickup Services', 'Group Plaza Indoor Benches', 'Multi-cuisine Catering'],
    faqs: [],
    rating: 4.4,
    reviewCount: 2,
    tier: 'free',
    isVerified: false,
    isApproved: true,
    createdAt: '2026-05-12T11:00:00Z'
  },
  {
    id: 'list-megamart-hyper',
    ownerId: 'owner-18',
    name: 'MegaMart Grand Hypermarket',
    categoryId: 'cat-retail',
    subCategoryId: 'sub-retail-supermarkets',
    description: 'Your one-stop department supermarket in Bengaluru. Groceries, fresh organic fruits, premium kitchen utilities, domestic tools, and consumer fashion sections.',
    address: '900 Outer Ring Road Plaza, Whitefield',
    neighborhood: 'Bengaluru',
    city: 'Bengaluru',
    lat: 12.9698,
    lng: 77.7499,
    phone: '+91 80 6667 7880',
    email: 'support@megamarthypers.co.in',
    website: 'https://megamarthypers.co.in',
    hours: '08:00 AM - 10:00 PM',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['Curb-side Express Parking Pickup', 'Bulk Wholesale Membership Discounts', 'Free Home Grocery Delivery Program'],
    faqs: [],
    rating: 4.3,
    reviewCount: 1,
    tier: 'free',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-05-01T08:00:00Z'
  },
  {
    id: 'list-evergreen-pharmacy',
    ownerId: 'owner-19',
    name: 'Apollo Pharmacy & Compounding Center',
    categoryId: 'cat-pharmacy',
    subCategoryId: 'sub-pharmacy-24h',
    description: 'Providing round-the-clock professional prescription dispensing, health supplements, cold-chain storage vaccination, and clinical testing support in Lajpat Nagar.',
    address: '302 Medicine Row, Lajpat Nagar IV',
    neighborhood: 'Delhi NCR',
    city: 'New Delhi',
    lat: 28.5700,
    lng: 77.2400,
    phone: '+91 11 1119 9999',
    email: 'contact@apollopharmacy.co.in',
    website: 'https://apollopharmacy.co.in',
    hours: '24 Hours Open',
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80'
    ],
    services: ['24/7 Prescription Dispensing', 'Custom Clinical Drug Compounding', 'Flu & Shingles Vaccinations', 'Blood Pressure Verification Checks'],
    faqs: [
      { question: 'Do you dispense restricted/specialty medicines?', answer: 'Yes, with a valid prescription from a registered Indian practitioner.' }
    ],
    rating: 4.7,
    reviewCount: 2,
    tier: 'prime',
    isVerified: true,
    isApproved: true,
    createdAt: '2026-04-20T11:00:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  // Apex Dental
  {
    id: 'rev-1',
    listingId: 'list-apex-dental',
    userName: 'Aravind Sharma',
    userEmail: 'aravind@example.com',
    rating: 5,
    comment: 'The dental team was brilliant. Incredibly hygienic, explained the Invisalign options thoroughly, and overall minimal treatment pain during the initial fitting. Fully recommended!',
    isApproved: true,
    createdAt: '2026-02-10T14:22:00Z'
  },
  {
    id: 'rev-2',
    listingId: 'list-apex-dental',
    userName: 'Asha Patel',
    userEmail: 'asha@example.com',
    rating: 4,
    comment: 'Excellent dental facility but very crowded on Saturdays. Be sure to book appointments well in advance.',
    isApproved: true,
    createdAt: '2026-03-01T10:05:00Z'
  },
  {
    id: 'rev-3',
    listingId: 'list-apex-dental',
    userName: 'Rajesh G.',
    userEmail: 'rajeshg@example.com',
    rating: 5,
    comment: 'Doctor is incredibly kind with pediatric patients. My 6 year old actually enjoyed their cavity cleanup!',
    isApproved: true,
    createdAt: '2026-04-12T16:40:00Z'
  },
  // Starlight Appliances
  {
    id: 'rev-4',
    listingId: 'list-starlight-appliances',
    userName: 'Karthik Rao',
    userEmail: 'karthik@example.com',
    rating: 5,
    comment: 'Very professional. Got a premium smart OLED TV set and washing machine. Price was competitive, and they helped set it up on the wall within 3 hours of purchase!',
    isApproved: true,
    createdAt: '2026-02-28T18:12:00Z'
  },
  {
    id: 'rev-5',
    listingId: 'list-starlight-appliances',
    userName: 'Sarah Nair',
    userEmail: 'sarah.n@example.com',
    rating: 4,
    comment: 'Great stock and helpful support specialists, although I wanted a specific smart refrigerator which was backordered for one week.',
    isApproved: true,
    createdAt: '2026-04-05T11:00:00Z'
  },
  // Vanguard Legal
  {
    id: 'rev-6',
    listingId: 'list-vanguard-legal',
    userName: 'Elena Rostova',
    userEmail: 'ceo@vanguardtech.in',
    rating: 5,
    comment: 'We used Vanguard for drafting our Seed series convertible notes and founder equity vesting deeds. Immaculate level of formatting and corporate safety guidelines.',
    isApproved: true,
    createdAt: '2026-03-20T10:00:00Z'
  },
  {
    id: 'rev-7',
    listingId: 'list-vanguard-legal',
    userName: 'Tobias F.',
    userEmail: 'tobias@example.com',
    rating: 5,
    comment: 'Solid legal strategy, they saved us thousands in potential IP licensing overlaps. Fully support their litigation team.',
    isApproved: true,
    createdAt: '2026-05-10T15:30:00Z'
  },
  // Metro Dental
  {
    id: 'rev-8',
    listingId: 'list-metro-dental',
    userName: 'Debashree Sen',
    userEmail: 'debashree@doctor.org',
    rating: 4,
    comment: 'Reliable filling done quickly and at a lower rate than hospital dentists. Basic ambiance but solid medical skills.',
    isApproved: true,
    createdAt: '2026-04-10T14:00:00Z'
  },
  {
    id: 'rev-9',
    listingId: 'list-metro-dental',
    userName: 'Gary Henderson',
    userEmail: 'gary@example.com',
    rating: 3,
    comment: 'Standard clinical work. A bit of a wait in the corridor though because of single-room dentist capacity.',
    isApproved: true,
    createdAt: '2026-05-01T09:15:00Z'
  },
  // QuickFix Mobile
  {
    id: 'rev-10',
    listingId: 'list-quick-fix-mobiles',
    userName: 'Zane Sterling',
    userEmail: 'zane@sterling.com',
    rating: 4,
    comment: 'Fast screen swap but took 20 mins longer than promised. Screen utility is crisp.',
    isApproved: true,
    createdAt: '2026-04-20T16:10:00Z'
  },
  // Pulsar Cardiology
  {
    id: 'rev-11',
    listingId: 'list-pulsar-cardiologists',
    userName: 'Henry Miller',
    userEmail: 'henry.m@age.com',
    rating: 5,
    comment: 'Very thorough cardiology diagnostic. The stress ECG scan was run with complete attention to client comfort. Staff are outstanding.',
    isApproved: true,
    createdAt: '2026-05-01T09:40:00Z'
  },
  // Melody makers
  {
    id: 'rev-12',
    listingId: 'list-melody-makers',
    userName: 'Katarina P.',
    userEmail: 'katarina@example.com',
    rating: 4,
    comment: 'My daughter is learning piano here. Very patient instructors and clean digital keyboards.',
    isApproved: true,
    createdAt: '2026-05-18T17:15:00Z'
  },
  // A pending review for moderation simulation
  {
    id: 'rev-pending-1',
    listingId: 'list-starlight-appliances',
    userName: 'Spammy Bot',
    userEmail: 'spambot@clicks.online',
    rating: 1,
    comment: 'BUY CRYPTO NOW AT CHEAPEST RATES CLICK HERE!',
    isApproved: false, // Needs Admin approval
    createdAt: '2026-05-26T23:59:00Z'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    listingId: 'list-apex-dental',
    businessName: 'Apex Family Dental Clinic',
    userName: 'Gregory Peck',
    userPhone: '+91 93211 45601',
    userEmail: 'gregory@peck.net',
    message: 'Hello, what is the ballpark pricing for complete Invisalign aligners treatment for adults?',
    createdAt: '2026-05-25T11:00:00Z'
  },
  {
    id: 'inq-2',
    listingId: 'list-vanguard-legal',
    businessName: 'Vanguard Advocacy & Legal Solutions',
    userName: 'TechStart India (David)',
    userPhone: '+91 95051 21251',
    userEmail: 'david@techstart.co.in',
    message: 'Looking to write standard Terms of Service and Privacy Policy for our SaaS startup in India. Are your drafts compliant with national privacy rules?',
    createdAt: '2026-05-26T14:45:00Z'
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-prime-monthly',
    name: 'Prime Partner Monthly',
    price: 2999, // INR
    cycle: 'monthly',
    features: [
      'Top-of-category ranking prioritization',
      'Highlighted "Prime Member" gold badge',
      'Instant leads alert notification via platform & SMS',
      'Ability to upload up to 5 beautiful gallery photos',
      'Verified listing badge checks upon business registration'
    ]
  },
  {
    id: 'plan-prime-yearly',
    name: 'Prime Partner Annual (Best Value)',
    price: 24999, // INR
    cycle: 'yearly',
    features: [
      'All Monthly features included',
      'Extra 40% discount off monthly price basis',
      'Prime Partner Directory banner spotlight rotation',
      'Premium SEO backlink listing verification check mark',
      'Dedicated listing manager consultation support'
    ]
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    businessId: 'list-apex-dental',
    businessName: 'Apex Family Dental Clinic',
    planId: 'plan-prime-yearly',
    planName: 'Prime Partner Annual',
    amount: 24999,
    createdAt: '2026-01-20T10:00:00Z',
    status: 'completed'
  },
  {
    id: 'tx-2',
    businessId: 'list-starlight-appliances',
    businessName: 'Starlight Appliance Depot',
    planId: 'plan-prime-monthly',
    planName: 'Prime Partner Monthly',
    amount: 2999,
    createdAt: '2026-04-14T11:30:00Z',
    status: 'completed'
  },
  {
    id: 'tx-3',
    businessId: 'list-vanguard-legal',
    businessName: 'Vanguard Advocacy & Legal Solutions',
    planId: 'plan-prime-yearly',
    planName: 'Prime Partner Annual',
    amount: 24999,
    createdAt: '2026-03-01T08:15:00Z',
    status: 'completed'
  },
  {
    id: 'tx-4',
    businessId: 'list-pulsar-cardiologists',
    businessName: 'Pulsar Advanced Cardiology Center',
    planId: 'plan-prime-monthly',
    planName: 'Prime Partner Monthly',
    amount: 2999,
    createdAt: '2026-04-18T09:30:00Z',
    status: 'completed'
  }
];

// Helper formula to calculate Distance in km between two GPS coordinates
export function getHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth major radius in KM
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return Number(d.toFixed(2));
}

// Global persistence helper
export function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.warn('LocalStorage load failed', e);
    return defaultValue;
  }
}

export function saveToLocalStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('LocalStorage save failed', e);
  }
}
