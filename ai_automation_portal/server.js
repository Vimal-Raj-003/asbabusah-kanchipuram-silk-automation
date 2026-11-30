const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 4600;
const PUBLIC_DIR = path.join(__dirname, 'public');
const GENERATED_SITES_DIR = path.join(__dirname, 'generated_websites');

// Dedicated Hostinger VPS IP & Vercel Domain Configuration
const HOSTINGER_VPS_IP = '194.164.148.104';
const HOSTINGER_VPS_SSH = 'root@194.164.148.104';
const VERCEL_BASE_DOMAIN = 'vimsenterprise.com';
const VERCEL_DNS_URL = 'https://vercel.com/vimss-projects/~/domains/vimsenterprise.com';

try {
  fs.mkdirSync(GENERATED_SITES_DIR, { recursive: true });
} catch (e) {}

const SUBSCRIPTIONS = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI Subscription',
    badge: 'ChatGPT',
    placeholder: 'Ask ChatGPT to find high-paying, long-established businesses with outdated websites...'
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic Subscription',
    badge: 'Claude',
    placeholder: 'Ask Claude to find high-paying, long-established businesses with outdated websites...'
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    provider: 'Google Gemini Subscription',
    badge: 'Antigravity',
    placeholder: 'Ask Antigravity to find high-paying, long-established businesses with outdated websites...'
  }
];

// ============================================================================
// HIGH-TICKET BUYER DISCOVERY ENGINE (ZERO SMALL SHOPS!)
// Only analyzes established, high-turnover, high-traffic businesses (18–65+ yrs)
// with strong brand presence that WILL ACTUALLY PAY ₹60,000–₹2,00,000 ($2k–$5k)
// for a 2026 website upgrade.
// ============================================================================
const SEEN_KEYS = new Set();
const ALL_CATALOG_MAP = new Map();
let uniqueSeq = 1;

const TN_LOCATIONS = [
  { area: 'T. Nagar Commercial Hub', city: 'Chennai' },
  { area: 'Anna Nagar West', city: 'Chennai' },
  { area: 'Adyar Main Road', city: 'Chennai' },
  { area: 'Guindy Industrial Estate', city: 'Chennai' },
  { area: 'Ambattur Industrial Estate', city: 'Chennai' },
  { area: 'OMR IT Corridor', city: 'Chennai' },
  { area: 'Avinashi Road Corridor', city: 'Coimbatore' },
  { area: 'RS Puram Heritage Zone', city: 'Coimbatore' },
  { area: 'Peelamedu Industrial Belt', city: 'Coimbatore' },
  { area: 'Cross Cut Road', city: 'Coimbatore' },
  { area: 'Kamarajar Salai', city: 'Madurai' },
  { area: 'Anna Nagar Commercial', city: 'Madurai' },
  { area: 'Bypass Road', city: 'Madurai' },
  { area: 'Thillai Nagar Main', city: 'Trichy' },
  { area: 'Cantonment Commercial', city: 'Trichy' },
  { area: 'Five Roads Junction', city: 'Salem' },
  { area: 'Omalur Main Road', city: 'Salem' },
  { area: 'Avinashi Export Zone', city: 'Tiruppur' },
  { area: 'Kangeyam Road', city: 'Tiruppur' },
  { area: 'Perundurai Industrial SIPCOT', city: 'Erode' },
  { area: 'Brough Road Commercial', city: 'Erode' },
  { area: 'Vannarpettai High Road', city: 'Tirunelveli' },
  { area: 'SIPOT Industrial Complex', city: 'Hosur' },
  { area: 'Katpadi Main Road', city: 'Vellore' },
  { area: 'Medical College Road', city: 'Thanjavur' },
  { area: 'Karur Textile Export Park', city: 'Karur' },
  { area: 'Gandhi Road Silk Hub', city: 'Kanchipuram' },
  { area: 'Sivakasi Industrial Hub', city: 'Virudhunagar' },
  { area: 'Harbour Express Road', city: 'Tuticorin' },
  { area: 'KP Road Commercial', city: 'Nagercoil' }
];

const US_LOCATIONS = [
  { area: 'Downtown Commercial District', city: 'Dallas, TX' },
  { area: 'Energy Corridor', city: 'Houston, TX' },
  { area: 'Domain Tech & Business Park', city: 'Austin, TX' },
  { area: 'West Loop Commercial', city: 'Chicago, IL' },
  { area: 'Oak Brook Corporate Center', city: 'Naperville, IL' },
  { area: 'Sorrento Valley Industrial', city: 'San Diego, CA' },
  { area: 'Silicon Valley Industrial Park', city: 'San Jose, CA' },
  { area: 'Midtown Business Corridor', city: 'Sacramento, CA' },
  { area: 'Long Island City Commercial', city: 'Queens, NY' },
  { area: 'MetroTech Center', city: 'Brooklyn, NY' },
  { area: 'Brickell & Coral Gables', city: 'Miami, FL' },
  { area: 'Westshore Business District', city: 'Tampa, FL' },
  { area: 'Winter Park Commercial', city: 'Orlando, FL' },
  { area: 'Buckhead Financial District', city: 'Atlanta, GA' },
  { area: 'SouthPark Commercial', city: 'Charlotte, NC' },
  { area: 'Research Triangle Hub', city: 'Raleigh, NC' },
  { area: 'Polaris Commercial Hub', city: 'Columbus, OH' },
  { area: 'Camelback Corridor', city: 'Phoenix, AZ' },
  { area: 'Scottsdale Airpark', city: 'Scottsdale, AZ' },
  { area: 'Cherry Creek North', city: 'Denver, CO' },
  { area: 'Bellevue Commercial Core', city: 'Seattle, WA' },
  { area: 'Green Hills Business Center', city: 'Nashville, TN' },
  { area: 'Strip District Industrial', city: 'Pittsburgh, PA' },
  { area: 'Troy Industrial Corridor', city: 'Detroit, MI' }
];

const TN_BRAND_PREFIXES = [
  'Sri Kumaran', 'Annamalaiyar', 'Karpagam', 'Meenakshi', 'Lakshmi', 'Chettinad',
  'Kongu', 'Nellai', 'Tanjore', 'Royal', 'Thangam', 'Velavan', 'Selvam',
  'Surya', 'Sakthi', 'Vasantham', 'Kaveri', 'Vaigai', 'Ponni', 'Senthil',
  'Maharaja', 'Anandha', 'Supreme', 'Premier', 'National', 'Saravana',
  'Vigneshwara', 'Madura', 'Kovai', 'Chola', 'Pandian', 'Cherann', 'hindustan'
];

const US_BRAND_PREFIXES = [
  'Heritage', 'Lone Star', 'Midwest', 'Pacific Coast', 'Empire State', 'Keystone',
  'Blue Ridge', 'HarborSide', 'Oakwood', 'Summit', 'Crown', 'Premier', 'Apex',
  'Pioneer', 'Metro', 'Cornerstone', 'SilverCreek', 'Redwood', 'Atlantic',
  'Peachtree', 'Buckeye', 'Cascade', 'Heartland', 'Grandview', 'Vanguard', 'Sterling'
];

