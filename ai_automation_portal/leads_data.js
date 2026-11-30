// ============================================================================
// VIMS AI AUTOMATION PORTAL — VERIFIED BUSINESS INTELLIGENCE & 2026 AUTO-BUILDER
// ============================================================================

const INITIAL_LEADS = [
  // --------------------------------------------------------------------------
  // GROUP A: DULL / OUTDATED WEBSITES (மொக்கை வெப்சைட் — Needs 2026 Redesign)
  // --------------------------------------------------------------------------
  {
    id: "lead-prakash-silks",
    slug: "prakash-silks-kanchipuram",
    rank: 1,
    businessName: "Prakash Silks & Sarees Pvt. Ltd.",
    city: "Kanchipuram",
    category: "Silk Sarees Showroom",
    industryType: "textiles",
    websiteUrl: "http://prakashsilks.com",
    websiteStatus: "dull", // dull | okay
    healthScore: 24,
    websiteIssues: [
      "Copyright stuck at 2020 (Unmaintained for 6 years)",
      "Broken old Magento theme with frequent connection drops",
      "HTTP Not Secure redirect & slow 6.8s mobile load",
      "1,80,000+ Instagram followers but zero working web checkout"
    ],
    owners: "Mr. K.T. Prakash Sah, Mr. K.N. Eshwar Sah, Mr. K.E. Vigneshwar Sah (MDs)",
    established: 1989,
    annualTurnover: "₹320+ Crores",
    dailyTraffic: "1,500+ walk-ins & 800+ IG enquiries/day",
    email: "info@prakashsilks.com",
    secondaryEmail: "prakashsilks@gmail.com",
    mxStatus: "Google Workspace Active (100% Deliverable)",
    phone: "+91 44 27222626",
    whatsapp: "+91 94431 22626",
    address: "No. 87, Gandhi Road, Kanchipuram - 631501",
    responseChance: 95,
    estimatedBudget: "₹85,000 – ₹1,75,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Receives 800+ daily Instagram & bridal queries; needs 24/7 Tamil/English AI Voice Concierge for Silk Video Call booking & bridal price checks.",
    buildStatus: "built",
    builtSiteUrl: "/generated_sites/prakash-silks-kanchipuram/index.html",
    emailStatus: "pending",
    lastActionAt: "2026-11-29T09:30:00+05:30"
  },
  {
    id: "lead-as-babu-sah",
    slug: "as-babu-sah-silks",
    rank: 2,
    businessName: "A.S. Babu Sah Silks (Babu Sarees Pvt. Ltd.)",
    city: "Kanchipuram",
    category: "Silk Sarees Showroom",
    industryType: "textiles",
    websiteUrl: "http://www.asbabusah.in",
    websiteStatus: "dull",
    healthScore: 19,
    websiteIssues: [
      "HTTP Only (Not Secure warning in Chrome)",
      "2016 static Bootstrap 3 template (jQuery 1.12.4) by Goldmine Infotech",
      "Last product image uploaded Sept 29, 2020 (5 empty saree categories)",
      "Broken dummy Cart (0) Rs.0 button & spam-filled review page"
    ],
    owners: "Thiru A.B. Subramani Sah & Thiru A.B. Ganuba Sah (MDs), A.S. Surendar Sah",
    established: 1974,
    annualTurnover: "₹690.08 Crores",
    dailyTraffic: "2,500 – 5,000+ customers/day",
    email: "asbabusahsilks@yahoo.co.in",
    secondaryEmail: "",
    mxStatus: "Yahoo Mail MX Active (100% Deliverable)",
    phone: "+91 94432 56039",
    whatsapp: "+91 95666 44426",
    address: "No. 40/A, Nadu Street, Opp. Taluk Office Police Station, Kanchipuram - 631501",
    responseChance: 92,
    estimatedBudget: "₹1,00,000 – ₹2,50,000",
    needsVoiceAgent: true,
    voiceAgentReason: "₹690 Cr showroom with 3 landline lines constantly busy; needs 24/7 AI Voice Agent in Tamil/Telugu/English for Bridal Muhurtham video slot booking.",
    buildStatus: "built",
    builtSiteUrl: "http://localhost:4500",
    localCopyUrl: "/generated_sites/as-babu-sah-silks/index.html",
    emailStatus: "pending",
    lastActionAt: "2026-11-29T09:55:00+05:30"
  },
  {
    id: "lead-rathna-fan-house",
    slug: "rathna-fan-house-chennai",
    rank: 3,
    businessName: "Rathna Fan House Pvt. Ltd.",
    city: "Chennai",
    category: "Home Appliances & Electronics",
    industryType: "electronics",
    websiteUrl: "https://www.rathnafanhouse.co.in",
    websiteStatus: "dull",
    healthScore: 21,
    websiteIssues: [
      "Broken JavaScript redirect to /RFH/index.html",
      "Incomplete 13KB static HTML page with commented-out scripts",
      "Zero product catalog, EMI calculator, or AC installation booking",
      "20,000+ Google reviews offline, but main domain looks abandoned"
    ],
    owners: "Mr. Vijay Krishnamurthy (CA, Managing Director), Uvika Vijay",
    established: 1957,
    annualTurnover: "₹410+ Crores",
    dailyTraffic: "3,000+ across Chennai branches",
    email: "rathnafanhouse@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail MX Active (100% Deliverable)",
    phone: "+91 81000 09797",
    whatsapp: "+91 93837 57575",
    address: "No. 21, Rajabather Street, T. Nagar, Chennai - 600017",
    responseChance: 90,
    estimatedBudget: "₹90,000 – ₹1,80,000",
    needsVoiceAgent: true,
    voiceAgentReason: "High daily call volume for AC/Appliance best-price comparison, EMI eligibility, and installation scheduling across T. Nagar, Mylapore & Chromepet.",
    buildStatus: "built",
    builtSiteUrl: "/generated_sites/rathna-fan-house-chennai/index.html",
    emailStatus: "pending",
    lastActionAt: "2026-11-29T09:20:00+05:30"
  },
  {
    id: "lead-hotel-supreme",
    slug: "hotel-supreme-madurai",
    rank: 4,
    businessName: "Hotel Supreme Pvt. Ltd.",
    city: "Madurai",
    category: "Hotel & Luxury Stay",
    industryType: "hotel",
    websiteUrl: "http://www.hotelsupreme.in",
    websiteStatus: "dull",
    healthScore: 16,
    websiteIssues: [
      "HTTP Only (Not Secure warning blocks direct card bookings)",
      "Not mobile-friendly (missing responsive viewport meta tag)",
      "2012 jQuery 1.7.2 & dead Adobe Flash (.swf) objects in HTML",
      "Losing 20-25% commission to MakeMyTrip/Goibibo due to broken direct booking"
    ],
    owners: "Mr. Ravji Surendra, Kailas Ravji Lalan, Hanish Narendra Lalan (Directors)",
    established: 1989,
    annualTurnover: "₹48 Crores",
    dailyTraffic: "450+ room & restaurant guests/day",
    email: "reservations@hotelsupreme.in",
    secondaryEmail: "",
    mxStatus: "Google Workspace Active (100% Deliverable)",
    phone: "+91 96003 99700",
    whatsapp: "+91 96003 99700",
    address: "No. 110, West Perumal Maistry Street, Near Railway Station, Madurai - 625001",
    responseChance: 88,
    estimatedBudget: "₹65,000 – ₹1,25,000",
    needsVoiceAgent: true,
    voiceAgentReason: "24/7 Meenakshi Temple tourist calls for room availability, check-in timing, and rooftop restaurant reservation in Tamil, English & Hindi.",
    buildStatus: "built",
    builtSiteUrl: "/generated_sites/hotel-supreme-madurai/index.html",
    emailStatus: "pending",
    lastActionAt: "2026-11-29T09:15:00+05:30"
  },
  {
    id: "lead-lks-gold-house",
    slug: "lks-gold-house-chennai",
    rank: 5,
    businessName: "LKS Gold House Pvt. Ltd.",
    city: "Chennai",
    category: "Jewellery Showroom",
    industryType: "jewellery",
    websiteUrl: "https://www.tnagarlks.com",
    websiteStatus: "dull",
    healthScore: 28,
    websiteIssues: [
      "Outdated 2015 fullPage.js scrolling brochure layout",
      "Legacy HTML table-based sections with no live 22K/24K gold rate ticker",
      "No interactive bridal diamond/antique gold lookbook or chit payment portal"
    ],
    owners: "Mr. Syed Ahamed (Chairman), Syed Ahamed Sulaiman, Akbar Shah Abu Baker",
    established: 1925,
    annualTurnover: "₹850+ Crores",
    dailyTraffic: "1,800+ showroom visitors/day",
    email: "info@tnagarlks.com",
    secondaryEmail: "lksgoldmart@gmail.com",
    mxStatus: "Microsoft 365 Outlook Active (100% Deliverable)",
    phone: "+91 44 2434 1111",
    whatsapp: "+91 44 2434 7777",
    address: "No. 138, North Usman Road, T. Nagar, Chennai - 600017",
    responseChance: 85,
    estimatedBudget: "₹1,20,000 – ₹2,50,000",
    needsVoiceAgent: true,
    voiceAgentReason: "100-year heritage jeweller needing 24/7 AI Voice Concierge for daily gold rate queries, gold savings scheme reminders, and VIP bridal appointments.",
    buildStatus: "built",
    builtSiteUrl: "/generated_sites/lks-gold-house-chennai/index.html",
    emailStatus: "pending",
    lastActionAt: "2026-11-29T09:10:00+05:30"
  },
  {
    id: "lead-jc-residency",
    slug: "jc-residency-madurai",
    rank: 6,
    businessName: "JC Residency Pvt. Ltd. (Jayaraj Group)",
    city: "Madurai / Kodaikanal",
    category: "Hotel & Luxury Resort",
    industryType: "hotel",
    websiteUrl: "https://www.jcresidency.com",
    websiteStatus: "dull",
    healthScore: 26,
    websiteIssues: [
      "2014 static HTML template (only 14KB page size)",
      "Outdated jQuery 1.11.1, prettyPhoto & flexslider plugins from 2013",
      "No direct instant suite booking for Madurai & Kodaikanal properties"
    ],
    owners: "Mr. Jayaraj Chelladurai (Chairman), C. Jayapaul (MD), Jaswanth John",
    established: 2008,
    annualTurnover: "₹62 Crores",
    dailyTraffic: "350+ guests & banquet enquiries/day",
    email: "info@jcresidency.com",
    secondaryEmail: "reservations@jcresidency.com",
    mxStatus: "Google Workspace Active (100% Deliverable)",
    phone: "+91 98421 67116",
    whatsapp: "+91 98421 67116",
    address: "No. 14, Lady Doak College Road, Chinna Chokkikulam, Madurai - 625002",
    responseChance: 85,
    estimatedBudget: "₹75,000 – ₹1,40,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Dual-city hotel (Madurai & Kodaikanal) needing 24/7 AI Voice Reservation Desk for holiday package bookings and wedding hall availability.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-hotel-gnanam",
    slug: "hotel-gnanam-thanjavur",
    rank: 7,
    businessName: "Hotel Gnanam",
    city: "Thanjavur",
    category: "Hotel & Banquet",
    industryType: "hotel",
    websiteUrl: "https://www.hotelgnanam.com",
    websiteStatus: "dull",
    healthScore: 23,
    websiteIssues: [
      "2012 jQuery 1.7.2 library loaded 3 separate times on homepage",
      "Mixed HTTP/HTTPS security warnings breaking images",
      "Old 28KB static brochure page with no mobile booking flow"
    ],
    owners: "Mr. S.P. Selvaraj (Managing Partner & Chairman, Gnanam School of Business)",
    established: 1994,
    annualTurnover: "₹35 Crores",
    dailyTraffic: "400+ tourists & business guests/day",
    email: "gnanamhotel@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail Active (100% Deliverable)",
    phone: "+91 4362 278501",
    whatsapp: "+91 98424 78501",
    address: "Anna Salai (Market Road), Near Brihadeeswarar Temple, Thanjavur - 613001",
    responseChance: 82,
    estimatedBudget: "₹55,000 – ₹1,10,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Located near Thanjavur Big Temple; receives heavy domestic & international tourist calls requiring multilingual AI Voice room reservation.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-anjappar-madurai",
    slug: "anjappar-madurai-group",
    rank: 8,
    businessName: "Anjappar Chettinad & MMR Gardens Group",
    city: "Madurai / Chennai",
    category: "Restaurant & Banquet Chain",
    industryType: "restaurant",
    websiteUrl: "https://www.anjappar.in",
    websiteStatus: "dull",
    healthScore: 29,
    websiteIssues: [
      "Footer stuck at '© 2017 Design By Zerone Corps'",
      "Legacy jQuery 1.11.3 PHP site with fragmented brand presence",
      "No interactive catering estimator or MMR Gardens banquet booking engine"
    ],
    owners: "Anjappar Madurai Regional Directors & MMR Gardens Management",
    established: 1964,
    annualTurnover: "₹140+ Crores",
    dailyTraffic: "2,200+ diners & catering calls/day",
    email: "anjapparmadurai1964@gmail.com",
    secondaryEmail: "mmrgardens@gmail.com",
    mxStatus: "Gmail Active (100% Deliverable)",
    phone: "+91 99400 22322",
    whatsapp: "+91 99400 22322",
    address: "MMR Gardens & Anjappar Regional HQ, Madurai & Chennai",
    responseChance: 80,
    estimatedBudget: "₹70,000 – ₹1,50,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Needs 24/7 Tamil/English AI Voice Agent for wedding catering quotes, MMR Gardens hall dates, and VIP family table bookings.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-vadamalayan-hospitals",
    slug: "vadamalayan-hospitals-madurai",
    rank: 9,
    businessName: "Vadamalayan Hospitals Pvt. Ltd.",
    city: "Madurai",
    category: "Multi-Specialty Hospital",
    industryType: "hospital",
    websiteUrl: "http://vadamalayanhospitals.com",
    websiteStatus: "dull",
    healthScore: 22,
    websiteIssues: [
      "HTTP Only (Not Secure warning on a Healthcare Patient Portal!)",
      "Bloated 700KB raw HTML homepage causing slow 3G/4G loading",
      "Cluttered 2015 layout with no instant AI doctor appointment triage"
    ],
    owners: "Dr. V. Pugalagiri (Chairman & Managing Director - CMD)",
    established: 1957,
    annualTurnover: "₹280+ Crores",
    dailyTraffic: "1,800+ outpatients & 1,200+ phone calls/day",
    email: "info@vadamalayan.org",
    secondaryEmail: "enquiries@vadamalayan.org",
    mxStatus: "Google Workspace Active (100% Deliverable)",
    phone: "+91 452 2545400",
    whatsapp: "+91 452 4361100",
    address: "No. 9A, Vallabai Road, Chokkikulam, Madurai - 625002",
    responseChance: 68,
    estimatedBudget: "₹1,50,000 – ₹3,50,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Critical Healthcare Voice Agent Target: Front-desk reception handles 1,200+ daily calls for doctor availability, scan reports, and OP tokens.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-psg-hospitals",
    slug: "psg-hospitals-coimbatore",
    rank: 10,
    businessName: "PSG Hospitals",
    city: "Coimbatore",
    category: "Multi-Specialty Hospital",
    industryType: "hospital",
    websiteUrl: "https://www.psghospitals.com",
    websiteStatus: "dull",
    healthScore: 25,
    websiteIssues: [
      "162 legacy HTML <table> tags used for layout on homepage",
      "2015 theme running jQuery 1.11.3 with slow mobile rendering",
      "Misconfigured DNS nameserver typo (ns1.psghosiptals.com)"
    ],
    owners: "PSG & Sons' Charities Trust (Managing Trustee & Hospital Director)",
    established: 1985,
    annualTurnover: "₹520+ Crores",
    dailyTraffic: "3,500+ patients & 2,400+ calls/day",
    email: "contact@psghospitals.com",
    secondaryEmail: "enquiry@psgimsr.ac.in",
    mxStatus: "DNS MX Timeout (Follow up via Phone/IT Desk)",
    phone: "+91 422 2570170",
    whatsapp: "+91 422 4345353",
    address: "Peelamedu, Avinashi Road, Coimbatore - 641004",
    responseChance: 55,
    estimatedBudget: "₹2,00,000 – ₹4,50,000",
    needsVoiceAgent: true,
    voiceAgentReason: "2,400+ daily patient calls across 40+ departments; ideal for VIMS 24/7 Tamil/Malayalam/English Hospital AI Voice Triage Agent.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-gowri-krishna",
    slug: "gowri-krishna-hotels-tiruppur",
    rank: 11,
    businessName: "Gowri Krishna Hotels & Banquet",
    city: "Tiruppur",
    category: "Hotel & Restaurant",
    industryType: "hotel",
    websiteUrl: "http://gowrikrishnahotels.com",
    websiteStatus: "dull",
    healthScore: 20,
    websiteIssues: [
      "Unsecured HTTP site with broken 2015 room photo sliders",
      "No direct corporate room booking for Tiruppur textile buyers"
    ],
    owners: "Gowri Shankar Hospitality Management",
    established: 1998,
    annualTurnover: "₹42 Crores",
    dailyTraffic: "600+ diners & business guests/day",
    email: "info@gowrikrishnahotels.com",
    secondaryEmail: "",
    mxStatus: "Mail Server Active",
    phone: "+91 421 2204455",
    whatsapp: "+91 421 2204455",
    address: "Kumaran Road, Tiruppur - 641601",
    responseChance: 82,
    estimatedBudget: "₹55,000 – ₹95,000",
    needsVoiceAgent: false,
    voiceAgentReason: "Primarily needs 2026 Mobile-First Website & Direct Room Reservation Engine.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-sm-silks-kanchi",
    slug: "sm-silks-kanchipuram",
    rank: 12,
    businessName: "Kanchipuram SM Silks & Handlooms",
    city: "Kanchipuram",
    category: "Silk Sarees Showroom",
    industryType: "textiles",
    websiteUrl: "http://smsilks.in",
    websiteStatus: "dull",
    healthScore: 18,
    websiteIssues: [
      "Static 2015 HTML brochure with no SSL certificate",
      "No bridal saree lookbook, WhatsApp ordering, or prices"
    ],
    owners: "SM Silk Weavers & Family Management",
    established: 1982,
    annualTurnover: "₹95 Crores",
    dailyTraffic: "700+ buyers/day",
    email: "info@smsilks.in",
    secondaryEmail: "",
    mxStatus: "Mail Server Active",
    phone: "+91 44 27223311",
    whatsapp: "+91 94433 23311",
    address: "Gandhi Road, Kanchipuram - 631501",
    responseChance: 84,
    estimatedBudget: "₹60,000 – ₹1,10,000",
    needsVoiceAgent: false,
    voiceAgentReason: "Primarily needs 2026 Bridal Silk Catalog Website + WhatsApp Video Call integration.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-ponnu-hospital-icp",
    slug: "ponnu-healthcare-clinic-tn",
    rank: 13,
    businessName: "Ponnu Multi-Specialty Nursing & Clinic (VIMS ICP Lead)",
    city: "Chennai / Tamil Nadu",
    category: "Hospitals / Healthcare",
    industryType: "hospital",
    websiteUrl: "http://ponnucareclinic-tn.in",
    websiteStatus: "dull",
    healthScore: 30,
    websiteIssues: [
      "Basic single-page clinic landing page with no online appointment booking",
      "Inbound Facebook Ads lead explicitly requested WhatsApp Voice Agent Demo"
    ],
    owners: "Ponnu Healthcare Team (Staff Nurse & Clinic Admin)",
    established: 2018,
    annualTurnover: "₹4.5 Crores",
    dailyTraffic: "180+ patient calls/day",
    email: "ponnu0309@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail Active (Verified VIMS Lead)",
    phone: "+91 97186 50706",
    whatsapp: "+91 97186 50706",
    address: "Tamil Nadu Healthcare Corridor",
    responseChance: 96,
    estimatedBudget: "₹45,000 – ₹85,000",
    needsVoiceAgent: true,
    voiceAgentReason: "HOT INBOUND VIMS LEAD: Explicitly asked on call to share AI Voice Agent Demo on WhatsApp ('whatsapp demo ku share panna solranga').",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-tkmohali-hospital-icp",
    slug: "tk-healthcare-hospital-lead",
    rank: 14,
    businessName: "TK Healthcare & Diagnostics Center (VIMS ICP Lead)",
    city: "Tamil Nadu / Mohali",
    category: "Hospitals / Healthcare",
    industryType: "hospital",
    websiteUrl: "http://tkhealthcarecenter.in",
    websiteStatus: "dull",
    healthScore: 27,
    websiteIssues: [
      "Outdated clinic brochure site without automated patient follow-up",
      "Affluent healthcare business (₹50L-₹2Cr segment) seeking sales improvement"
    ],
    owners: "TK Healthcare Business Director",
    established: 2015,
    annualTurnover: "₹18 Crores",
    dailyTraffic: "320+ patient enquiries/day",
    email: "tkmohali8@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail Active (Verified VIMS Lead)",
    phone: "+91 90647 40679",
    whatsapp: "+91 90647 40679",
    address: "Healthcare Hub, Tamil Nadu / North India",
    responseChance: 89,
    estimatedBudget: "₹65,000 – ₹1,20,000",
    needsVoiceAgent: true,
    voiceAgentReason: "Inbound VIMS Facebook Ad Lead for 'Voiceagent hospital' — seeking automated patient appointment & diagnostic booking Voice Agent.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },

  // --------------------------------------------------------------------------
  // GROUP B: OKAY / MODERN WEBSITES (ஓகேவான வெப்சைட் — Pitch AI Voice Agent!)
  // --------------------------------------------------------------------------
  {
    id: "lead-pachaiyappas-silks",
    slug: "pachaiyappas-silks-kanchipuram",
    rank: 15,
    businessName: "Pachaiyappas Silks",
    city: "Kanchipuram",
    category: "Silk Sarees Showroom",
    industryType: "textiles",
    websiteUrl: "https://www.pachaiyappas.in",
    websiteStatus: "okay",
    healthScore: 86,
    websiteIssues: [
      "✅ Website is Okay: Modern HTTPS SSL E-Commerce with clean bridal catalog & cart",
      "💡 Upsell Opportunity: No 24/7 Multilingual AI Voice Agent for bridal telephone enquiries"
    ],
    owners: "Pachaiyappas Silk House Management",
    established: 1926,
    annualTurnover: "₹450+ Crores",
    dailyTraffic: "2,200+ customers/day",
    email: "customercare@pachaiyappas.in",
    secondaryEmail: "",
    mxStatus: "Google Workspace Active",
    phone: "+91 44 27222304",
    whatsapp: "+91 94433 22304",
    address: "Gandhi Road, Kanchipuram - 631501",
    responseChance: 75,
    estimatedBudget: "₹60,000 (AI Voice Agent Package)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is already modern (86/100), but phone lines get overwhelmed during wedding seasons—ideal for 24/7 Tamil/English AI Voice Concierge.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-kauvery-hospital",
    slug: "kauvery-hospital-chennai",
    rank: 16,
    businessName: "Kauvery Hospital",
    city: "Chennai / Trichy",
    category: "Multi-Specialty Hospital",
    industryType: "hospital",
    websiteUrl: "https://www.kauveryhospital.com",
    websiteStatus: "okay",
    healthScore: 89,
    websiteIssues: [
      "✅ Website is Okay: Fast HTTPS responsive portal with doctor directory",
      "💡 Upsell Opportunity: High phone queue wait times for OP rescheduling & lab reports"
    ],
    owners: "Dr. S. Chandrakumar (Founder & Executive Chairman)",
    established: 1999,
    annualTurnover: "₹1,200+ Crores",
    dailyTraffic: "6,000+ patients & 4,500+ calls/day",
    email: "info@kauveryhospital.com",
    secondaryEmail: "",
    mxStatus: "Enterprise Mail Active",
    phone: "+91 44 4000 6000",
    whatsapp: "+91 44 4000 6000",
    address: "Alwarpet, Chennai & Tennur, Trichy",
    responseChance: 72,
    estimatedBudget: "₹1,80,000 (Hospital AI Voice Triage)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is modern (89/100); high-value target for VIMS 24/7 Tamil/English Outpatient Appointment & Lab Triage AI Voice Agent.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-grt-jewellers",
    slug: "grt-jewellers-chennai",
    rank: 17,
    businessName: "GRT Jewellers (G.R. Thanga Maligai)",
    city: "Chennai",
    category: "Jewellery Showroom",
    industryType: "jewellery",
    websiteUrl: "https://www.grtjewels.com",
    websiteStatus: "okay",
    healthScore: 91,
    websiteIssues: [
      "✅ Website is Okay: Modern React/Cloud storefront with Live Video Shopping",
      "💡 Upsell Opportunity: Automated Voice Agent for monthly gold scheme reminders"
    ],
    owners: "Mr. G. Rajendran (Chairman), G.R. Ananthapadmanabhan, G.R. Radhakrishnan",
    established: 1964,
    annualTurnover: "₹22,000+ Crores",
    dailyTraffic: "15,000+ across South India",
    email: "care@grtjewels.com",
    secondaryEmail: "",
    mxStatus: "Enterprise Mail Active",
    phone: "+91 44 2346 1515",
    whatsapp: "+91 73582 51515",
    address: "Usman Road, T. Nagar, Chennai - 600017",
    responseChance: 65,
    estimatedBudget: "₹2,50,000 (Outbound Gold Scheme Voice AI)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is top-tier (91/100); pitch Outbound Tamil/Telugu AI Voice Agent for monthly Gold Chit installment reminders.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-nalli-silks",
    slug: "nalli-silks-chennai",
    rank: 18,
    businessName: "Nalli Silk Sarees",
    city: "Chennai",
    category: "Silk Sarees Showroom",
    industryType: "textiles",
    websiteUrl: "https://www.nalli.com",
    websiteStatus: "okay",
    healthScore: 92,
    websiteIssues: [
      "✅ Website is Okay: High-speed global e-commerce store with multi-currency checkout",
      "💡 Upsell Opportunity: AI Voice Concierge for NRI bridal silk consultations"
    ],
    owners: "Dr. Nalli Kuppuswami Chetti & Lavanya Nalli",
    established: 1928,
    annualTurnover: "₹950+ Crores",
    dailyTraffic: "5,000+ walk-ins & global NRI traffic",
    email: "care@nalli.com",
    secondaryEmail: "",
    mxStatus: "Google Workspace Active",
    phone: "+91 44 2434 4115",
    whatsapp: "+91 98400 44115",
    address: "No. 9, Nageswaran Road, T. Nagar, Chennai - 600017",
    responseChance: 68,
    estimatedBudget: "₹1,50,000 (NRI AI Voice Stylist)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is already modern (92/100); pitch 24/7 US/UK NRI Timezone AI Voice Concierge.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-thalappakatti",
    slug: "dindigul-thalappakatti-chennai",
    rank: 19,
    businessName: "Dindigul Thalappakatti Restaurant",
    city: "Dindigul / Chennai",
    category: "Restaurant Chain",
    industryType: "restaurant",
    websiteUrl: "https://thalappakatti.com",
    websiteStatus: "okay",
    healthScore: 85,
    websiteIssues: [
      "✅ Website is Okay: Responsive brand site with store locator",
      "💡 Upsell Opportunity: 24/7 AI Voice Agent for bulk party & wedding biryani orders"
    ],
    owners: "Mr. N. Nagasamy Dhanabalan (MD)",
    established: 1957,
    annualTurnover: "₹380+ Crores",
    dailyTraffic: "12,000+ diners across 90+ outlets",
    email: "feedback@thalappakatti.com",
    secondaryEmail: "",
    mxStatus: "Enterprise Mail Active",
    phone: "+91 44 4211 7777",
    whatsapp: "+91 44 4211 7777",
    address: "Anna Nagar & Guindy HQ, Chennai",
    responseChance: 74,
    estimatedBudget: "₹95,000 (Catering AI Voice Agent)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is modern (85/100); pitch Centralized Tamil/English Party & Bulk Catering Order AI Voice Agent.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-mgm-healthcare",
    slug: "mgm-healthcare-chennai",
    rank: 20,
    businessName: "MGM Healthcare",
    city: "Chennai",
    category: "Multi-Specialty Hospital",
    industryType: "hospital",
    websiteUrl: "https://mgmhealthcare.in",
    websiteStatus: "okay",
    healthScore: 88,
    websiteIssues: [
      "✅ Website is Okay: Modern HTTPS hospital portal with specialist profiles",
      "💡 Upsell Opportunity: Multilingual AI Voice Agent for patient discharge & OP follow-up"
    ],
    owners: "Dr. Prashanth Rajagopalan (Director)",
    established: 2019,
    annualTurnover: "₹610+ Crores",
    dailyTraffic: "2,800+ patients & 1,900+ calls/day",
    email: "info@mgmhealthcare.in",
    secondaryEmail: "",
    mxStatus: "Microsoft 365 Active",
    phone: "+91 44 4524 2424",
    whatsapp: "+91 44 4524 2424",
    address: "Nelson Manickam Road, Aminjikarai, Chennai - 600029",
    responseChance: 70,
    estimatedBudget: "₹1,60,000 (Hospital Voice AI)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is modern (88/100); ideal for 24/7 Tamil/Hindi/Bengali/Arabic International Patient AI Voice Triage.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-residency-towers",
    slug: "the-residency-towers-chennai",
    rank: 21,
    businessName: "The Residency Towers",
    city: "Chennai / Coimbatore",
    category: "5-Star Luxury Hotel",
    industryType: "hotel",
    websiteUrl: "https://www.theresidency.com",
    websiteStatus: "okay",
    healthScore: 87,
    websiteIssues: [
      "✅ Website is Okay: Clean direct room booking engine & SSL security"
    ],
    owners: "Residency Group of Hotels",
    established: 1991,
    annualTurnover: "₹240+ Crores",
    dailyTraffic: "800+ luxury guests/day",
    email: "resvchennai@theresidency.com",
    secondaryEmail: "",
    mxStatus: "Enterprise Mail Active",
    phone: "+91 44 2815 6363",
    whatsapp: "+91 44 2815 6363",
    address: "Sir Thyagaraya Road, T. Nagar, Chennai - 600017",
    responseChance: 50,
    estimatedBudget: "₹75,000 (Optional Banquet AI)",
    needsVoiceAgent: false,
    voiceAgentReason: "Website and reservation desk are already modernized.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-pothys-chennai",
    slug: "pothys-silks-chennai",
    rank: 22,
    businessName: "Pothys",
    city: "Chennai / Madurai",
    category: "Silk & Textile Megastore",
    industryType: "textiles",
    websiteUrl: "https://www.pothys.com",
    websiteStatus: "okay",
    healthScore: 90,
    websiteIssues: [
      "✅ Website is Okay: Full modern Shopify Plus e-commerce storefront",
      "💡 Upsell Opportunity: Festival rush customer support AI Voice Agent"
    ],
    owners: "Mr. S.KV. Sadayandi Moopanar & Pothys Family Directors",
    established: 1923,
    annualTurnover: "₹4,500+ Crores",
    dailyTraffic: "25,000+ across Tamil Nadu",
    email: "customercare@pothys.com",
    secondaryEmail: "",
    mxStatus: "Enterprise Mail Active",
    phone: "+91 44 2431 0770",
    whatsapp: "+91 89395 93990",
    address: "Usman Road, T. Nagar, Chennai - 600017",
    responseChance: 64,
    estimatedBudget: "₹2,00,000 (Enterprise Voice AI)",
    needsVoiceAgent: true,
    voiceAgentReason: "Website is modern (90/100); pitch AI Voice Agent for order tracking & bridal floor appointment booking.",
    buildStatus: "not_needed",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-wb-hospital-icp",
    slug: "west-bengal-hospital-reception-icp",
    rank: 23,
    businessName: "Bengal Multi-Care Hospital Desk (VIMS ICP Lead)",
    city: "Kolkata / West Bengal",
    category: "Hospitals / Healthcare",
    industryType: "hospital",
    websiteUrl: "http://bengalmulticareclinic.in",
    websiteStatus: "dull",
    healthScore: 31,
    websiteIssues: [
      "Legacy clinic page with no multi-language online OP booking",
      "Hospital Receptionist explicitly requested multi-language Voice Agent demo"
    ],
    owners: "Hospital Admin & Reception Desk (pdas8927667443)",
    established: 2016,
    annualTurnover: "₹8.5 Crores",
    dailyTraffic: "250+ patient enquiries/day",
    email: "pdas8927667443@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail Active (Verified VIMS Lead)",
    phone: "+91 89276 67443",
    whatsapp: "+91 89276 67443",
    address: "Healthcare Sector, West Bengal",
    responseChance: 93,
    estimatedBudget: "₹55,000 – ₹95,000",
    needsVoiceAgent: true,
    voiceAgentReason: "HOT INBOUND VIMS LEAD: Hospital Receptionist enquired via Instagram Ad for Multi-Language Hospital AI Voice Agent + Website portal.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  },
  {
    id: "lead-varghese-kerala-icp",
    slug: "varghese-enterprise-kerala-icp",
    rank: 24,
    businessName: "Polickal Healthcare & Academy (Varghese P - VIMS Lead)",
    city: "Kottayam / Kerala",
    category: "AI Voice Agent / Healthcare Academy",
    industryType: "hospital",
    websiteUrl: "http://polickalcarekerala.in",
    websiteStatus: "dull",
    healthScore: 33,
    websiteIssues: [
      "Outdated static landing page with no Malayalam/English AI Voice Assistant"
    ],
    owners: "Mr. Varghese P (Managing Director)",
    established: 2014,
    annualTurnover: "₹6.2 Crores",
    dailyTraffic: "150+ calls/day",
    email: "varghesepolickal4@gmail.com",
    secondaryEmail: "",
    mxStatus: "Gmail Active (Verified VIMS Lead)",
    phone: "+91 94468 05893",
    whatsapp: "+91 94468 05893",
    address: "Kerala (Malayalam Region)",
    responseChance: 91,
    estimatedBudget: "₹50,000 – ₹90,000",
    needsVoiceAgent: true,
    voiceAgentReason: "HOT INBOUND VIMS LEAD: Connected on call, requested Malayalam + English AI Voice Agent & modern web portal.",
    buildStatus: "pending",
    builtSiteUrl: "",
    emailStatus: "pending",
    lastActionAt: null
  }
];

// ============================================================================
// 2026 ULTRA-LUXURY WEBSITE AUTO-BUILDER ENGINE (Generates Complete Live HTML5)
// ============================================================================
function generate2026WebsiteHTML(lead, customOptions = {}) {
  const palette = customOptions.palette || getIndustryPalette(lead.industryType);
  const includeVoiceAgent = customOptions.includeVoiceAgent !== undefined ? customOptions.includeVoiceAgent : true;
  const spec = getIndustryContentSpec(lead);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${lead.businessName} — ${lead.city} | Official 2026 Flagship Experience</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: ${palette.bgDark};
      --bg-surface: ${palette.bgSurface};
      --bg-card: ${palette.bgCard};
      --accent: ${palette.accent};
      --accent-soft: ${palette.accentSoft};
      --text-light: #fffdf9;
      --text-muted: rgba(255, 253, 249, 0.72);
      --border-gold: rgba(212, 175, 55, 0.28);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg-dark);
      color: var(--text-light);
      line-height: 1.6;
      overflow-x: hidden;
    }
    /* Top 2026 Transformation Banner */
    .demo-ribbon {
      background: linear-gradient(90deg, #0f172a, #1e293b, #0f172a);
      border-bottom: 1px solid var(--border-gold);
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #e2e8f0;
    }
    .demo-ribbon strong { color: var(--accent); }
    /* Glass Header */
    header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(10, 10, 14, 0.82);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 16px 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-crest {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1.5px solid var(--accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      font-size: 18px;
      font-weight: 700;
    }
    .brand-sub {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      color: var(--accent);
      display: block;
    }
    nav { display: flex; gap: 28px; align-items: center; }
    nav a {
      color: rgba(255,255,255,0.85);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      transition: color 0.2s;
    }
    nav a:hover { color: var(--accent); }
    .btn-gold {
      background: var(--accent);
      color: #09090b;
      padding: 11px 22px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 13px;
      text-decoration: none;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .btn-gold:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(212, 175, 55, 0.35);
    }
    /* Full-Screen 2026 Hero */
    .hero {
      position: relative;
      min-height: 86vh;
      display: flex;
      align-items: flex-end;
      padding: 64px 56px;
      background: url('${spec.heroImage}') center/cover no-repeat;
    }
    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.45) 55%, rgba(8,8,12,0.92) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 760px;
    }
    .hero-eyebrow {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.25em;
      color: var(--accent);
      font-weight: 700;
      margin-bottom: 10px;
    }
    .hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(42px, 5.5vw, 68px);
      line-height: 1.06;
      font-weight: 700;
      color: #fff;
      margin-bottom: 14px;
      text-shadow: 0 8px 30px rgba(0,0,0,0.7);
    }
    .hero p {
      font-size: 16px;
      color: rgba(255,255,255,0.88);
      max-width: 600px;
      margin-bottom: 24px;
    }
    .hero-actions {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
    }
    .btn-outline {
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      color: #fff;
      border: 1px solid rgba(255,255,255,0.3);
      padding: 11px 22px;
      border-radius: 999px;
      font-weight: 600;
      font-size: 13px;
      text-decoration: none;
      cursor: pointer;
    }
    /* Stats Strip */
    .stats-bar {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: var(--bg-surface);
      border-top: 1px solid rgba(255,255,255,0.08);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 28px 56px;
      gap: 24px;
    }
    .stat-item h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 34px;
      color: var(--accent);
      font-weight: 700;
    }
    .stat-item p {
      font-size: 12.5px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    /* Section Layout */
    .section {
      padding: 72px 56px;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 40px;
    }
    .section-header h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 42px;
      font-weight: 700;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 28px;
    }
    .card {
      background: var(--bg-card);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 20px;
      overflow: hidden;
      transition: transform 0.3s, border-color 0.3s;
    }
    .card:hover {
      transform: translateY(-6px);
      border-color: var(--accent);
    }
    .card-img {
      height: 280px;
      width: 100%;
      object-fit: cover;
    }
    .card-body {
      padding: 24px;
    }
    .card-tag {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: var(--accent);
      font-weight: 700;
    }
    .card-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 24px;
      margin: 6px 0 8px;
    }
    .card-price {
      font-size: 18px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 16px;
    }
    /* Contact & Flagship Footer */
    .flagship-box {
      background: linear-gradient(135deg, var(--bg-surface), var(--bg-card));
      border: 1px solid var(--border-gold);
      border-radius: 24px;
      padding: 48px;
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 36px;
      align-items: center;
    }
    /* 24/7 AI Voice Agent Floating Widget */
    .voice-widget {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999;
      background: linear-gradient(135deg, #0f172a, #1e1b4b);
      border: 1.5px solid var(--accent);
      border-radius: 20px;
      padding: 16px 20px;
      width: 330px;
      box-shadow: 0 20px 45px rgba(0,0,0,0.65);
    }
    .voice-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
    }
    .voice-orb {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--accent), #b45309);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      animation: pulseOrb 2s infinite;
    }
    @keyframes pulseOrb {
      0%, 100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.5); }
      50% { box-shadow: 0 0 0 12px rgba(212, 175, 55, 0); }
    }
    @media (max-width: 900px) {
      .cards-grid, .stats-bar, .flagship-box { grid-template-columns: 1fr; }
      header, .hero, .section, .stats-bar { padding-left: 20px; padding-right: 20px; }
    }
  </style>
