export type ServiceGroup = 'digital' | 'enterprise' | 'support' | 'workspace';

export interface ServiceItem {
  id: string;
  number: string;
  group: ServiceGroup;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; detail: string }[];
  specNote?: string;
}

export const BRAND = {
  name: 'Matrix IT Solutions',
  shortName: 'MATRIX',
  subLabel: 'IT SOLUTIONS',
  deckDescriptor: 'COMPREHENSIVE IT SERVICES & SALES',
  tagline: 'Complete IT Solutions. Intelligent Infrastructure. Digital Growth.',
  city: 'Lucknow, Uttar Pradesh',
  address: '545 KA/RV 1425, Para Road, Rajajipuram, Lucknow',
  phone: '+91 9711848231',
  phoneHref: 'tel:+919711848231',
  email: 'info@matrixitsolutions.com',
  emailHref: 'mailto:info@matrixitsolutions.com',
  contacts: [
    { name: 'Abhishek Sharma', phone: '7300667902', href: 'tel:+917300667902' },
    { name: 'Ojas Patel', phone: '9198424317', href: 'tel:+919198424317' },
  ],
} as const;

export const HERO_FRAMES = [
  {
    id: 'software-development',
    code: '01',
    label: 'Software & Digital',
    caption: 'Custom web, mobile, ERP, CRM, and business workflow applications',
    image: '/images/software.jpg',
    alt: 'Minimalist software engineering workstation with ultrawide monitor',
  },
  {
    id: 'networking-infrastructure',
    code: '02',
    label: 'Structured Cabling',
    caption: 'Cat5e, Cat6, Cat7, fibre-optic runs, racks, switches, and PoE security',
    image: '/images/networking.jpg',
    alt: 'Structured enterprise server rack with blue and silver patch cabling',
  },
  {
    id: 'office-interiors',
    code: '03',
    label: 'Office Interiors',
    caption: 'Modular woodwork, aluminium partitions, grid ceilings, and core cutting',
    image: '/images/interior.jpg',
    alt: 'Contemporary office with slim dark-navy aluminium glass partitions and grid ceiling',
  },
  {
    id: 'hvac-solutions',
    code: '04',
    label: 'AC & HVAC',
    caption: 'Copper piping, GI ductwork (24/22/18 gauge), and AutoCAD CFM/CMH design',
    image: '/images/hvac.jpg',
    alt: 'Galvanized iron rectangular and round HVAC ductwork with copper piping',
  },
] as const;

export const OVERVIEW_COPY = {
  intro:
    'Matrix IT Solutions is a Lucknow-headquartered technology and infrastructure firm serving commercial, institutional, and residential clients. We manage software engineering, digital marketing, enterprise systems, structured networking, hardware supply, annual maintenance, modular interiors, and HVAC contracting through one accountable team.',
  mission:
    'Deliver dependable software, integrated IT systems, and physical workplace infrastructure that help organisations run daily operations reliably and compete online.',
  vision:
    'Become a trusted long-term technology and infrastructure partner across industries, recognised for engineering discipline, vendor-neutral advice, and practical support.',
};

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Clear scoping, transparent pricing, and dependable delivery commitments.',
  },
  {
    title: 'Innovation',
    description: 'Practical modern tooling chosen for durability rather than hype.',
  },
  {
    title: 'Customer Focus',
    description: 'Systems designed around site constraints, staff workflows, and budgets.',
  },
  {
    title: 'Collaboration',
    description: 'Direct coordination with your internal teams, contractors, and OEMs.',
  },
  {
    title: 'Excellence',
    description: 'Clean workmanship from documented source code to labelled patch panels.',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Site & requirement audit',
    detail: 'Review existing software, floor plans, power and cooling loads, and connectivity bottlenecks.',
  },
  {
    step: '02',
    title: 'Vendor-neutral specification',
    detail: 'Propose suitable architectures, hardware grades, cabling layouts, and budgets without reseller bias.',
  },
  {
    step: '03',
    title: 'Turnkey execution',
    detail: 'Coordinate development, integration, procurement, civil core-cutting, interiors, and HVAC commissioning.',
  },
  {
    step: '04',
    title: 'Maintenance & support',
    detail: 'Keep environments running through scheduled preventive checks, 24/7 help desk coverage, and AMCs.',
  },
];