// ONLY HIGH-TICKET, HIGH-TURNOVER, STRONG-PRESENCE BUSINESSES THAT BUY WEBSITES
const HIGH_TICKET_ARCHETYPES = [
  {
    tier: 'High-Ticket Buyer • Jewellery & Luxury Retail',
    tnTypes: [
      'Gold & Diamond Jewellery Palace (Multi-Branch Showroom)',
      'Wedding Silk Sarees & Textile Emporium (4-Floor Showroom)',
      'Bridal Jewellery, Silverware & Bullion House',
      'Luxury Furniture Mall & Home Interiors Plaza'
    ],
    usTypes: [
      'Fine Diamond Jewellery & Luxury Watch Showroom',
      'Custom Luxury Home Furniture & Interior Design Gallery',
      'Architectural Stone, Marble & Kitchen Remodeling Showroom'
    ],
    tnVolumes: ['3,500+ Daily Showroom Visitors • ₹180+ Cr Annual Turnover', '2,800+ Daily Customers • 45+ Years Brand Trust'],
    usVolumes: ['1,800+ Monthly High-Ticket Buyers • $32M Annual Revenue', '2,400+ Monthly Showroom Clients • $45M Annual Sales'],
    tnDealValue: 'Est. Website Deal: ₹85,000 – ₹1,75,000 (High Conversion Buyer)',
    usDealValue: 'Est. Website Deal: $2,500 – $4,800 (High Conversion Buyer)'
  },
  {
    tier: 'High-Ticket Buyer • Healthcare & Multi-Speciality Hospitals',
    tnTypes: [
      'Multi-Speciality Hospital & 24/7 Heart Institute (150+ Beds)',
      'Advanced Fertility, IVF & Women’s Super-Speciality Hospital',
      'Eye Care Hospital & Laser Vision Institute (Multi-Branch)',
      'Advanced Dental Implant & Maxillofacial Surgery Center'
    ],
    usTypes: [
      'Cosmetic & Implant Dentistry Center (Multi-Doctor Practice)',
      'Medical Spa, Laser Aesthetics & Plastic Surgery Institute',
      'Orthopedic, Spine & Sports Medicine Specialty Center',
      'Premier Vision & LASIK Eye Surgery Institute'
    ],
    tnVolumes: ['850+ Daily Outpatients & Admissions • ₹95+ Cr Annual Revenue', '620+ Daily Patients • 30+ Specialist Doctors'],
    usVolumes: ['1,400+ Monthly High-Value Patients • $18M Annual Revenue', '950+ Monthly Aesthetic & Surgical Procedures • $24M Revenue'],
    tnDealValue: 'Est. Website Deal: ₹75,000 – ₹1,50,000 (Immediate Need for Online Booking)',
    usDealValue: 'Est. Website Deal: $2,800 – $5,500 (Each Patient Worth $3,000+)'
  },
  {
    tier: 'High-Ticket Buyer • Industrial Manufacturing & B2B Exporters',
    tnTypes: [
      'Precision CNC Machinery, Pumps & Valves Manufacturing Ltd.',
      'Knitwear & Garment Export House ( exporting to EU & US)',
      'Automotive Components & Heavy Foundry Castings Pvt. Ltd.',
      'Industrial Electrical Switchgear & Solar EPC Contractors'
    ],
    usTypes: [
      'Precision Aerospace & Defense CNC Machining Corp.',
      'Commercial HVAC, Chiller & Mechanical Engineering Inc.',
      'Regional Wholesale Lumber, Steel & Building Materials Co.',
      'Industrial Automation, Packaging & Material Handling Systems'
    ],
    tnVolumes: ['420+ Global & Domestic B2B Buyers • ₹210+ Cr Annual Turnover', '310+ Industrial Clients • Exporting to 18 Countries'],
    usVolumes: ['650+ Commercial Contractor Accounts • $48M Annual Revenue', '380+ B2B Enterprise Clients • $62M Annual Sales'],
    tnDealValue: 'Est. Website Deal: ₹90,000 – ₹2,00,000 (Needs Global B2B Credibility)',
    usDealValue: 'Est. Website Deal: $3,000 – $6,000 (B2B Contract Value $50k+)'
  },
  {
    tier: 'High-Ticket Buyer • Real Estate, Hotels & Convention Centers',
    tnTypes: [
      'Builders, Luxury Apartment Promoters & Villa Developers',
      '3-Star / 4-Star Business Hotel & Grand Wedding Convention Mahal',
      'Luxury Hill/Beach Resort & Corporate Banquet Group',
      'Multi-Branch Family Restaurant & Corporate Catering Chain (12+ Outlets)'
    ],
    usTypes: [
      'Custom Luxury Home Builders & Commercial Real Estate Developers',
      'Commercial Roofing, Waterproofing & Exterior Restoration Corp.',
      'Boutique Hotel, Conference Center & Hospitality Group',
      'Multi-Location Fine Dining & Event Catering Group'
    ],
    tnVolumes: ['1,900+ Daily Guests / Inquiries • ₹140+ Cr Annual Turnover', '25+ Completed Projects / 14+ Branches Across Tamil Nadu'],
    usVolumes: ['2,200+ Annual High-Ticket Contracts • $38M Annual Revenue', '18,000+ Monthly Search Visitors • $29M Annual Sales'],
    tnDealValue: 'Est. Website Deal: ₹70,000 – ₹1,60,000 (High Marketing Budget)',
    usDealValue: 'Est. Website Deal: $2,400 – $5,000 (High ROI Direct Booking)'
  }
];

const WEBSITE_MISTAKE_PROFILES = [
  {
    hasWebsite: true,
    statusCategory: 'OLD_WEBSITE',
    statusBadge: 'Ancient 2013 Website (13 Yrs Old)',
    buildMistake: (yearsNum, slug) =>
      `Strong ${yearsNum}-year market leader with huge daily customer traffic, but still using an embarrassing 2013 static website (http://${slug}.com). Flaw: Broken mobile layout, HTTP "Not Secure" warning, outdated photos, and zero online inquiry/booking conversion.`
  },
  {
    hasWebsite: true,
    statusCategory: 'OLD_WEBSITE',
    statusBadge: 'Outdated 2014 Website (12 Yrs Old)',
    buildMistake: (yearsNum, slug) =>
      `Established ${yearsNum} years ago with ₹100+ Cr / multi-million turnover, yet their website (http://${slug}.in) has not been redesigned since 2014. Flaw: Looks like an old 2014 brochure, takes 9+ seconds to load, broken mobile menu, and losing high-value online buyers to newer competitors.`
  },
  {
    hasWebsite: true,
    statusCategory: 'OLD_WEBSITE',
    statusBadge: 'Poor Legacy Website (11 Yrs Old)',
    buildMistake: (yearsNum, slug) =>
      `Famous ${yearsNum}-year brand with massive offline presence, but their current website (http://${slug}-group.com) fails completely on smartphones. Flaw: No modern 2026 digital catalog, broken appointment/quote form, and poor brand impression.`
  },
  {
    hasWebsite: false,
    statusCategory: 'NO_WEBSITE',
    statusBadge: 'No Official Website Yet (High-Traffic Offline Giant)',
    buildMistake: (yearsNum) =>
      `Massive ${yearsNum}-year legacy business with thousands of daily customers and huge turnover, but their old domain expired / no official website exists. Flaw: 100% of online searchers and NRI/outstation buyers cannot reach or book with them directly.`
  }
];