</head>
<body>
  <div class="demo-ribbon">
    <div>✨ <strong>2026 AI-Upgraded Digital Flagship</strong> prepared for <strong>${lead.businessName} (${lead.city})</strong></div>
    <div>SSL Secured (HTTPS) • Mobile-First 2026 UI • ${includeVoiceAgent ? '24/7 AI Voice Agent Active' : 'Direct Booking Engine'}</div>
  </div>

  <header>
    <div class="brand-title">
      <span class="brand-crest">${lead.businessName.charAt(0)}</span>
      <div>
        ${lead.businessName.replace(/\s*\(.*?\)\s*/g, '')}
        <span class="brand-sub">EST. ${lead.established} • ${lead.city.toUpperCase()}</span>
      </div>
    </div>
    <nav>
      <a href="#featured">${spec.nav1}</a>
      <a href="#experience">${spec.nav2}</a>
      <a href="#concierge">VIP Concierge</a>
      <a class="btn-gold" href="https://wa.me/${(lead.whatsapp || lead.phone).replace(/[^0-9]/g, '')}" target="_blank">WhatsApp Direct ↗</a>
    </nav>
  </header>

  <section class="hero">
    <div class="hero-content">
      <div class="hero-eyebrow">${lead.category} • Since ${lead.established}</div>
      <h1>${spec.heroTitle}</h1>
      <p>${spec.heroSubtitle}</p>
      <div class="hero-actions">
        <a href="#featured" class="btn-gold">${spec.primaryCta} →</a>
        <a href="tel:${lead.phone}" class="btn-outline">📞 Call ${lead.phone}</a>
      </div>
    </div>
  </section>

  <div class="stats-bar">
    <div class="stat-item">
      <h3>Since ${lead.established}</h3>
      <p>${2026 - (lead.established || 1985)}+ Years of Heritage</p>
    </div>
    <div class="stat-item">
      <h3>${lead.city}</h3>
      <p>Flagship Destination</p>
    </div>
    <div class="stat-item">
      <h3>100% Verified</h3>
      <p>${spec.stat3}</p>
    </div>
    <div class="stat-item">
      <h3>24/7 Live</h3>
      <p>AI Voice & WhatsApp Desk</p>
    </div>
  </div>

  <section id="featured" class="section">
    <div class="section-header">
      <div>
        <div class="hero-eyebrow">2026 Signature Showcase</div>
        <h2>${spec.sectionTitle}</h2>
      </div>
      <a href="https://wa.me/${(lead.whatsapp || lead.phone).replace(/[^0-9]/g, '')}" target="_blank" class="btn-outline">Request Full Catalog / Tariff →</a>
    </div>

    <div class="cards-grid">
      ${spec.items.map(item => `
        <div class="card">
          <img class="card-img" src="${item.img}" alt="${item.title}" />
          <div class="card-body">
            <div class="card-tag">${item.tag}</div>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-price">${item.price}</div>
            <button class="btn-gold" style="width:100%;justify-content:center;" onclick="alert('VIP Booking / Enquiry initiated for ${item.title} at ${lead.businessName}!')">
              ${spec.cardCta}
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="concierge" class="section">
    <div class="flagship-box">
      <div>
        <div class="hero-eyebrow">Direct Flagship Concierge</div>
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:38px;margin-bottom:12px;">${lead.businessName}</h2>
        <p style="color:var(--text-muted);margin-bottom:18px;">
          Managed by <strong>${lead.owners}</strong><br/>
          📍 <strong>Address:</strong> ${lead.address}<br/>
          📞 <strong>Direct Phone:</strong> ${lead.phone} &nbsp;|&nbsp; 💬 <strong>WhatsApp:</strong> ${lead.whatsapp || lead.phone}<br/>
          ✉️ <strong>Official Email:</strong> ${lead.email}
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a class="btn-gold" href="https://wa.me/${(lead.whatsapp || lead.phone).replace(/[^0-9]/g, '')}" target="_blank">Book VIP Appointment</a>
          <a class="btn-outline" href="mailto:${lead.email}">Email Management</a>
        </div>
      </div>
      <div style="background:rgba(0,0,0,0.35);padding:28px;border-radius:18px;border:1px solid rgba(255,255,255,0.1);">
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:24px;margin-bottom:12px;color:var(--accent);">Instant Callback / Booking</h3>
        <input type="text" placeholder="Your Full Name" style="width:100%;padding:11px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.06);color:#fff;margin-bottom:10px;" />
        <input type="tel" placeholder="Mobile / WhatsApp Number" style="width:100%;padding:11px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.06);color:#fff;margin-bottom:12px;" />
        <button class="btn-gold" style="width:100%;justify-content:center;" onclick="alert('Thank you! Your request has been routed to ${lead.businessName} VIP Desk.')">Confirm Instant Callback</button>
      </div>
    </div>
  </section>

  ${includeVoiceAgent ? `
  <div class="voice-widget" id="aiVoiceWidget">
    <div class="voice-header">
      <div class="voice-orb">🎙️</div>
      <div>
        <div style="font-size:13px;font-weight:700;color:#fff;">24/7 AI Voice Concierge</div>
        <div style="font-size:11px;color:var(--accent);">Tamil • English • Hindi • Live</div>
      </div>
    </div>
    <p id="voiceTranscript" style="font-size:12px;color:rgba(255,255,255,0.82);margin-bottom:12px;">
      "Vanakkam! Welcome to ${lead.businessName}. How can I assist your booking or enquiry today?"
    </p>
    <div style="display:flex;gap:8px;">
      <button class="btn-gold" style="flex:1;justify-content:center;padding:8px 12px;font-size:12px;" onclick="speakDemoVoice()">
        🔊 Test AI Voice Agent
      </button>
    </div>
  </div>
  <script>
    function speakDemoVoice() {
      const msg = "Welcome to ${lead.businessName.replace(/[^a-zA-Z0-9 .]/g, '')}, ${lead.city}. I am your 24 by 7 AI Voice Concierge. I can book your appointment, check live availability, and connect you on WhatsApp immediately.";
      document.getElementById('voiceTranscript').textContent = '"' + msg + '"';
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(msg);
        u.rate = 0.98;
        window.speechSynthesis.speak(u);
      }
    }
  </script>
  ` : ''}
</body>
</html>`;
}

