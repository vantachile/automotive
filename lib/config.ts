// Site Configuration - vantachile Luxury Auto Dealership
export const siteConfig = {
  name: 'vantachile',
  tagline: 'Cars in Thessaloniki',
  description: 'vantachile',
  email: 'vantachile@proton.me',
  address: {
    street: '',
    city: 'Thessaloniki',
    state: 'Greece',
    zip: '',
    full: 'Thessaloniki, Greece',
  },
  locations: [
    { name: 'Thessaloniki Showroom', street: '', city: 'Thessaloniki', state: 'Greece', zip: '', email: 'vantachile@proton.me' },
  ],
  hours: {
    sales: {
      weekdays: '9:00 AM - 8:00 PM',
      saturday: '10:00 AM - 6:00 PM',
      sunday: 'By Appointment',
    },
    service: {
      weekdays: '7:30 AM - 6:00 PM',
      saturday: '8:00 AM - 4:00 PM',
      sunday: 'Closed',
    },
  },
  telegram: 'https://t.me/vantachile',
};

// Navigation Links
export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Inventory', href: '/inventory' },
  { name: 'Services', href: '/services' },
  { name: 'Financing', href: '/financing' },
  { name: 'Trade-In', href: '/trade-in' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

// Vehicle Inventory
export interface Vehicle {
  id: string;
  slug: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  originalPrice?: number;
  msrp?: number;
  mileage: number;
  condition: 'New' | 'Certified Pre-Owned' | 'Pre-Owned';
  bodyType: string;
  exteriorColor: string;
  interiorColor: string;
  transmission: 'Automatic' | 'Manual' | 'DCT' | 'PDK';
  drivetrain: 'FWD' | 'RWD' | 'AWD' | '4WD';
  fuelType: 'Gasoline' | 'Diesel' | 'Hybrid' | 'Electric';
  engine: string;
  horsepower: number;
  torque: number;
  mpgCity: number;
  mpgHighway: number;
  vin: string;
  stockNumber: string;
  features: string[];
  images: string[];
  description: string;
  featured: boolean;
  newArrival?: boolean;
  specialOffer?: boolean;
}

export const vehicles: Vehicle[] = [
  {
    id: '1',
    slug: '2024-porsche-911-turbo-s',
    year: 2024,
    make: 'Porsche',
    model: '911',
    trim: 'Turbo S Cabriolet',
    price: 249900,
    msrp: 269500,
    mileage: 127,
    condition: 'New',
    bodyType: 'Convertible',
    exteriorColor: 'GT Silver Metallic',
    interiorColor: 'Black/Bordeaux Red Leather',
    transmission: 'PDK',
    drivetrain: 'AWD',
    fuelType: 'Gasoline',
    engine: '3.8L Twin-Turbo Flat-6',
    horsepower: 640,
    torque: 590,
    mpgCity: 15,
    mpgHighway: 19,
    vin: 'WP0CD2A95RS123456',
    stockNumber: 'VC2401',
    features: [
      'Sport Chrono Package',
      'PCCB Ceramic Composite Brakes',
      'Burmester High-End Sound',
      'Front Axle Lift System',
      'LED Matrix Headlights',
      'Adaptive Sport Seats Plus',
      'Rear Axle Steering',
      'Night Vision Assist',
    ],
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200',
    ],
    description: 'The pinnacle of 911 performance. This Turbo S Cabriolet combines breathtaking acceleration with open-air driving pleasure. Factory-optioned with the most desirable specifications.',
    featured: true,
    newArrival: true,
  },
  {
    id: '2',
    slug: '2024-mercedes-amg-gt63',
    year: 2024,
    make: 'Mercedes-AMG',
    model: 'GT 63',
    trim: 'S E Performance',
    price: 189900,
    mileage: 342,
    condition: 'New',
    bodyType: 'Coupe',
    exteriorColor: 'Obsidian Black Metallic',
    interiorColor: 'Nappa Leather Red/Black',
    transmission: 'Automatic',
    drivetrain: 'AWD',
    fuelType: 'Hybrid',
    engine: '4.0L V8 Biturbo + Electric Motor',
    horsepower: 831,
    torque: 1033,
    mpgCity: 14,
    mpgHighway: 20,
    vin: 'W1KJF8KB3PA123456',
    stockNumber: 'VC2402',
    features: [
      'AMG Performance Exhaust',
      'AMG Ride Control+',
      'AMG Carbon Fiber Package',
      'Burmester 3D Surround Sound',
      'AMG Track Pace',
      'Head-Up Display',
      'Active Lane Keeping Assist',
      'Energizing Comfort Package',
    ],
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200',
    ],
    description: 'The most powerful AMG ever produced. This hybrid hypercar combines Formula 1 technology with everyday usability. Uncompromising performance meets sustainable luxury.',
    featured: true,
  },
  {
    id: '3',
    slug: '2024-bentley-continental-gt',
    year: 2024,
    make: 'Bentley',
    model: 'Continental GT',
    trim: 'Speed',
    price: 298500,
    mileage: 89,
    condition: 'New',
    bodyType: 'Coupe',
    exteriorColor: 'Glacier White',
    interiorColor: 'Beluga/Hotspur Hide',
    transmission: 'DCT',
    drivetrain: 'AWD',
    fuelType: 'Gasoline',
    engine: '6.0L W12 Twin-Turbo',
    horsepower: 650,
    torque: 664,
    mpgCity: 12,
    mpgHighway: 19,
    vin: 'SCBCU0ZG5RC123456',
    stockNumber: 'VC2403',
    features: [
      'Mulliner Driving Specification',
      'Naim for Bentley Audio',
      'Rotating Display',
      'Diamond-Quilted Seats',
      'Carbon Ceramic Brakes',
      'Bentley Dynamic Ride',
      'Night Vision',
      'City Specification',
    ],
    images: [
      'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200',
    ],
    description: 'Handcrafted British luxury meets extraordinary performance. The Continental GT Speed represents the ultimate expression of the grand touring philosophy.',
    featured: true,
    specialOffer: true,
  },
  {
    id: '4',
    slug: '2024-lamborghini-huracan-sto',
    year: 2024,
    make: 'Lamborghini',
    model: 'Huracan',
    trim: 'STO',
    price: 367500,
    mileage: 203,
    condition: 'New',
    bodyType: 'Coupe',
    exteriorColor: 'Arancio Borealis',
    interiorColor: 'Nero Ade Alcantara',
    transmission: 'DCT',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '5.2L V10 Naturally Aspirated',
    horsepower: 640,
    torque: 417,
    mpgCity: 13,
    mpgHighway: 18,
    vin: 'ZHWUF4ZF5PLA12345',
    stockNumber: 'VC2404',
    features: [
      'LDVI 2.0 System',
      'Rear-Wheel Steering',
      'CCM-R Brakes',
      'Sensonum Sound System',
      'Forged Carbon Exterior',
      'Telemetry System',
      'Cofango Front Section',
      'Active Aero Package',
    ],
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200',
      'https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?w=1200',
    ],
    description: 'Born from the track, refined for the road. The Huracan STO brings Super Trofeo racing technology to a street-legal supercar. Pure, unfiltered driving emotion.',
    featured: true,
    newArrival: true,
  },
  {
    id: '5',
    slug: '2023-rolls-royce-ghost',
    year: 2023,
    make: 'Rolls-Royce',
    model: 'Ghost',
    trim: 'Black Badge',
    price: 425000,
    originalPrice: 475000,
    mileage: 3200,
    condition: 'Certified Pre-Owned',
    bodyType: 'Sedan',
    exteriorColor: 'Black Diamond',
    interiorColor: 'Bespoke Heraldic Blue',
    transmission: 'Automatic',
    drivetrain: 'AWD',
    fuelType: 'Gasoline',
    engine: '6.75L V12 Twin-Turbo',
    horsepower: 591,
    torque: 664,
    mpgCity: 12,
    mpgHighway: 19,
    vin: 'SCA666D05PUX12345',
    stockNumber: 'CPO2301',
    features: [
      'Illuminated Fascia',
      'Starlight Headliner',
      'Bespoke Audio System',
      'Planar Suspension',
      'Micro-Environment Purification',
      'Rear Theatre Configuration',
      'Spirit of Ecstasy',
      'Bespoke Interior',
    ],
    images: [
      'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200',
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=1200',
    ],
    description: 'The darkest, most powerful Ghost ever created. Black Badge represents the alter-ego of Rolls-Royce, appealing to those who reject conformity.',
    featured: true,
  },
  {
    id: '6',
    slug: '2024-ferrari-roma',
    year: 2024,
    make: 'Ferrari',
    model: 'Roma',
    trim: 'Spider',
    price: 289000,
    mileage: 156,
    condition: 'New',
    bodyType: 'Convertible',
    exteriorColor: 'Rosso Corsa',
    interiorColor: 'Cuoio Leather',
    transmission: 'DCT',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '3.9L Twin-Turbo V8',
    horsepower: 612,
    torque: 561,
    mpgCity: 16,
    mpgHighway: 22,
    vin: 'ZFF83CLA0R0123456',
    stockNumber: 'VC2405',
    features: [
      'Fiorano Handling Package',
      'Carbon Fiber Racing Seats',
      'JBL Professional Sound',
      'Apple CarPlay',
      'Front & Rear Parking Cameras',
      'Ferrari Telemetry',
      'Retractable Hardtop',
      'Scuderia Ferrari Shields',
    ],
    images: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200',
    ],
    description: 'La Nuova Dolce Vita. The Roma Spider combines elegant Italian design with exhilarating open-top driving. A modern GT with timeless appeal.',
    featured: false,
    newArrival: true,
  },
  {
    id: '7',
    slug: '2024-aston-martin-db12',
    year: 2024,
    make: 'Aston Martin',
    model: 'DB12',
    trim: 'Volante',
    price: 265000,
    mileage: 287,
    condition: 'New',
    bodyType: 'Convertible',
    exteriorColor: 'Titanium Grey',
    interiorColor: 'Obsidian Black Semi-Aniline',
    transmission: 'Automatic',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '4.0L Twin-Turbo V8',
    horsepower: 671,
    torque: 590,
    mpgCity: 15,
    mpgHighway: 24,
    vin: 'SCFRMFEW5RGL12345',
    stockNumber: 'VC2406',
    features: [
      'Sports Plus Seats',
      'Bowers & Wilkins Audio',
      '360 Parking Cameras',
      'Carbon Ceramic Brakes',
      'Soft Close Doors',
      'Heated & Ventilated Seats',
      'Head-Up Display',
      'Premium Audio Package',
    ],
    images: [
      'https://images.unsplash.com/photo-1596486456498-77c3a2c24e88?w=1200',
      'https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=1200',
    ],
    description: 'The world’s first super tourer. The DB12 Volante represents the next generation of Aston Martin GT cars with unprecedented performance and refinement.',
    featured: false,
  },
  {
    id: '8',
    slug: '2024-mclaren-750s',
    year: 2024,
    make: 'McLaren',
    model: '750S',
    trim: 'Spider',
    price: 339500,
    mileage: 412,
    condition: 'New',
    bodyType: 'Convertible',
    exteriorColor: 'Papaya Spark',
    interiorColor: 'Carbon Black Alcantara',
    transmission: 'DCT',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '4.0L Twin-Turbo V8',
    horsepower: 740,
    torque: 590,
    mpgCity: 15,
    mpgHighway: 22,
    vin: 'SBM12ACA0PW123456',
    stockNumber: 'VC2407',
    features: [
      'McLaren Track Telemetry',
      'Proactive Chassis Control II',
      'Variable Drift Control',
      'Carbon Fiber Exterior',
      'Retractable Hardtop',
      'Super-Lightweight Forged Wheels',
      'Performance Exhaust',
      'McLaren Special Operations Paint',
    ],
    images: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
    ],
    description: 'The lightest, most powerful series-production McLaren. The 750S Spider delivers supercar performance with the thrill of open-air driving.',
    featured: false,
  },
];