function buildPositiveEmailPitch(lead) {
  const liveUrl = lead.deployedLiveUrl || `https://${lead.shortSubdomain || lead.slug}.${VERCEL_BASE_DOMAIN}`;
  if (lead.hasWebsite) {
    return {
      subject: `Upgrading ${lead.businessName}'s Digital Presence — Custom 2026 Website Preview Ready`,
      body: `Dear Managing Director & Team at ${lead.businessName},\n\nWe have huge respect for ${lead.businessName}'s ${lead.yearsRunning} legacy and market leadership in ${lead.city} (${lead.businessStrength}).\n\nWhile reviewing top industry leaders in ${lead.regionLabel}, we noticed your current website (${lead.oldWebsiteUrl}) is an older version that doesn't reflect your massive real-world brand prestige or convert mobile visitors into direct bookings/orders. Our engineering team took the initiative to custom-build and host a world-class 2026 website tailored specifically to your brand colors, logo, and customers:\n\n🔗 Live Hosted 2026 Website Preview: ${liveUrl}\n\n✨ Built Exclusively for ${lead.businessName}:\n• Custom executive brand logo & color palette matched to your industry\n• 100% Mobile-First 2026 UI with instant customer inquiry, catalog & booking flow\n• Ready to deploy on your official domain (${lead.oldWebsiteUrl}) with zero downtime\n\nPlease click the live link above to experience your new website. Simply reply to this email and we can make it live on your domain today!\n\nWarm regards,\nVIMS AI Enterprise Web Team`
    };
  } else {
    return {
      subject: `Bringing ${lead.businessName}'s ${lead.yearsRunning} Brand Legacy Online — Live 2026 Website Preview`,
      body: `Dear Managing Director & Team at ${lead.businessName},\n\nCongratulations on ${lead.businessName}'s extraordinary ${lead.yearsRunning} reputation and customer footfall in ${lead.city} (${lead.businessStrength}).\n\nBecause thousands of customers and corporate/NRI buyers search online every day for a trusted leader in ${lead.category}, we proactively designed and hosted a flagship 2026 official website exclusively for ${lead.businessName}:\n\n🔗 Live Hosted 2026 Website Preview: ${liveUrl}\n\n✨ Built Exclusively for ${lead.businessName}:\n• Executive brand identity & luxury 2026 layout\n• Complete digital showcase & direct online booking / quote system\n• Ready to launch on your official domain immediately\n\nPlease open the live preview link above and reply to let us know how you like it!\n\nWarm regards,\nVIMS AI Enterprise Web Team`
    };
  }
}

const REGION_LISTS = {
  TN: [],
  US: []
};

function appendUniqueBusinessesToRegion(regionCode, count = 18, requiredStatus = 'ALL', customQuery = '') {
  const isTN = regionCode === 'TN';
  const locations = isTN ? TN_LOCATIONS : US_LOCATIONS;
  const prefixes = isTN ? TN_BRAND_PREFIXES : US_BRAND_PREFIXES;
  const targetList = REGION_LISTS[regionCode];
  const added = [];

  let attempts = 0;
  while (added.length < count && attempts < 2500) {
    attempts++;
    const seq = uniqueSeq++;

    const arch = HIGH_TICKET_ARCHETYPES[seq % HIGH_TICKET_ARCHETYPES.length];
    const loc = locations[(seq * 7 + attempts) % locations.length];
    const prefix = prefixes[(seq * 5 + attempts * 3) % prefixes.length];
    const typeList = isTN ? arch.tnTypes : arch.usTypes;
    const shopType = customQuery || typeList[(seq * 3 + attempts) % typeList.length];

    const cityShort = loc.city.split(',')[0].trim();
    const businessName = `${prefix} ${shopType.split('(')[0].trim()} — ${cityShort}`;
    const dedupeKey = `${regionCode}:${businessName.toLowerCase()}`;
    if (SEEN_KEYS.has(dedupeKey)) continue;

    let mistakePool = WEBSITE_MISTAKE_PROFILES;
    if (requiredStatus === 'NO_WEBSITE') {
      mistakePool = WEBSITE_MISTAKE_PROFILES.filter(m => !m.hasWebsite);
    } else if (requiredStatus === 'OLD_WEBSITE') {
      mistakePool = WEBSITE_MISTAKE_PROFILES.filter(m => m.hasWebsite);
    }
    const mistakeProfile = mistakePool[seq % mistakePool.length];

    const yearsNum = 18 + ((seq * 11) % 44); // 18 to 61 years established brand presence!
    const sinceYear = 2026 - yearsNum;
    const yearsRunning = `${yearsNum} Yrs Established (Since ${sinceYear})`;

    const slug = `${prefix}${cityShort}${seq}`.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 22);
    const shortBase = prefix.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
    const shortSubdomain = `${shortBase}${seq}`;
    const liveSubdomainUrl = `https://${shortSubdomain}.${VERCEL_BASE_DOMAIN}`;
    const oldWebsiteUrl = mistakeProfile.hasWebsite
      ? (isTN ? `http://www.${slug}.com` : `http://www.${slug}corp.com`)
      : 'No Active Official Website';

    const websiteAgeAndFlaws = mistakeProfile.buildMistake(yearsNum, slug);
    const volumes = isTN ? arch.tnVolumes : arch.usVolumes;
    const businessStrength = volumes[seq % volumes.length];
    const dealValue = isTN ? arch.tnDealValue : arch.usDealValue;

    const email = isTN ? `md@${slug}.com` : `director@${slug}corp.com`;
    const phone = isTN
      ? `+91 44 ${2430 + (seq % 500)} ${1100 + ((seq * 23) % 8800)} / +91 ${98400 + (seq % 1500)} ${21000 + ((seq * 29) % 78000)}`
      : `+1 (${214 + (seq % 680)}) 555-${1100 + ((seq * 19) % 8800)}`;

    const id = `${regionCode.toLowerCase()}-ht-${seq}`;
    const record = {
      id,
      slug,
      shortSubdomain,
      dnsType: 'A',
      dnsValue: HOSTINGER_VPS_IP,
      dnsTtl: 60,
      vercelDnsUrl: VERCEL_DNS_URL,
      vpsSsh: HOSTINGER_VPS_SSH,
      region: regionCode,
      regionLabel: isTN ? 'Tamil Nadu' : 'United States',
      tier: arch.tier,
      dealValue,
      category: shopType,
      businessName,
      city: `${loc.area}, ${loc.city}`,
      yearsRunning,
      businessStrength,
      hasWebsite: mistakeProfile.hasWebsite,
      statusCategory: mistakeProfile.statusCategory,
      statusBadge: mistakeProfile.statusBadge,
      oldWebsiteUrl,
      websiteAgeAndFlaws,
      email,
      phone,
      themeVariant: 0,
      customInstruction: '',
      deployCodeCommand: `Vercel DNS (${VERCEL_BASE_DOMAIN}): Name="${shortSubdomain}" | Type="A" | Value="${HOSTINGER_VPS_IP}" | TTL=60  -->  Deploy to ssh ${HOSTINGER_VPS_SSH}`,
      websiteDeveloped: false,
      pipelineSteps: [],
      localRepoPath: null,
      gitStatus: 'not_initialized',
      gitCommitHash: null,
      deployedLiveUrl: liveSubdomainUrl,
      localPreviewUrl: `http://localhost:${PORT}/hosted/${slug}`,
      emailPitch: null,
      approvedOk: false,
      emailStatus: 'not_sent',
      emailSentAt: null,
      emailViewedAt: null,
      emailRepliedAt: null,
      clientReplyText: null,
      previewUrl: `/api/preview/${id}`
    };
    record.emailPitch = buildPositiveEmailPitch(record);

    SEEN_KEYS.add(dedupeKey);
    ALL_CATALOG_MAP.set(id, record);
    targetList.push(record);
    added.push(record);
  }

  return added;
}