export const SERVICE_GROUPS: { id: 'all' | ServiceGroup; label: string }[] = [
  { id: 'all', label: 'All (8)' },
  { id: 'digital', label: 'Software & Marketing' },
  { id: 'enterprise', label: 'Enterprise & Networks' },
  { id: 'support', label: 'Support & Supply' },
  { id: 'workspace', label: 'Interiors & HVAC' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    number: '01',
    group: 'digital',
    title: 'Software Development & Digital Solutions',
    shortTitle: 'Software & Digital',
    summary: 'Custom software, web and mobile apps, ERP/CRM platforms, and API integrations.',
    description:
      'We build and maintain responsive web products, mobile applications, and internal business systems structured around exact operational workflows.',
    image: '/images/software.jpg',
    imageAlt: 'Software engineering desk with ultrawide monitor and laptop',
    highlights: [
      { label: 'Custom software', detail: 'Tailored business management and operational tools.' },
      { label: 'Web development', detail: 'Fast, responsive corporate and organisational websites.' },
      { label: 'Mobile applications', detail: 'Native and cross-platform Android and iOS apps.' },
      { label: 'Web applications', detail: 'Interactive portals, internal dashboards, and booking platforms.' },
      { label: 'Enterprise systems', detail: 'ERP, CRM, HRM, and workflow management implementations.' },
      { label: 'E-commerce', detail: 'Online storefronts, catalogues, and checkout systems.' },
      { label: 'UI/UX design', detail: 'Accessible, structured interfaces for web and mobile.' },
      { label: 'API integration', detail: 'Reliable connections between third-party tools and internal databases.' },
      { label: 'Ongoing maintenance', detail: 'Version updates, bug fixes, optimisation, and technical support.' },
    ],
  },
  {
    id: 'digital-marketing',
    number: '02',
    group: 'digital',
    title: 'Digital Marketing & Online Growth',
    shortTitle: 'Digital Marketing',
    summary: 'SEO, Google Business Profile, paid campaigns, content, and conversion work.',
    description:
      'Structured search visibility and performance campaigns focused on qualified regional and national enquiries rather than vanity impressions.',
    image: '/images/marketing.jpg',
    imageAlt: 'Minimalist digital strategy desk with display showing growth wave',
    highlights: [
      { label: 'SEO & local SEO', detail: 'Technical search optimisation and Google Business Profile management.' },
      { label: 'Social media', detail: 'Channel planning, creative calendars, and account management.' },
      { label: 'Paid advertising', detail: 'Google Ads and Meta Ads setup, bidding, and reporting.' },
      { label: 'Content strategy', detail: 'Service pages, articles, and messaging built for buyer clarity.' },
      { label: 'Conversion optimisation', detail: 'Landing page improvements aimed at higher enquiry rates.' },
      { label: 'Lead generation', detail: 'Targeted acquisition funnels coordinated with sales follow-up.' },
    ],
  },
  {
    id: 'system-integration',
    number: '03',
    group: 'enterprise',
    title: 'IT System Integration & Enterprise Solutions',
    shortTitle: 'System Integration',
    summary: 'ERP/CRM/HRM unification, hybrid cloud deployment, and middleware.',
    description:
      'Connect isolated business software and on-premise servers into a single operational environment with reliable data sync and fewer manual handoffs.',
    image: '/images/integration.jpg',
    imageAlt: 'Glass-walled enterprise server corridor with steel-blue framing',
    highlights: [
      { label: 'ERP, CRM & HRM integration', detail: 'Unified data flow across finance, HR, and customer records.' },
      { label: 'Cloud & on-premise', detail: 'Hybrid deployments integrating cloud platforms with local hardware.' },
      { label: 'API & middleware', detail: 'Custom connectors engineered for consistent cross-system exchange.' },
      { label: 'Process automation', detail: 'Automated approvals, notifications, and reporting pipelines.' },
      { label: 'Deployment & consulting', detail: 'Architecture reviews, software rollout, and configuration.' },
    ],
  },
  {
    id: 'networking-infrastructure',
    number: '04',
    group: 'enterprise',
    title: 'Networking & IT Infrastructure',
    shortTitle: 'Networking & PoE',
    summary: 'Cat5e/6/7 and fibre cabling, switches, racks, Wi-Fi, CCTV, and PoE access.',
    description:
      'Passive and active network builds for offices, campuses, and commercial sites, covering structured copper and fibre runs through security endpoints.',
    image: '/images/networking.jpg',
    imageAlt: 'Enterprise network rack with neatly bundled blue and silver patch cables',
    specNote: 'Passive cabling, active switching, and low-voltage PoE systems',
    highlights: [
      { label: 'Structured cabling', detail: 'Cat5e, Cat6, Cat7, coaxial, and single/multi-mode fibre optics.' },
      { label: 'Terminations & racks', detail: 'RJ45, SC, LC, ST connectors, patch panels, trays, ducts, and cabinets.' },
      { label: 'Active networking', detail: 'Managed switches, routers, wall plates, outlets, and endpoints.' },
      { label: 'PoE wireless Wi-Fi', detail: 'Access points powered directly over Ethernet for clean ceilings.' },
      { label: 'Access control', detail: 'PoE smart locks and biometric entry readers for restricted zones.' },
      { label: 'CCTV surveillance', detail: 'IP camera layouts with centralised power and remote monitoring.' },
    ],
  },
  {
    id: 'it-support-cybersecurity',
    number: '05',
    group: 'support',
    title: 'IT Support, Maintenance & Cybersecurity',
    shortTitle: 'Support & Security',
    summary: 'Hardware AMCs, 24/7 help desk, endpoint security, and OEM warranty claims.',
    description:
      'Day-to-day operational support combining scheduled preventive maintenance, remote and desksite troubleshooting, security patching, and OEM escalations.',
    image: '/images/support.jpg',
    imageAlt: 'IT engineer in headset checking enterprise server rack terminal',
    specNote: 'Direct OEM warranty coordination: Dell, HP, Lenovo, Cisco',
    highlights: [
      { label: 'Hardware AMC', detail: 'Comprehensive (with parts) and non-comprehensive annual contracts.' },
      { label: '24/7 help desk', detail: 'Phone, email, remote, and on-site desksite troubleshooting.' },
      { label: 'Preventive maintenance', detail: 'Scheduled health checks, cleaning, firmware updates, and tuning.' },
      { label: 'Email & collaboration', detail: 'Administration for Outlook, Gmail, Microsoft Teams, and Slack.' },
      { label: 'Endpoint security', detail: 'Antivirus deployment, malware removal, patching, and audits.' },
      { label: 'VPN & connectivity', detail: 'Wi-Fi/LAN fault resolution and secure remote-access VPN setup.' },
      { label: 'Break-fix & peripherals', detail: 'SLA-backed repairs for laptops, servers, printers, and biometrics.' },
      { label: 'Vendor management', detail: 'OEM warranty coordination, spares tracking, and escalations.' },
    ],
  },
  {
    id: 'hardware-procurement',
    number: '06',
    group: 'support',
    title: 'Hardware & Software Procurement',
    shortTitle: 'Procurement',
    summary: 'Commercial desktops, laptops, servers, networking gear, and licensing.',
    description:
      'Sourcing, installation, and deployment support for business computing hardware, rack infrastructure, peripherals, and licensed productivity software.',
    image: '/images/procurement.jpg',
    imageAlt: 'Commercial laptops, workstations, switch, and wireless access points on modular shelves',
    highlights: [
      { label: 'Desktops & laptops', detail: 'Commercial workstations and mobile fleets sized to role.' },
      { label: 'Servers & storage', detail: 'On-premise compute, storage arrays, and rack equipment.' },
      { label: 'Printers & scanners', detail: 'Office imaging, scanning, and biometric hardware.' },
      { label: 'Networking gear', detail: 'Switches, routers, cabinets, patch panels, and access points.' },
      { label: 'Software licensing', detail: 'Productivity and business licences installed and configured on site.' },
    ],
  },
  {
    id: 'office-interiors',
    number: '07',
    group: 'workspace',
    title: 'Office Interior & Infrastructure Solutions',
    shortTitle: 'Office Interiors',
    summary: 'Modular woodwork, aluminium partitions, ceilings, blinds, and core cutting.',
    description:
      'Physical interior execution coordinated alongside cabling and AC ducting so partitions, ceilings, and utility openings align cleanly on the first build.',
    image: '/images/interior.jpg',
    imageAlt: 'Modern office built with slim dark-navy aluminium glass partitions and acoustic grid ceiling',
    highlights: [
      { label: 'Modular furniture', detail: 'Custom woodwork designed for durability and space efficiency.' },
      { label: 'Aluminium work', detail: 'Slim-profile partitions, windows, doors, and structural frames.' },
      { label: 'False ceilings', detail: 'Gypsum, POP, and metal ceilings with lighting and thermal insulation.' },
      { label: 'Grid ceilings', detail: 'Suspended acoustic tiles enabling direct overhead utility access.' },
      { label: 'Window blinds', detail: 'Vertical, roller, Venetian, Roman, and motorised blinds.' },
      { label: 'Diamond core cutting', detail: 'Clean 1 to 14 inch openings in RCC, brick, block, and asphalt.' },
    ],
  },
  {
    id: 'hvac-solutions',
    number: '08',
    group: 'workspace',
    title: 'Air Conditioning & HVAC Solutions',
    shortTitle: 'AC & HVAC',
    summary: 'AC installation, copper piping, GI duct fabrication, AutoCAD design, and AMCs.',
    description:
      'Residential and commercial cooling projects backed by in-house duct fabrication, CFM/CMH velocity calculations, and pre-season maintenance contracts.',
    image: '/images/hvac.jpg',
    imageAlt: 'Suspended GI rectangular and spiral round HVAC ductwork with copper refrigerant piping',
    specNote: 'Mandev, Totaline, Maxwell, Rajco · TATA, Shell, Jindal · Superlone',
    highlights: [
      { label: 'Installation & repair', detail: 'Proper unit sizing, commissioning, diagnostics, and repairs.' },
      { label: 'Copper piping', detail: 'All-size installs using Mandev, Totaline, Maxwell, or Rajco pipe.' },
      { label: 'GI duct fabrication', detail: 'Rectangular, round, and oval ducts (24, 22, 18 gauge) with Superlone insulation.' },
      { label: 'AutoCAD duct design', detail: 'Technical layouts engineered to air velocity in CFM/CMH.' },
      { label: 'Climate & energy control', detail: 'Smart thermostats, zone balancing, and efficiency audits.' },
      { label: 'OAMC & CAMC plans', detail: 'Ordinary or comprehensive contracts, with or without compressor.' },
    ],
  },
];