// Services
export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
  image: string;
  features: string[];
  popular: boolean;
}

export const services: Service[] = [
  {
    id: '1',
    slug: 'luxury-sales',
    name: 'Luxury Vehicle Sales',
    shortDescription: 'Curated collection of the world’s finest automobiles with white-glove service.',
    description: 'Experience the art of luxury car buying with our expert consultants. From initial consultation to delivery, we ensure every moment is exceptional.',
    price: 'By Appointment',
    duration: 'Personalized',
    icon: 'Car',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800',
    features: [
      'Private showroom viewing',
      'Expert vehicle consultation',
      'Competitive financing options',
      'Trade-in appraisals',
      'Home delivery available',
      'International shipping',
    ],
    popular: true,
  },
  {
    id: '2',
    slug: 'service-center',
    name: 'Authorized Service Center',
    shortDescription: 'Factory-trained technicians for all luxury brands with genuine OEM parts.',
    description: 'Our state-of-the-art service facility features factory-certified technicians and the latest diagnostic equipment to maintain your investment.',
    price: 'From $195/hr',
    duration: 'Varies',
    icon: 'Wrench',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800',
    features: [
      'Factory-trained technicians',
      'Genuine OEM parts',
      'Complimentary loaner vehicles',
      'Pickup & delivery service',
      'Digital inspection reports',
      'Extended warranty service',
    ],
    popular: true,
  },
  {
    id: '3',
    slug: 'performance-parts',
    name: 'Performance Parts & Accessories',
    shortDescription: 'Exclusive performance upgrades and bespoke accessories for discerning owners.',
    description: 'Enhance your vehicle with carefully selected performance parts and accessories from the world’s leading manufacturers.',
    price: 'Varies',
    duration: 'Custom',
    icon: 'Gauge',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
    features: [
      'Performance exhaust systems',
      'Aerodynamic packages',
      'Wheel & tire packages',
      'Interior upgrades',
      'ECU tuning',
      'Professional installation',
    ],
    popular: false,
  },
  {
    id: '4',
    slug: 'financing',
    name: 'Luxury Financing Solutions',
    shortDescription: 'Tailored financial solutions designed for high-net-worth individuals.',
    description: 'Our finance team specializes in creating bespoke financing packages that align with your wealth management strategies.',
    price: 'Consultation',
    duration: '24-48 hours',
    icon: 'CreditCard',
    image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=800',
    features: [
      'Competitive rates',
      'Flexible terms',
      'Lease options',
      'Balloon financing',
      'Asset-based lending',
      'International financing',
    ],
    popular: true,
  },
  {
    id: '5',
    slug: 'detailing',
    name: 'Concierge Detailing',
    shortDescription: 'Museum-quality detailing and paint protection services.',
    description: 'Our master detailers provide meticulous care using the finest products to maintain your vehicles showroom condition.',
    price: 'From $495',
    duration: '4-8 hours',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800',
    features: [
      'Paint correction',
      'Ceramic coating',
      'Paint protection film',
      'Interior reconditioning',
      'Engine detailing',
      'Maintenance packages',
    ],
    popular: true,
  },
  {
    id: '6',
    slug: 'storage',
    name: 'Climate-Controlled Storage',
    shortDescription: 'Secure, climate-controlled storage for collector vehicles.',
    description: 'Protect your investment in our secure, climate-controlled facility designed specifically for high-value automobiles.',
    price: 'From $595/mo',
    duration: 'Monthly',
    icon: 'Warehouse',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800',
    features: [
      '24/7 security monitoring',
      'Climate control',
      'Battery maintenance',
      'Periodic starting',
      'Dust covers',
      'Insurance available',
    ],
    popular: false,
  },
];