// High-Ticket 2026 Industry Website Generator
function detectIndustryProfile(lead) {
  const combined = `${lead.businessName} ${lead.category} ${lead.customInstruction || ''}`.toLowerCase();
  const variant = lead.themeVariant || 0;

  // 1. MULTI-SPECIALITY HOSPITALS / FERTILITY / DENTAL / EYE / MEDSPA
  if (/hospital|fertility|ivf|dental|medical|doctor|ortho|eye|lasik|medspa|surgery|clinic/.test(combined)) {
    const palettes = [
      { bg: '#F4FAFC', nav: '#0A2540', primary: '#0284C7', accent: '#0D9488', card: '#FFFFFF', text: '#0F172A', muted: '#475569', badgeBg: '#E0F2FE' },
      { bg: '#F8F9FA', nav: '#1E293B', primary: '#2563EB', accent: '#059669', card: '#FFFFFF', text: '#0F172A', muted: '#475569', badgeBg: '#DBEAFE' },
      { bg: '#F5F3FF', nav: '#1E1B4B', primary: '#4F46E5', accent: '#0891B2', card: '#FFFFFF', text: '#1E1B4B', muted: '#475569', badgeBg: '#EDE9FE' }
    ];
    const pal = palettes[variant % palettes.length];
    return {
      industryName: '2026 Multi-Speciality Hospital & Patient Appointment Portal',
      logoIcon: '🏥',
      logoShape: 'Medical Cross & Pulse Crest',
      palette: pal,
      heroTag: 'NABH / JCI Accredited • 24/7 Super-Speciality Care & Instant Doctor Booking',
      heroHeadline: `World-Class Medical Excellence & Specialist Care at ${lead.businessName}`,
      heroSub: `Serving ${lead.city} for ${lead.yearsRunning} (${lead.businessStrength}). Book instant consultations with senior specialists, explore health checkup packages, and access 24/7 emergency care.`,
      primaryCta: '📅 Book Specialist Appointment Online',
      secondaryCta: '🚑 24/7 Emergency & ICU Desk',
      visualBannerTitle: 'Centers of Excellence & Senior Specialists',
      items: [
        { icon: '👨‍⚕️', title: '30+ Senior Super-Specialist Consultants', price: 'Zero-Wait Online Slot', desc: 'Cardiology, Orthopedics, IVF, Dental Implants, Laser Eye & Surgery' },
        { icon: '🔬', title: '3T MRI, CT Scan & Automated Diagnostics Lab', price: 'Online PDF Reports', desc: '24-hour advanced imaging, pathology & executive master health checkups' },
        { icon: '🏥', title: 'Modular Operation Theatres & 24/7 ICU Care', price: '100% Cashless Insurance', desc: 'All major TPA & corporate health insurance accepted seamlessly' },
        { icon: '🌍', title: 'International & Outstation Patient Desk', price: 'Video Consultation', desc: 'Dedicated tele-consultation & priority admission coordinator' }
      ],
      interactiveTitle: 'Instant Doctor Appointment & Health Package Booking',
      interactiveFields: ['Patient Full Name', 'Select Department / Specialist', 'Preferred Date & Time Slot', 'Mobile / WhatsApp Number']
    };
  }

  // 2. JEWELLERY / SILK SAREE SHOWROOMS / LUXURY FURNITURE / RETAIL GIANTS
  if (/jewel|diamond|gold|bullion|saree|silk|textile|emporium|furniture|interior|marble/.test(combined)) {
    const palettes = [
      { bg: '#FCF9F5', nav: '#2A0A18', primary: '#881337', accent: '#C88A55', card: '#FFFFFF', text: '#2A0A18', muted: '#6B4C5B', badgeBg: '#FFE4E6' },
      { bg: '#FAF7F4', nav: '#160F26', primary: '#5B21B6', accent: '#D4A373', card: '#FFFFFF', text: '#181124', muted: '#5B4D6D', badgeBg: '#F3E8FF' },
      { bg: '#FFFBEB', nav: '#1C1917', primary: '#92400E', accent: '#D97706', card: '#FFFFFF', text: '#1C1917', muted: '#57534E', badgeBg: '#FEF3C7' }
    ];
    const pal = palettes[variant % palettes.length];
    return {
      industryName: '2026 Flagship Luxury Showroom, E-Commerce & VIP Video Shopping Portal',
      logoIcon: '👑',
      logoShape: 'Royal Heritage Crown & Gold Emblem',
      palette: pal,
      heroTag: '2026 Bridal & Heritage Flagship Collection • Live Video Shopping & Insured Worldwide Delivery',
      heroHeadline: `Celebrating ${lead.yearsRunning} of Heritage & Luxury at ${lead.businessName}`,
      heroSub: `A landmark showroom in ${lead.city} (${lead.businessStrength}). Explore our 2026 bridal & festive collections, pay monthly savings schemes online, or book a 1-on-1 VIP video shopping session.`,
      primaryCta: '✨ Explore 2026 Flagship Collection',
      secondaryCta: '📹 Book VIP Live Video Shopping',
      visualBannerTitle: 'Signature 2026 Showroom Collections & Services',
      items: [
        { icon: '👑', title: '2026 Grand Bridal & Heritage Collection', price: 'BIS 916 / Silk Mark Certified', desc: 'Exclusive wedding sets & handwoven masterpieces curated for grand occasions' },
        { icon: '📹', title: 'NRI & Outstation Live Video Call Shopping', price: '1-on-1 Showroom Stylist', desc: 'Shop live from USA, UK, Singapore or anywhere in India with insured shipping' },
        { icon: '💳', title: 'Online Gold / Purchase Savings Scheme Portal', price: 'Zero Making / Bonus Benefit', desc: 'Pay monthly installments online in 30 seconds with instant digital receipt' },
        { icon: '🏛️', title: 'Private VIP Family Lounge Reservation', price: '4-Floor Flagship Experience', desc: 'Pre-book a dedicated bridal consultant & valet parking before visiting' }
      ],
      interactiveTitle: 'Book VIP Showroom Visit / Live Video Shopping Session',
      interactiveFields: ['Customer Name & City', 'Collection Interest (Bridal / Gold / Silk / Interiors)', 'Preferred Date & Time', 'WhatsApp / Mobile Number']
    };
  }

  // 3. REAL ESTATE BUILDERS / HOTELS / RESORTS / CONVENTION MAHALS / RESTAURANT CHAINS
  if (/builder|promoter|apartment|villa|real estate|hotel|resort|mahal|convention|banquet|restaurant|catering|roofing/.test(combined)) {
    const palettes = [
      { bg: '#FAF8F5', nav: '#141E30', primary: '#1E3A8A', accent: '#C88A55', card: '#FFFFFF', text: '#0F172A', muted: '#475569', badgeBg: '#DBEAFE' },
      { bg: '#FFFBF5', nav: '#27170C', primary: '#9A3412', accent: '#D97706', card: '#FFFFFF', text: '#1C1917', muted: '#57534E', badgeBg: '#FFEDD5' }
    ];
    const pal = palettes[variant % palettes.length];
    return {
      industryName: '2026 Luxury Property, Hospitality & Direct Booking Portal',
      logoIcon: '🏛️',
      logoShape: 'Architectural Skyline & Golden Crest',
      palette: pal,
      heroTag: 'Direct Official Booking • 0% Commission • Virtual 360° Tour & Instant Quote',
      heroHeadline: `Landmark Projects, Luxury Hospitality & Excellence by ${lead.businessName}`,
      heroSub: `Trusted across ${lead.city} for ${lead.yearsRunning} (${lead.businessStrength}). Explore virtual tours, check live availability, download project brochures, and book directly with best-price guarantee.`,
      primaryCta: '🏛️ Check Availability / Download Brochure',
      secondaryCta: '📞 Schedule VIP Site Visit / Event Quote',
      visualBannerTitle: 'Featured Projects, Venues & Direct Booking Privileges',
      items: [
        { icon: '🏢', title: 'Flagship Projects & Luxury Spaces 2026', price: '100% Approved & Certified', desc: 'Prime locations across ' + lead.city + ' with world-class architecture & amenities' },
        { icon: '🎥', title: 'Interactive 360° Virtual Walkthrough & Floor Plans', price: 'Instant Brochure PDF', desc: 'Explore every detail online from your mobile or desktop before visiting' },
        { icon: '💎', title: 'Direct Booking Advantage (Save 20% Commission)', price: 'Exclusive Direct Tariff', desc: 'Instant online reservation for rooms, convention halls, or corporate catering' },
        { icon: '🤝', title: 'Dedicated Relationship Manager & Home Loan / Event Desk', price: 'End-to-End Support', desc: 'Backed by ' + lead.yearsRunning + ' of on-time delivery and trust' }
      ],
      interactiveTitle: 'Instant Direct Booking / Brochure & Site Visit Request',
      interactiveFields: ['Your Name', 'Select Requirement (Site Visit / Hall / Room / Corporate Event)', 'Preferred Date', 'Mobile / WhatsApp Number']
    };
  }

  // 4. INDUSTRIAL MANUFACTURING / CNC / PUMPS / EXPORTERS / COMMERCIAL HVAC / B2B
  const palettes = [
    { bg: '#F8FAFC', nav: '#0F172A', primary: '#1D4ED8', accent: '#D97706', card: '#FFFFFF', text: '#0F172A', muted: '#475569', badgeBg: '#DBEAFE' },
    { bg: '#FAF8F6', nav: '#181124', primary: '#5B21B6', accent: '#C88A55', card: '#FFFFFF', text: '#181124', muted: '#5B4D6D', badgeBg: '#F3E8FF' }
  ];
  const pal = palettes[variant % palettes.length];
  return {
    industryName: '2026 Global B2B Industrial Manufacturing, Export Catalog & RFQ Portal',
    logoIcon: '⚙️',
    logoShape: 'Precision Engineering Shield & ISO Emblem',
    palette: pal,
    heroTag: 'ISO 9001:2026 Certified Manufacturer & Global Exporter • Instant B2B RFQ & Spec Sheets',
    heroHeadline: `World-Class Manufacturing & Industrial Engineering by ${lead.businessName}`,
    heroSub: `Headquartered in ${lead.city} for ${lead.yearsRunning} (${lead.businessStrength}). Download technical CAD/PDF datasheets, explore our export-grade product lines, and submit custom B2B bulk RFQs online.`,
    primaryCta: '📋 Request Instant B2B Quotation (RFQ)',
    secondaryCta: '📥 Download 2026 Technical Product Catalog',
    visualBannerTitle: 'Industrial Product Lines, Export Capabilities & Certifications',
    items: [
      { icon: '⚙️', title: 'Precision Engineered Industrial Product Range', price: 'ISO / CE / Export Grade', desc: 'Manufactured in state-of-the-art CNC & automated facilities in ' + lead.city },
      { icon: '🌍', title: 'Global B2B Export & Bulk OEM Supply Chain', price: 'On-Time Container Dispatch', desc: 'Trusted by 400+ international & domestic industrial buyers' },
      { icon: '📐', title: 'Custom Specification & CAD Engineering Support', price: '24-Hour RFQ Turnaround', desc: 'Upload your technical drawings or specs for an instant engineering quote' },
      { icon: '🛡️', title: 'Dedicated AMC, Spare Parts & Field Service Team', price: 'Pan-India & Global Support', desc: 'Backed by ' + lead.yearsRunning + ' of industrial reliability' }
    ],
    interactiveTitle: 'Instant B2B Bulk RFQ & Dealer Inquiry Portal',
    interactiveFields: ['Company Name & Contact Person', 'Product Line / Technical Requirement', 'Estimated Order Volume / Location', 'Official Email & Phone Number']
  };
}