export const AMC_TIERS = {
  hardware: [
    {
      name: 'Non-Comprehensive AMC',
      tag: 'Service only',
      summary:
        'Scheduled preventive checks and on-site or remote troubleshooting, billed separately for replacement parts.',
      points: [
        'Covers desktops, laptops, printers, and network gear',
        'Firmware updates, cleaning, and health checks',
        '24/7 phone, email, and remote help desk',
        'Suited to cost-sensitive hardware fleets',
      ],
    },
    {
      name: 'Comprehensive AMC',
      tag: 'Parts & service',
      recommended: true,
      summary:
        'Full annual maintenance covering scheduled care, SLA break-fix support, and included spare part replacement.',
      points: [
        'Covers servers, endpoints, switches, and printers',
        'Spare parts and faulty component replacement included',
        'Priority desksite and emergency response SLAs',
        'Direct OEM claims for Dell, HP, Lenovo, and Cisco',
      ],
    },
  ],
  hvac: [
    {
      name: 'Ordinary AMC (OAMC)',
      tag: 'Preventive care',
      summary:
        'Pre-season inspections, coil cleaning, airflow checks, and routine servicing to maintain cooling output.',
      points: [
        'Scheduled checks before peak cooling and heating seasons',
        'Thermostat, drainage, and electrical inspection',
        'Reduced breakdown risk and lower energy draw',
        'On-demand callout support from AC technicians',
      ],
    },
    {
      name: 'Comprehensive AMC (CAMC)',
      tag: 'With or without compressor',
      recommended: true,
      summary:
        'Annual coverage available in two structures: including compressor repair/replacement, or excluding compressor.',
      points: [
        'Option A: Compressor repair and replacement included',
        'Option B: Excludes free compressor repair or replacement',
        'Rapid fault diagnosis across makes and models',
        'Covers residential and multi-unit commercial sites',
      ],
    },
  ],
};