// Team Members
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  email: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alexander Sterling',
    role: 'Managing Director',
    bio: 'With over 25 years in the luxury automotive industry, Alexander brings unparalleled expertise and a passion for connecting clients with their perfect vehicle.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    email: 'vantachile@proton.me',
  },
  {
    id: '2',
    name: 'Victoria Chen',
    role: 'Sales Director',
    bio: 'Victoria specializes in curating bespoke automotive experiences, ensuring every client receives personalized attention and white-glove service.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
    email: 'vantachile@proton.me',
  },
  {
    id: '3',
    name: 'Marcus Wellington',
    role: 'Service Director',
    bio: 'Marcus leads our team of factory-certified technicians, maintaining the highest standards of care for every vehicle that enters our service center.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    email: 'vantachile@proton.me',
  },
  {
    id: '4',
    name: 'Sophia Reynolds',
    role: 'Finance Director',
    bio: 'Sophia creates tailored financial solutions, working with premium lenders to structure deals that align with each clients unique requirements.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    email: 'vantachile@proton.me',
  },
];

// Testimonials
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  vehiclePurchased?: string;
  serviceReceived?: string;
  date: string;
  image?: string;
  title?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jonathan Maxwell',
    title: 'CEO, Maxwell Industries',
    location: 'Thessaloniki, Greece',
    rating: 5,
    text: 'The team at vantachile understood exactly what I was looking for. They sourced a rare 911 GT3 RS and handled every detail flawlessly. This is how luxury car buying should be.',
    vehiclePurchased: '2024 Porsche 911 GT3 RS',
    date: 'January 2024',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  },
  {
    id: '2',
    name: 'Elizabeth Hartley',
    title: 'Art Collector',
    location: 'Thessaloniki, Greece',
    rating: 5,
    text: 'From my first visit to taking delivery of my Bentley, the experience was nothing short of extraordinary. The attention to detail rivals the craftsmanship of the car itself.',
    vehiclePurchased: '2024 Bentley Continental GT',
    date: 'February 2024',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
  },
  {
    id: '3',
    name: 'Robert Chen',
    title: 'Venture Capitalist',
    location: 'Thessaloniki, Greece',
    rating: 5,
    text: 'Their service center treats my collection with the same care I would. The transparent communication and genuine expertise make them my exclusive automotive partner.',
    serviceReceived: 'Annual Service - Ferrari Collection',
    date: 'March 2024',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    id: '4',
    name: 'Amanda Sterling',
    title: 'Fashion Designer',
    location: 'Thessaloniki, Greece',
    rating: 5,
    text: 'vantachile helped me configure my perfect Lamborghini. Their knowledge of options and ability to visualize combinations made the process creative and enjoyable.',
    vehiclePurchased: '2024 Lamborghini Huracan STO',
    date: 'December 2023',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  },
];