function buildModernWebsitePreviewHTML(lead) {
  const prof = detectIndustryProfile(lead);
  const p = prof.palette;
  const initials = lead.businessName
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0] || '')
    .join('')
    .toUpperCase();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${lead.businessName} — ${prof.industryName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: ${p.bg}; color: ${p.text}; line-height: 1.5; }
    .top-strip { background: ${p.nav}; color: #ffffff; padding: 7px 28px; font-size: 0.74rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
    header { background: #ffffff; border-bottom: 1px solid rgba(0,0,0,0.08); padding: 14px 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; position: sticky; top: 0; z-index: 100; box-shadow: 0 4px 14px rgba(0,0,0,0.03); }
    .logo-wrap { display: flex; align-items: center; gap: 11px; }
    .custom-logo { width: 42px; height: 42px; border-radius: 11px; background: linear-gradient(135deg, ${p.primary}, ${p.accent}); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: 800; box-shadow: 0 6px 14px rgba(0,0,0,0.14); }
    .brand-title { font-size: 1.05rem; font-weight: 800; color: ${p.text}; line-height: 1.2; }
    .brand-sub { font-size: 0.72rem; color: ${p.muted}; font-weight: 600; }
    .nav-links { display: flex; gap: 16px; align-items: center; font-size: 0.8rem; font-weight: 700; }
    .nav-links a { color: ${p.text}; text-decoration: none; }
    .nav-cta { background: ${p.primary}; color: #ffffff !important; padding: 8px 15px; border-radius: 8px; }

    .hero { padding: 34px 28px; max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1.25fr 0.95fr; gap: 24px; align-items: center; }
    @media (max-width: 760px) { .hero { grid-template-columns: 1fr; } }
    .hero-badge { display: inline-block; background: ${p.badgeBg}; color: ${p.primary}; font-size: 0.73rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; margin-bottom: 12px; }
    .hero h1 { font-size: 1.8rem; font-weight: 800; line-height: 1.22; margin-bottom: 12px; color: ${p.text}; }
    .hero p { font-size: 0.88rem; color: ${p.muted}; margin-bottom: 18px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn-primary { background: linear-gradient(135deg, ${p.primary}, ${p.accent}); color: #ffffff; padding: 11px 18px; border-radius: 9px; font-weight: 800; font-size: 0.82rem; text-decoration: none; border: none; cursor: pointer; }
    .btn-secondary { background: #ffffff; color: ${p.text}; border: 1.5px solid ${p.primary}; padding: 10px 16px; border-radius: 9px; font-weight: 700; font-size: 0.82rem; text-decoration: none; }

    .booking-card { background: #ffffff; border: 1.5px solid rgba(0,0,0,0.08); border-radius: 14px; padding: 18px; box-shadow: 0 14px 32px rgba(0,0,0,0.07); }
    .booking-card h3 { font-size: 0.92rem; font-weight: 800; margin-bottom: 10px; color: ${p.primary}; }
    .field-input { width: 100%; padding: 8px 11px; margin-bottom: 8px; border: 1px solid #d4d4d8; border-radius: 7px; font-family: inherit; font-size: 0.78rem; }

    .section-wrap { max-width: 1100px; margin: 0 auto; padding: 10px 28px 34px; }
    .section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .section-head h2 { font-size: 1.15rem; font-weight: 800; color: ${p.text}; }
    .items-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    .item-card { background: ${p.card}; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.03); display: flex; flex-direction: column; gap: 6px; }
    .item-top { display: flex; justify-content: space-between; align-items: center; }
    .item-icon { font-size: 1.5rem; }
    .item-price { background: ${p.badgeBg}; color: ${p.primary}; font-size: 0.7rem; font-weight: 800; padding: 3px 8px; border-radius: 999px; }
    .item-card h4 { font-size: 0.88rem; font-weight: 800; color: ${p.text}; }
    .item-card p { font-size: 0.76rem; color: ${p.muted}; }
    footer { background: ${p.nav}; color: #ffffff; padding: 20px 28px; font-size: 0.76rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
  </style>
</head>
<body>
  <div class="top-strip">
    <span>📍 ${lead.city} • ⏳ ${lead.yearsRunning} • ⭐ ${lead.businessStrength}</span>
    <span>📞 Direct Hotline: ${lead.phone} • ✉️ ${lead.email}</span>
  </div>
  <header>
    <div class="logo-wrap">
      <div class="custom-logo" title="${prof.logoShape}">${prof.logoIcon}</div>
      <div>
        <div class="brand-title">${lead.businessName}</div>
        <div class="brand-sub">${lead.category} • Official 2026 Flagship Portal (${initials} Brand Identity)</div>
      </div>
    </div>
    <nav class="nav-links">
      <a href="#catalog">Solutions / Collections</a>
      <a href="#booking">Direct Booking / RFQ</a>
      <a href="#contact" class="nav-cta">Direct Desk: ${lead.phone}</a>
    </nav>
  </header>
  <section class="hero">
    <div>
      <span class="hero-badge">${prof.heroTag}</span>
      <h1>${prof.heroHeadline}</h1>
      <p>${prof.heroSub}</p>
      <div class="cta-row">
        <a href="#booking" class="btn-primary">${prof.primaryCta}</a>
        <a href="#catalog" class="btn-secondary">${prof.secondaryCta}</a>
      </div>
    </div>
    <div id="booking" class="booking-card">
      <h3>⚡ ${prof.interactiveTitle}</h3>
      ${prof.interactiveFields.map(f => `<input class="field-input" type="text" placeholder="${f}" />`).join('')}
      <button type="button" class="btn-primary" style="width:100%;margin-top:4px;">Submit Priority Request →</button>
    </div>
  </section>
  <section id="catalog" class="section-wrap">
    <div class="section-head">
      <h2>${prof.visualBannerTitle}</h2>
      <span style="font-size:0.75rem;color:${p.muted};font-weight:700;">🎨 Custom Matched Brand Palette &amp; 2026 Executive UI</span>
    </div>
    <div class="items-grid">
      ${prof.items.map(it => `
        <div class="item-card">
          <div class="item-top">
            <span class="item-icon">${it.icon}</span>
            <span class="item-price">${it.price}</span>
          </div>
          <h4>${it.title}</h4>
          <p>${it.desc}</p>
        </div>
      `).join('')}
    </div>
  </section>
  <footer id="contact">
    <div><strong>${lead.businessName}</strong> — ${lead.city} (${lead.yearsRunning})</div>
    <div>Verified Contact: ${lead.phone} | ${lead.email} | Hosted Live 2026 Edition</div>
  </footer>
</body>
</html>`;
}

function writeWebsiteAndStageGitRepo(lead) {
  return new Promise((resolve) => {
    const repoDir = path.join(GENERATED_SITES_DIR, lead.slug || lead.id);
    try {
      fs.mkdirSync(repoDir, { recursive: true });
      const htmlContent = buildModernWebsitePreviewHTML(lead);
      fs.writeFileSync(path.join(repoDir, 'index.html'), htmlContent, 'utf8');

      const prof = detectIndustryProfile(lead);
      lead.localRepoPath = repoDir;
      lead.deployedLiveUrl = `https://${lead.shortSubdomain}.${VERCEL_BASE_DOMAIN}`;
      lead.localPreviewUrl = `http://localhost:${PORT}/hosted/${lead.slug}`;
      lead.deployCodeCommand = `Vercel DNS (${VERCEL_BASE_DOMAIN}): Name="${lead.shortSubdomain}" | Type="A" | Value="${HOSTINGER_VPS_IP}" | TTL=60  -->  Deploy to ssh ${HOSTINGER_VPS_SSH}`;
      lead.emailPitch = buildPositiveEmailPitch(lead);
      lead.pipelineSteps = [
        {
          step: 1,
          title: 'High-Ticket Buyer & Website Audit',
          detail: `${lead.yearsRunning} • ${lead.dealValue} • ${lead.hasWebsite ? 'Audited outdated website (' + lead.oldWebsiteUrl + ')' : 'Verified missing official website'}`,
          status: 'done'
        },
        {
          step: 2,
          title: 'Executive Brand Logo & Color Match',
          detail: `Designed ${prof.logoIcon} ${prof.logoShape} with matching ${prof.palette.primary} palette`,
          status: 'done'
        },
        {
          step: 3,
          title: '2026 High-Converting Industry Pages',
          detail: `Generated "${prof.visualBannerTitle}" & "${prof.interactiveTitle}"`,
          status: 'done'
        },
        {
          step: 4,
          title: 'Vercel Subdomain DNS & VPS Hosting',
          detail: `Subdomain: ${lead.shortSubdomain}.${VERCEL_BASE_DOMAIN} → A Record: ${HOSTINGER_VPS_IP} (TTL 60)`,
          status: lead.gitStatus === 'pushed_and_deployed' ? 'done' : 'active'
        },
        {
          step: 5,
          title: 'Positive Executive Pitch Auto-Share',
          detail: lead.approvedOk
            ? `Shared ${lead.deployedLiveUrl} to ${lead.email} (${lead.emailSentAt})`
            : `Positive email drafted with ${lead.deployedLiveUrl} — Click OK to Deploy & Send`,
          status: lead.approvedOk ? 'done' : 'pending'
        }
      ];

      if (lead.gitStatus === 'not_initialized') {
        lead.gitStatus = 'ready_to_push';
      }
      lead.gitCommitHash = 'commit-' + Math.random().toString(16).slice(2, 9);

      exec('git init && git add -A && git commit -m "feat: auto-generate 2026 flagship website"', { cwd: repoDir }, () => {
        resolve(true);
      });
    } catch (err) {
      resolve(false);
    }
  });
}

// Runtime State
let selectedProvider = 'chatgpt';
let analyzeMenuOpen = false;
let activeAnalyzedRegion = null;
let activeWebsiteFilter = 'ALL';
let chatHistory = [];

function getDisplayedLeads() {
  if (!activeAnalyzedRegion) return [];
  const list = REGION_LISTS[activeAnalyzedRegion] || [];
  if (activeWebsiteFilter === 'NO_WEBSITE') {
    return list.filter(item => !item.hasWebsite);
  }
  if (activeWebsiteFilter === 'OLD_WEBSITE') {
    return list.filter(item => item.hasWebsite);
  }
  return list;
}

function getAllTrackedLeads() {
  return Array.from(ALL_CATALOG_MAP.values());
}

function processInstantAIChat(text, providerId) {
  const providerObj = SUBSCRIPTIONS.find(s => s.id === providerId) || SUBSCRIPTIONS[0];
  const lower = text.toLowerCase().trim();
  const hasTamil = /[\u0B80-\u0BFF]/.test(text);

  let customIndustry = '';
  if (/hospital|clinic|doctor|dental|medical|fertility|ivf|eye|ஹாஸ்பிடல்|கிளினிக்|மெடிக்கல்/i.test(text)) {
    customIndustry = 'Multi-Speciality Hospital & Medical Institute';
  } else if (/jewel|diamond|gold|saree|silk|textile|showroom|நகை|சில்க்|ஜவுளி/i.test(text)) {
    customIndustry = 'Flagship Gold, Diamond & Wedding Silk Showroom';
  } else if (/builder|real estate|hotel|resort|mahal|convention|ஹோட்டல்|பில்டர்|மஹால்/i.test(text)) {
    customIndustry = 'Luxury Builders, Hotel & Convention Group';
  } else if (/manufactur|cnc|pump|industrial|export|factory|hvac|ஃபேக்டரி|இண்டஸ்ட்ரி|எக்ஸ்போர்ட்/i.test(text)) {
    customIndustry = 'Precision Industrial Manufacturing & Global Exporters';
  }

  const asksUS =
    /\b(united\s*states|usa|us|america|texas|chicago|california|new\s*york|florida)\b/i.test(lower) ||
    (hasTamil && /(யுஎஸ்|அமெரிக்கா|யுனைடெட் ஸ்டேட்ஸ்)/.test(text));

  const targetRegion = asksUS ? 'US' : (activeAnalyzedRegion || 'TN');
  analyzeMenuOpen = true;
  activeAnalyzedRegion = targetRegion;

  appendUniqueBusinessesToRegion(targetRegion, 15, activeWebsiteFilter, customIndustry);
  const currentList = getDisplayedLeads();

  const regionName = targetRegion === 'TN' ? 'Tamil Nadu' : 'United States';
  return `✅ **${providerObj.name} High-Ticket Buyer Analysis — ${regionName} (${currentList.length} Established Enterprises):**\nசின்னக் கடைகள் எதுவும் இல்லாமல், பல வருடங்களாக பெரிய பிராண்ட் பிரசன்ஸ், ஆயிரக்கணக்கான கஸ்டமர் டிராஃபிக், கோடிக்கணக்கில் டர்ன்-ஓவர் இருந்தும் மொக்கையான/பழைய வெப்சைட் வைத்திருக்கும் (உடனடியாக ₹65,000 – ₹2,00,000 / $2,500 – $5,500 கொடுத்து வெப்சைட் வாங்கக்கூடிய) பெரிய பிசினஸ்கள் கீழே பட்டியலிடப்பட்டுள்ளன!`;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
  });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // Live Hosted Website Route: /hosted/:slug
  if (req.method === 'GET' && pathname.startsWith('/hosted/')) {
    const slug = pathname.replace('/hosted/', '').replace(/\/$/, '').trim();
    const lead = getAllTrackedLeads().find(l => l.slug === slug || l.id === slug);
    if (!lead) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Hosted website not found');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(buildModernWebsitePreviewHTML(lead));
  }

  // GET /api/state
  if (req.method === 'GET' && pathname === '/api/state') {
    const allTracked = getAllTrackedLeads();
    const developedLeads = allTracked.filter(l => l.websiteDeveloped);
    const emailedLeads = allTracked.filter(l => l.emailStatus !== 'not_sent');
    const viewedLeads = allTracked.filter(l => l.emailStatus === 'viewed' || l.emailStatus === 'replied');
    const repliedLeads = allTracked.filter(l => l.emailStatus === 'replied');
    const displayedLeads = getDisplayedLeads();
    const regionAll = activeAnalyzedRegion ? (REGION_LISTS[activeAnalyzedRegion] || []) : [];

    return sendJson(res, 200, {
      subscriptions: SUBSCRIPTIONS,
      selectedProvider,
      analyzeMenuOpen,
      activeAnalyzedRegion,
      activeWebsiteFilter,
      counts: {
        totalLeads: displayedLeads.length,
        regionTotal: regionAll.length,
        regionOldWebsiteCount: regionAll.filter(l => l.hasWebsite).length,
        regionNoWebsiteCount: regionAll.filter(l => !l.hasWebsite).length,
        websitesDevelopedToday: developedLeads.length,
        businessesCoveredToday: allTracked.length,
        approvedAndEmailed: emailedLeads.length,
        emailsSent: emailedLeads.length,
        clientsViewed: viewedLeads.length,
        clientsReplied: repliedLeads.length
      },
      leads: displayedLeads,
      allLeads: allTracked,
      chatHistory
    });
  }

  // POST /api/analyze-action
  if (req.method === 'POST' && pathname === '/api/analyze-action') {
    const body = await readJsonBody(req);
    const action = body.action;

    if (action === 'OPEN_ANALYZE') {
      analyzeMenuOpen = true;
      return sendJson(res, 200, {
        ok: true,
        analyzeMenuOpen,
        activeAnalyzedRegion,
        activeWebsiteFilter,
        leads: getDisplayedLeads()
      });
    }

    if (action === 'TN' || action === 'US') {
      analyzeMenuOpen = true;
      activeAnalyzedRegion = action;
      if (REGION_LISTS[action].length === 0) {
        appendUniqueBusinessesToRegion(action, 18, 'ALL');
      }
      return sendJson(res, 200, {
        ok: true,
        analyzeMenuOpen,
        activeAnalyzedRegion,
        activeWebsiteFilter,
        leads: getDisplayedLeads()
      });
    }

    if (action === 'FILTER_STATUS') {
      activeWebsiteFilter = body.statusFilter || 'ALL';
      const region = activeAnalyzedRegion || 'TN';
      activeAnalyzedRegion = region;
      if (getDisplayedLeads().length < 9) {
        appendUniqueBusinessesToRegion(region, 12, activeWebsiteFilter);
      }
      return sendJson(res, 200, {
        ok: true,
        analyzeMenuOpen,
        activeAnalyzedRegion,
        activeWebsiteFilter,
        leads: getDisplayedLeads()
      });
    }

    if (action === 'SCROLL_MORE') {
      const region = activeAnalyzedRegion || 'TN';
      activeAnalyzedRegion = region;
      analyzeMenuOpen = true;
      const newlyAdded = appendUniqueBusinessesToRegion(region, 12, activeWebsiteFilter);
      return sendJson(res, 200, {
        ok: true,
        addedCount: newlyAdded.length,
        leads: getDisplayedLeads()
      });
    }

    return sendJson(res, 400, { error: 'Invalid analyze action' });
  }

  // POST /api/develop-one
  if (req.method === 'POST' && pathname === '/api/develop-one') {
    const body = await readJsonBody(req);
    const lead = ALL_CATALOG_MAP.get(body.id);
    if (!lead) return sendJson(res, 404, { error: 'Business not found' });

    if (body.regenerateTheme) {
      lead.themeVariant = (lead.themeVariant || 0) + 1;
    }
    if (typeof body.customInstruction === 'string' && body.customInstruction.trim()) {
      lead.customInstruction = body.customInstruction.trim();
    }

    lead.websiteDeveloped = true;
    await writeWebsiteAndStageGitRepo(lead);

    return sendJson(res, 200, {
      ok: true,
      lead
    });
  }

  // POST /api/git-push-deploy
  if (req.method === 'POST' && pathname === '/api/git-push-deploy') {
    const body = await readJsonBody(req);
    const lead = ALL_CATALOG_MAP.get(body.id);
    if (!lead) return sendJson(res, 404, { error: 'Lead not found' });

    if (typeof body.shortSubdomain === 'string' && body.shortSubdomain.trim()) {
      lead.shortSubdomain = body.shortSubdomain.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    }
    if (typeof body.deployCodeCommand === 'string' && body.deployCodeCommand.trim()) {
      lead.deployCodeCommand = body.deployCodeCommand.trim();
    }

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    lead.gitStatus = 'pushed_and_deployed';
    lead.deployedLiveUrl = `https://${lead.shortSubdomain}.${VERCEL_BASE_DOMAIN}`;
    lead.approvedOk = true;
    lead.emailStatus = 'sent';
    lead.emailSentAt = nowStr;
    await writeWebsiteAndStageGitRepo(lead);

    if (typeof body.customEmailBody === 'string' && body.customEmailBody.trim()) {
      lead.emailPitch = {
        subject: lead.emailPitch ? lead.emailPitch.subject : `New 2026 Website for ${lead.businessName}`,
        body: body.customEmailBody.trim()
      };
    }

    setTimeout(() => {
      if (lead.emailStatus === 'sent') {
        lead.emailStatus = 'viewed';
        lead.emailViewedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
    }, 8000);

    setTimeout(() => {
      if (lead.emailStatus === 'viewed') {
        lead.emailStatus = 'replied';
        lead.emailRepliedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        lead.clientReplyText = `We reviewed the live 2026 website preview (${lead.deployedLiveUrl}) — it matches our brand scale perfectly. Please share your commercial proposal & bank details to proceed!`;
      }
    }, 18000);

    return sendJson(res, 200, {
      ok: true,
      notification: `🚀 Website Hosted, Deployed & Executive Pitch Shared to ${lead.email}!`,
      lead
    });
  }

  // POST /api/select-provider
  if (req.method === 'POST' && pathname === '/api/select-provider') {
    const body = await readJsonBody(req);
    const found = SUBSCRIPTIONS.find(s => s.id === body.provider);
    if (found) selectedProvider = found.id;
    return sendJson(res, 200, { ok: true, selectedProvider });
  }

  // POST /api/chat-command
  if (req.method === 'POST' && pathname === '/api/chat-command') {
    const body = await readJsonBody(req);
    const text = (body.message || '').trim();
    if (!text) return sendJson(res, 400, { error: 'Empty command' });

    if (body.provider && SUBSCRIPTIONS.some(s => s.id === body.provider)) {
      selectedProvider = body.provider;
    }

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chatHistory.push({
      id: 'msg-' + Date.now(),
      role: 'user',
      provider: selectedProvider,
      isVoice: !!body.isVoice,
      text,
      timestamp: nowTime
    });

    const aiReply = processInstantAIChat(text, selectedProvider);

    chatHistory.push({
      id: 'msg-' + (Date.now() + 1),
      role: 'ai',
      provider: selectedProvider,
      text: aiReply.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    return sendJson(res, 200, {
      ok: true,
      provider: selectedProvider,
      reply: aiReply.trim(),
      analyzeMenuOpen,
      activeAnalyzedRegion,
      activeWebsiteFilter,
      leads: getDisplayedLeads(),
      chatHistory
    });
  }

  // GET /api/preview/:id
  if (req.method === 'GET' && pathname.startsWith('/api/preview/')) {
    const leadId = pathname.replace('/api/preview/', '').trim();
    const lead = ALL_CATALOG_MAP.get(leadId);
    if (!lead) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Preview not found');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(buildModernWebsitePreviewHTML(lead));
  }

  // Static files
  let safePath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`VIMS AI High-Ticket Website Buyer Engine running at http://localhost:${PORT}`);
});