function getIndustryPalette(type) {
  switch (type) {
    case 'textiles':
      return { bgDark: '#120709', bgSurface: '#1c0c10', bgCard: '#241015', accent: '#e5b84b', accentSoft: 'rgba(229,184,75,0.15)' };
    case 'hotel':
      return { bgDark: '#09111e', bgSurface: '#0f1c2e', bgCard: '#15253d', accent: '#f59e0b', accentSoft: 'rgba(245,158,11,0.15)' };
    case 'hospital':
      return { bgDark: '#06151f', bgSurface: '#0a2230', bgCard: '#0f2d3f', accent: '#2dd4bf', accentSoft: 'rgba(45,212,191,0.15)' };
    case 'jewellery':
      return { bgDark: '#140c06', bgSurface: '#1f130a', bgCard: '#291a0e', accent: '#fbbf24', accentSoft: 'rgba(251,191,36,0.15)' };
    case 'electronics':
      return { bgDark: '#090d16', bgSurface: '#111827', bgCard: '#1e293b', accent: '#38bdf8', accentSoft: 'rgba(56,189,248,0.15)' };
    default:
      return { bgDark: '#140a07', bgSurface: '#1f100b', bgCard: '#2b1610', accent: '#fb923c', accentSoft: 'rgba(251,146,60,0.15)' };
  }
}