// Company Stats
export const companyStats = [
  { label: 'Years of Excellence', value: '25+' },
  { label: 'Vehicles Delivered', value: '15,000+' },
  { label: 'Client Satisfaction', value: '99%' },
  { label: 'Brands Represented', value: '20+' },
];

// Why Choose Us Features
export const whyChooseUs = [
  {
    title: 'Certified Dealer',
    description: 'Authorized dealer for the world’s most prestigious automotive brands with factory-backed warranties.',
    icon: 'Award',
  },
  {
    title: 'Comprehensive Warranty',
    description: 'Extended warranty programs and certified pre-owned coverage for complete peace of mind.',
    icon: 'Shield',
  },
  {
    title: 'Premium Trade-In',
    description: 'Competitive trade-in valuations with instant offers on your current luxury vehicle.',
    icon: 'ArrowLeftRight',
  },
  {
    title: 'Elite Financing',
    description: 'Bespoke financing solutions with premium rates for qualified clients.',
    icon: 'CreditCard',
  },
  {
    title: 'Concierge Service',
    description: 'White-glove service from consultation through delivery and beyond.',
    icon: 'UserCheck',
  },
  {
    title: 'Global Reach',
    description: 'International shipping and acquisition services for rare and exotic vehicles.',
    icon: 'Globe',
  },
];