export const TRUSTED_BRANDS = [
  'Dell',
  'HP',
  'Lenovo',
  'Cisco',
  'TATA GI',
  'Jindal',
  'Shell',
  'Superlone',
  'Mandev',
  'Totaline',
  'Maxwell',
  'Rajco',
];

export const WHY_MATRIX = [
  {
    title: 'Single point of accountability',
    detail: 'Software, IT infrastructure, interiors, and cooling coordinated by one project team.',
  },
  {
    title: 'Aligned digital and site planning',
    detail: 'Cabling paths, ceilings, furniture, and HVAC ducts planned together before work begins.',
  },
  {
    title: 'Vendor-neutral recommendations',
    detail: 'Hardware and software specified to fit operational requirements rather than quotas.',
  },
  {
    title: 'Full project delivery',
    detail: 'From initial audit and AutoCAD layout through supply, build, and commissioning.',
  },
  {
    title: 'In-house procurement',
    detail: 'Direct sourcing of workstations, servers, switches, peripherals, and business licences.',
  },
  {
    title: 'Experienced technical staff',
    detail: 'Engineers and technicians across software, networking, fabrication, and air conditioning.',
  },
  {
    title: 'Low-disruption execution',
    detail: 'Structured scheduling tailored for active offices, clinics, campuses, and shops.',
  },
  {
    title: 'Post-handover maintenance',
    detail: 'Ongoing software updates, 24/7 IT support, and seasonal HVAC maintenance contracts.',
  },
];

export const INDUSTRIES = [
  'Small & Medium Enterprises',
  'Large Enterprises & Corporates',
  'Startups & Technology Companies',
  'Educational Institutions',
  'Healthcare Organisations',
  'Retail & Commercial Businesses',
  'Real Estate & Construction',
  'Industrial & Manufacturing',
  'Residential Customers',
];