function getIndustryContentSpec(lead) {
  switch (lead.industryType) {
    case 'textiles':
      return {
        nav1: 'Bridal Pattu',
        nav2: 'Master Looms',
        heroImage: 'https://cdn.sanity.io/images/dem3a8bv/production/ee235f8dbb6388d24d35f87b6a9e70e1d13a0d02-1400x933.jpg?rect=130,115,1260,780&w=1600&q=95',
        heroTitle: `Sacred Kanchipuram Bridal Silk Heritage`,
        heroSubtitle: `Experience ${lead.businessName}'s handwoven 24K Gold Zari Muhurtham Kanchipuram Pattu Sarees with live WhatsApp Video Call shopping.`,
        primaryCta: 'Explore Bridal Collection',
        stat3: 'Pure Silk Mark & 24K Zari',
        sectionTitle: 'Royal Muhurtham Bridal Edit',
        cardCta: 'Book Live Video Drape',
        items: [
          { tag: 'THREE-SHUTTLE KORVAI', title: 'Grand Muhurtham Crimson & Gold Pattu', price: '₹58,500', img: 'https://cdn.sanity.io/images/dem3a8bv/production/24780fc27100c540b0e75eb2613b2780b4f82436-1400x2100.jpg?w=900&q=90' },
          { tag: '24K GOLD TISSUE BROCADE', title: 'Suvarna Temple Zari Bridal Pattu', price: '₹68,900', img: 'https://cdn.sanity.io/images/dem3a8bv/production/aa6421265c96150f39e8d39eb989c6d6355bfab5-1400x2100.jpg?w=900&q=90' },
          { tag: 'HERITAGE WEAVE', title: 'Maragatham Emerald & Rani Pink Korvai', price: '₹62,400', img: 'https://cdn.sanity.io/images/dem3a8bv/production/e4ec6b9f756a81cb30be237a5eb42a8eb23a7ff8-1400x2100.jpg?w=900&q=90' }
        ]
      };
    case 'hotel':
      return {
        nav1: 'Luxury Suites',
        nav2: 'Fine Dining & Banquets',
        heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
        heroTitle: `Zero-Commission Direct Luxury Stay in ${lead.city}`,
        heroSubtitle: `Book directly with ${lead.businessName} for guaranteed best suite tariffs, complimentary breakfast, and instant AI Voice Concierge check-in.`,
        primaryCta: 'Book Suite Direct (Save 20%)',
        stat3: 'Best Direct Tariff Guarantee',
        sectionTitle: 'Signature Rooms & Royal Banquets',
        cardCta: 'Reserve Suite Direct',
        items: [
          { tag: 'PRESIDENTIAL SUITE', title: 'Royal Heritage Executive Suite', price: '₹5,400 / Night', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80' },
          { tag: 'FAMILY DELUXE', title: 'Premier Temple-View Family Room', price: '₹3,800 / Night', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80' },
          { tag: 'GRAND BANQUETS', title: 'Royal Wedding & Conference Hall', price: 'Custom VIP Package', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80' }
        ]
      };
    case 'hospital':
      return {
        nav1: 'Specialties',
        nav2: '24/7 Doctor Booking',
        heroImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=85',
        heroTitle: `24/7 Advanced Multi-Specialty Healthcare in ${lead.city}`,
        heroSubtitle: `${lead.businessName} combines world-class clinical specialists with instant 24/7 AI Voice Appointment Triage & secure patient records.`,
        primaryCta: 'Book Doctor Appointment',
        stat3: 'NABH Accredited Care',
        sectionTitle: 'Centres of Clinical Excellence',
        cardCta: 'Book Instant OP Slot',
        items: [
          { tag: '24/7 CARDIOLOGY & ICU', title: 'Advanced Heart & Vascular Institute', price: 'Instant Specialist Slot', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80' },
          { tag: 'ORTHOPAEDICS & ROBOTICS', title: 'Joint Replacement & Trauma Centre', price: 'Same-Day Consultation', img: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80' },
          { tag: 'DIAGNOSTICS & LABS', title: 'Full-Body Master Health Checkup', price: '₹2,999 Complete Package', img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80' }
        ]
      };
    case 'jewellery':
      return {
        nav1: '22K Bridal Gold',
        nav2: 'Diamond & Antique',
        heroImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=85',
        heroTitle: `A Century of Pure BIS Hallmarked Gold & Bridal Heritage`,
        heroSubtitle: `Explore ${lead.businessName}'s 2026 Bridal Temple Nakshi, Antique Kasu Mala, and IGI Certified Diamond collections.`,
        primaryCta: 'View Live Gold Catalog',
        stat3: '916 BIS Hallmarked Purity',
        sectionTitle: '2026 Bridal Jewellery Vault',
        cardCta: 'Book Private Showroom Viewing',
        items: [
          { tag: 'ANTIQUE TEMPLE GOLD', title: '22K Nakshi Bridal Haram & Choker Set', price: 'Live Gold Rate + Low VA%', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80' },
          { tag: 'IGI CERTIFIED DIAMONDS', title: 'Solitaire & Polki Bridal Necklace', price: 'Certified Collection', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80' },
          { tag: 'GOLD SAVINGS SCHEME', title: '11-Month Zero-Wastage Swarna Plan', price: 'Start from ₹2,000/mo', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80' }
        ]
      };
    case 'electronics':
      return {
        nav1: 'Smart ACs & TVs',
        nav2: 'Zero-Cost EMI',
        heroImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=85',
        heroTitle: `${lead.city}'s Most Trusted Home Appliances Megastore`,
        heroSubtitle: `Shop 5-Star Inverter ACs, OLED Smart TVs, Refrigerators & Kitchen Appliances at ${lead.businessName} with Same-Day Delivery & Installation.`,
        primaryCta: 'Browse 2026 Smart Catalog',
        stat3: 'Lowest Showroom Price Guarantee',
        sectionTitle: 'Top Deals & Same-Day Installation',
        cardCta: 'Check Exchange & EMI Offer',
        items: [
          { tag: '5-STAR INVERTER AC', title: '1.5 Ton Smart Wi-Fi Heavy Duty Split AC', price: '₹34,990 (0% EMI)', img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=900&q=80' },
          { tag: '4K QLED & OLED TV', title: '65-Inch Ultra-HD Cinema Smart TV', price: '₹58,900 (Instant Cashback)', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80' },
          { tag: 'SMART KITCHEN', title: 'Side-by-Side Convertible Refrigerator', price: '₹62,500 (Free Installation)', img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80' }
        ]
      };
    default:
      return {
        nav1: 'Signature Menu',
        nav2: 'Catering & Banquets',
        heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
        heroTitle: `Authentic Culinary Heritage & Grand Banquets in ${lead.city}`,
        heroSubtitle: `Order direct, reserve VIP family tables, or book wedding catering with ${lead.businessName} since ${lead.established}.`,
        primaryCta: 'Reserve Table / Order Direct',
        stat3: 'Authentic Heritage Recipes',
        sectionTitle: 'Signature Feasts & Banquet Packages',
        cardCta: 'Book Table / Catering Quote',
        items: [
          { tag: 'ROYAL FEAST', title: 'Signature Chettinad Grand Virundhu', price: '₹690 / Platter', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80' },
          { tag: 'WEDDING CATERING', title: '500+ Guest VIP Marriage Catering Package', price: 'Custom Menu Quote', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80' },
          { tag: 'PARTY HALLS', title: 'AC Banquet & Marriage Reception Lawn', price: 'Instant Date Check', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80' }
        ]
      };
  }
}

module.exports = {
  INITIAL_LEADS,
  generate2026WebsiteHTML
};