// Financing Info
export const financingInfo = {
  title: 'Elite Financing Solutions',
  subtitle: 'Tailored for Discerning Clients',
  description: 'Our finance team specializes in creating bespoke financing packages designed for high-net-worth individuals and collectors. We work with premium lenders who understand luxury vehicle ownership.',
  benefits: [
    'Competitive rates from 3.99% APR',
    'Flexible terms from 24-84 months',
    'Lease and balloon options',
    'Asset-based lending available',
    'Multi-vehicle packages',
    'International financing',
  ],
  creditTiers: [
    { tier: 'Premier', score: '800+', rate: 'From 3.99% APR' },
    { tier: 'Elite', score: '750-799', rate: 'From 4.99% APR' },
    { tier: 'Select', score: '700-749', rate: 'From 5.99% APR' },
    { tier: 'Custom', score: 'Various', rate: 'Tailored Solutions' },
  ],
};

// Filter options for inventory
export const filterOptions = {
  makes: ['All Makes', 'Aston Martin', 'Bentley', 'Ferrari', 'Lamborghini', 'McLaren', 'Mercedes-AMG', 'Porsche', 'Rolls-Royce'],
  bodyTypes: ['All Types', 'Coupe', 'Convertible', 'Sedan', 'SUV', 'Supercar'],
  conditions: ['All Conditions', 'New', 'Certified Pre-Owned', 'Pre-Owned'],
  priceRanges: [
    { label: 'All Prices', min: 0, max: Infinity },
    { label: 'Under $150,000', min: 0, max: 150000 },
    { label: '$150,000 - $250,000', min: 150000, max: 250000 },
    { label: '$250,000 - $400,000', min: 250000, max: 400000 },
    { label: '$400,000 - $600,000', min: 400000, max: 600000 },
    { label: 'Over $600,000', min: 600000, max: Infinity },
  ],
  years: ['All Years', '2024', '2023', '2022', '2021'],
  mileageRanges: [
    { label: 'All Mileage', min: 0, max: Infinity },
    { label: 'Under 1,000 miles', min: 0, max: 1000 },
    { label: '1,000 - 5,000 miles', min: 1000, max: 5000 },
    { label: '5,000 - 15,000 miles', min: 5000, max: 15000 },
    { label: 'Over 15,000 miles', min: 15000, max: Infinity },
  ],
  sortOptions: [
    { label: 'Featured', value: 'featured' },
    { label: 'Newest Arrivals', value: 'new-arrival' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Year: Newest First', value: 'year-desc' },
    { label: 'Mileage: Low to High', value: 'mileage-asc' },
    { label: 'Horsepower: High to Low', value: 'hp-desc' },
  ],
};

// Trade-In Info
export const tradeInInfo = {
  title: 'What\'s Your Vehicle Worth?',
  subtitle: 'Instant Trade-In Valuation',
  description: 'Get a competitive offer for your current vehicle in minutes. Our appraisal experts consider market conditions, vehicle condition, and current demand to provide you with a fair, transparent valuation.',
  benefits: [
    'Instant preliminary offers',
    'No obligation appraisal',
    'Pickup service available',
    'Apply value to any purchase',
    'Competitive market rates',
    'Same-day payment available',
  ],
};

export interface Special {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  originalPrice?: string;
  salePrice?: string;
  discount: string;
  image: string;
  type: 'vehicle' | 'service' | 'financing';
  validUntil: string;
  featured?: boolean;
}

export const specials: Special[] = [
  {
    id: '1',
    title: 'Winter Service Special',
    subtitle: 'Complete Winter Package',
    description: 'Get your vehicle ready for winter with our comprehensive service package.',
    originalPrice: '$299',
    salePrice: '$199',
    discount: 'Save $100',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800',
    type: 'service',
    validUntil: 'March 31, 2025',
    featured: true,
  },
  {
    id: '2',
    title: 'Trade-In Bonus',
    subtitle: 'Extra Value for Your Trade',
    description: 'Get an additional $1,000 over market value when you trade in your vehicle.',
    discount: '$1,000 Bonus',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    type: 'vehicle',
    validUntil: 'February 28, 2025',
    featured: false,
  },
  {
    id: '3',
    title: 'First-Time Buyer Program',
    subtitle: 'Special Financing Available',
    description: 'Building credit? We have special programs designed just for you.',
    discount: 'Low APR',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    type: 'financing',
    validUntil: 'Ongoing',
    featured: false,
  },
  {
    id: '4',
    title: 'Certified Pre-Owned Sale',
    subtitle: 'Premium Vehicles at Premium Savings',
    description: 'Shop our selection of certified pre-owned luxury vehicles with extended warranty coverage.',
    originalPrice: 'From $45,000',
    salePrice: 'From $39,900',
    discount: 'Up to $5,000 Off',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    type: 'vehicle',
    validUntil: 'Limited Time',
    featured: false,
  },
];
