export type ServiceGroup = 'digital' | 'enterprise' | 'support' | 'workspace';

export interface ServiceItem {
  id: string;
  number: string;
  group: ServiceGroup;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; detail: string }[];
  metaNote?: string;
}

export const BRAND = {
  name: 'Matrix IT Solutions',
  shortName: 'MATRIX',
  subLabel: 'IT SOLUTIONS',
  deckDescriptor: 'COMPREHENSIVE IT SERVICES & SALES',
  tagline: 'Complete IT Solutions. Intelligent Infrastructure. Digital Growth.',
  footerStatement: 'Your Complete Technology & Infrastructure Partner.',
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

export const HERO_METRICS = [
  { icon: 'layers', value: '8', label: 'Integrated verticals' },
  { icon: 'shield', value: '24/7', label: 'Help desk & AMC' },
  { icon: 'cpu', value: '360°', label: 'Software to HVAC' },
  { icon: 'building', value: '9+', label: 'Industries served' },
] as const;

export const VISION_MISSION = {
  overview:
    'Matrix IT Solutions is a full-service IT solutions, software development, digital transformation, and infrastructure services company headquartered in Lucknow, Uttar Pradesh. By uniting software, enterprise integration, networking, hardware procurement, support, and physical workspace projects under one roof, we simplify complex operational requirements into cohesive, high-performing environments.',
  vision:
    'To become a trusted technology and infrastructure partner for businesses by delivering innovative software, digital, IT, and workplace solutions that enable sustainable growth and operational excellence.',
  mission:
    'To empower organisations through intelligent technology, innovative software development, digital transformation, and reliable infrastructure solutions—helping them operate more efficiently and compete in the digital economy.',
};

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'We build long-term trust through transparent advice, honest scoping, and reliable execution.',
  },
  {
    title: 'Innovation',
    description: 'We pair proven engineering standards with practical modern technologies and creative problem-solving.',
  },
  {
    title: 'Customer Focus',
    description: 'Every architecture, interface, and site layout starts from your real business requirements.',
  },
  {
    title: 'Collaboration',
    description: 'We work closely with internal teams, vendors, and OEM partners to keep delivery seamless.',
  },
  {
    title: 'Excellence',
    description: 'From structured cabling labels to production releases, we commit to disciplined craftsmanship.',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand',
    detail: 'Audit workflows, floor plans, connectivity needs, and growth targets with your team.',
  },
  {
    step: '02',
    title: 'Architect',
    detail: 'Recommend vendor-neutral software, networks, hardware, and infrastructure suited to budget.',
  },
  {
    step: '03',
    title: 'Implement',
    detail: 'Execute end-to-end delivery—development, integration, procurement, cabling, interiors, and HVAC.',
  },
  {
    step: '04',
    title: 'Support',
    detail: 'Maintain uptime through proactive AMCs, 24/7 help desk coverage, security audits, and tuning.',
  },
];

export const SERVICE_GROUPS: { id: 'all' | ServiceGroup; label: string }[] = [
  { id: 'all', label: 'All (8)' },
  { id: 'digital', label: 'Software & Growth' },
  { id: 'enterprise', label: 'IT & Networks' },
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
    tagline: 'Custom apps, platforms, and digital products built around real operations.',
    description:
      'Establish your digital presence, automate recurring workflows, and ship responsive software platforms tailored to your organisational requirements.',
    image: '/images/software.jpg',
    imageAlt: 'Minimalist software engineering workstation',
    highlights: [
      { label: 'Custom Software', detail: 'Business management systems built for exact internal workflows.' },
      { label: 'Web Development', detail: 'Responsive, fast, and maintainable corporate and marketing websites.' },
      { label: 'Mobile Apps', detail: 'Android and iOS applications for operations and customer engagement.' },
      { label: 'Web Applications', detail: 'Scalable interactive portals, dashboards, and cloud platforms.' },
      { label: 'Enterprise Systems', detail: 'ERP, CRM, HRM, and workflow automation implementations.' },
      { label: 'E-Commerce', detail: 'Online stores and end-to-end digital commerce platforms.' },
      { label: 'UI/UX Design', detail: 'Clear, intuitive digital experiences across desktop and mobile.' },
      { label: 'API Integration', detail: 'Connecting applications and data platforms seamlessly.' },
      { label: 'Maintenance', detail: 'Ongoing updates, optimisation, and application support.' },
    ],
  },
  {
    id: 'digital-marketing',
    number: '02',
    group: 'digital',
    title: 'Digital Marketing & Online Growth',
    shortTitle: 'Digital Marketing',
    tagline: 'Visibility, search authority, and measurable customer acquisition.',
    description:
      'Strengthen your brand online, reach high-intent audiences locally and nationally, and turn traffic into qualified business opportunities.',
    image: '/images/marketing.jpg',
    imageAlt: 'Digital strategy desk with abstract growth wave display',
    highlights: [
      { label: 'SEO & Local SEO', detail: 'Organic rankings and Google Business Profile optimisation.' },
      { label: 'Social Media', detail: 'Campaign planning, content management, and audience growth.' },
      { label: 'Paid Advertising', detail: 'Performance marketing across Google Ads and Meta Ads.' },
      { label: 'Content Strategy', detail: 'Editorial positioning and conversion-focused messaging.' },
      { label: 'Website CRO', detail: 'Landing page optimisation and conversion rate improvements.' },
      { label: 'Online Branding', detail: 'Cohesive digital strategy and market positioning.' },
      { label: 'Lead Generation', detail: 'Structured acquisition funnels built for sales teams.' },
    ],
  },
  {
    id: 'system-integration',
    number: '03',
    group: 'enterprise',
    title: 'IT System Integration & Enterprise Solutions',
    shortTitle: 'System Integration',
    tagline: 'Unifying disparate software platforms into one operational environment.',
    description:
      'Eliminate disconnected silos by integrating enterprise applications, hybrid cloud infrastructure, middleware, and automated business processes.',
    image: '/images/integration.jpg',
    imageAlt: 'Glass-walled enterprise system integration corridor',
    highlights: [
      { label: 'ERP / CRM / HRM', detail: 'Unified cross-platform integration for core business operations.' },
      { label: 'Cloud & On-Premise', detail: 'Hybrid deployment connecting cloud workloads with local systems.' },
      { label: 'API & Middleware', detail: 'Reliable bridges engineered for clean, real-time data exchange.' },
      { label: 'Process Automation', detail: 'Automating approvals, reporting, and multi-system handoffs.' },
      { label: 'Tech Consulting', detail: 'Vendor-neutral solution design, deployment, and configuration.' },
    ],
  },
  {
    id: 'networking-infrastructure',
    number: '04',
    group: 'enterprise',
    title: 'Networking & IT Infrastructure',
    shortTitle: 'Networking & PoE',
    tagline: 'Passive cabling, active switching, and PoE security built to scale.',
    description:
      'End-to-end commercial and enterprise connectivity—from structured copper and fibre runs to managed Wi-Fi, racks, CCTV, and biometric access.',
    image: '/images/networking.jpg',
    imageAlt: 'Structured Cat6 and fiber-optic enterprise server rack',
    metaNote: 'Includes Passive, Active & Low-Voltage PoE deployments',
    highlights: [
      { label: 'Structured Cabling', detail: 'Cat5e, Cat6, Cat7, coaxial, and single/multi-mode fibre optics.' },
      { label: 'Terminations & Racks', detail: 'RJ45, SC, LC, ST connectors, patch panels, trays, ducts, and cabinets.' },
      { label: 'Active Networking', detail: 'Enterprise switches, routers, wall plates, endpoints, and management.' },
      { label: 'PoE Wireless Wi-Fi', detail: 'High-performance access points powered cleanly over Ethernet.' },
      { label: 'Access Control', detail: 'PoE smart locks and biometric readers for controlled zones.' },
      { label: 'CCTV Surveillance', detail: 'IP camera coverage with centralised power and remote monitoring.' },
    ],
  },
  {
    id: 'it-support-cybersecurity',
    number: '05',
    group: 'support',
    title: 'IT Support, Maintenance & Cybersecurity',
    shortTitle: 'Support & Security',
    tagline: 'Proactive SLAs, 24/7 help desk, endpoint security, and OEM coordination.',
    description:
      'Protect uptime and extend hardware life with preventive maintenance, rapid break-fix response, collaboration administration, and endpoint hardening.',
    image: '/images/support.jpg',
    imageAlt: 'IT systems engineer monitoring enterprise network rack terminal',
    metaNote: 'OEM Warranty Coordination: Dell, HP, Lenovo, Cisco',
    highlights: [
      { label: 'Hardware AMC', detail: 'Comprehensive (with parts) and non-comprehensive annual contracts.' },
      { label: '24/7 Help Desk', detail: 'Phone, email, remote, and desksite on-site technical support.' },
      { label: 'Proactive Maintenance', detail: 'Scheduled health checks, firmware updates, and system cleaning.' },
      { label: 'Collaboration Tools', detail: 'Setup, syncing, and security for Outlook, Gmail, Teams, and Slack.' },
      { label: 'Endpoint Security', detail: 'Antivirus, malware removal, patch management, and security audits.' },
      { label: 'VPN & Connectivity', detail: 'Wi-Fi/LAN troubleshooting and secure remote access configuration.' },
      { label: 'Break-Fix & Peripherals', detail: 'SLA-backed repairs for laptops, servers, printers, and biometrics.' },
      { label: 'Vendor Management', detail: 'Direct warranty claims, spares, and escalations with major OEMs.' },
    ],
  },
  {
    id: 'hardware-procurement',
    number: '06',
    group: 'support',
    title: 'Hardware & Software Procurement',
    shortTitle: 'Procurement',
    tagline: 'Business-grade technology sourcing with licensing and deployment support.',
    description:
      'Streamlined sourcing for hardware assets and productivity software—configured, licensed, and deployed directly into your workspace.',
    image: '/images/procurement.jpg',
    imageAlt: 'Commercial enterprise hardware and workstation showcase gallery',
    highlights: [
      { label: 'End-User Systems', detail: 'Commercial desktops, laptops, and mobile workstations.' },
      { label: 'Servers & Storage', detail: 'On-premise servers, backup arrays, and rack equipment.' },
      { label: 'Peripherals', detail: 'Printers, scanners, biometric units, and office accessories.' },
      { label: 'Network Gear', detail: 'Switches, routers, patch panels, racks, and wireless APs.' },
      { label: 'Software Licensing', detail: 'Essential business and productivity licences with deployment support.' },
    ],
  },
  {
    id: 'office-interiors',
    number: '07',
    group: 'workspace',
    title: 'Office Interior & Infrastructure Solutions',
    shortTitle: 'Office Interiors',
    tagline: 'Turnkey architectural workspaces from modular woodwork to core cutting.',
    description:
      'Build functional, contemporary commercial and residential environments with integrated interior craftsmanship coordinated alongside IT and HVAC.',
    image: '/images/interior.jpg',
    imageAlt: 'Modern corporate office with slim aluminium partitions and grid ceiling',
    highlights: [
      { label: 'Modular Furniture', detail: 'Custom woodwork crafted for space efficiency and modern finish.' },
      { label: 'Aluminium Work', detail: 'Slim-profile partitions, windows, doors, and structural facades.' },
      { label: 'False Ceilings', detail: 'Gypsum, POP, and metal ceilings with thermal insulation & lighting.' },
      { label: 'Grid Ceilings', detail: 'Suspended acoustic grids allowing non-destructive utility access.' },
      { label: 'Window Blinds', detail: 'Vertical, roller, Venetian, Roman, and motorised treatments.' },
      { label: 'Core Cutting', detail: 'Diamond core drilling (1–14") in RCC, brick, block, and asphalt.' },
    ],
  },
  {
    id: 'hvac-solutions',
    number: '08',
    group: 'workspace',
    title: 'Air Conditioning & HVAC Solutions',
    shortTitle: 'AC & HVAC',
    tagline: 'Precision cooling, copper piping, GI ducting, and AutoCAD engineering.',
    description:
      'Residential and commercial climate control backed by certified installation, technical CFM/CMH duct design, and seasonal maintenance plans.',
    image: '/images/hvac.jpg',
    imageAlt: 'Precision GI rectangular and round HVAC ductwork with copper piping',
    metaNote: 'Brands: Mandev, Totaline, Maxwell, Rajco · TATA, Shell, Jindal · Superlone',
    highlights: [
      { label: 'AC Installation & Repair', detail: 'Proper sizing, commissioning, diagnostics, and rapid recovery.' },
      { label: 'Copper Piping', detail: 'All-size residential & commercial installs using Mandev, Totaline, Maxwell, Rajco.' },
      { label: 'GI Duct Fabrication', detail: 'Rectangular, round, and oval ducts (24, 22 & 18 gauge) with Superlone insulation.' },
      { label: 'AutoCAD Duct Design', detail: 'Engineered layouts calculated for optimal air velocity (CFM/CMH).' },
      { label: 'Climate & Efficiency', detail: 'Smart thermostats, zone control, and energy-efficiency audits.' },
      { label: 'HVAC AMC Plans', detail: 'OAMC and CAMC options (with or without compressor coverage).' },
    ],
  },
];

export const AMC_TIERS = {
  hardware: [
    {
      name: 'Non-Comprehensive AMC',
      badge: 'Flexible IT Plan',
      summary: 'Preventive maintenance, scheduled health checks, and on-site/remote troubleshooting—excluding spare parts.',
      points: [
        'Desktops, laptops, printers & network gear',
        'Firmware updates & performance tuning',
        '24/7 help desk & remote assistance',
        'Ideal for budget-conscious fleets',
      ],
    },
    {
      name: 'Comprehensive AMC',
      badge: 'All-Inclusive IT',
      highlighted: true,
      summary: 'Full hardware coverage with preventive maintenance, SLAs, and spare part replacement included.',
      points: [
        'Covers servers, endpoints, switches & printers',
        'Included spare parts & component replacement',
        'Priority desksite & emergency break-fix SLAs',
        'Direct OEM warranty claims (Dell, HP, Lenovo, Cisco)',
      ],
    },
  ],
  hvac: [
    {
      name: 'Ordinary AMC (OAMC)',
      badge: 'Preventive HVAC',
      summary: 'Scheduled seasonal checks, thorough cleaning, coil servicing, and operational tuning for peak efficiency.',
      points: [
        'Pre-summer & pre-winter system checks',
        'Airflow, thermostat & electrical inspection',
        'Reduced downtime and extended unit life',
        'On-demand technical support callouts',
      ],
    },
    {
      name: 'Comprehensive AMC (CAMC)',
      badge: 'With / Without Compressor',
      highlighted: true,
      summary: 'Complete annual climate-control protection selectable with compressor coverage or excluding compressor.',
      points: [
        'Option A: Includes compressor repair/replacement',
        'Option B: Excludes free compressor replacement',
        'Rapid fault diagnosis & seasonal readiness',
        'Residential & commercial multi-unit support',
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
    title: 'One Partner, Every Layer',
    detail: 'Comprehensive software, enterprise IT, networking, interiors, and HVAC under one accountable roof.',
  },
  {
    title: 'Integrated Digital & Infra',
    detail: 'Software engineering, digital marketing, and physical connectivity designed together from day one.',
  },
  {
    title: 'Vendor-Neutral Advice',
    detail: 'Objective technology recommendations aligned strictly to your goals rather than reseller quotas.',
  },
  {
    title: 'End-to-End Implementation',
    detail: 'Single-point project delivery from initial scoping and CAD/architecture through commissioning.',
  },
  {
    title: 'Direct Procurement Power',
    detail: 'Hardware supply, commercial software licensing, and structured warranty coordination built in.',
  },
  {
    title: 'Certified Engineers & Devs',
    detail: 'Experienced specialists across full-stack development, networking, electrical, and climate control.',
  },
  {
    title: 'Proven Delivery Discipline',
    detail: 'Structured execution timelines with minimal disruption to active offices and facilities.',
  },
  {
    title: 'Long-Term AMC & Care',
    detail: 'Post-deployment maintenance, 24/7 help desk, and preventive contracts that protect every asset.',
  },
];

export const INDUSTRIES = [
  { name: 'Small & Medium Enterprises', short: 'SMEs' },
  { name: 'Large Enterprises & Corporates', short: 'Enterprise' },
  { name: 'Startups & Technology Firms', short: 'Startups' },
  { name: 'Educational Institutions', short: 'Education' },
  { name: 'Healthcare Organisations', short: 'Healthcare' },
  { name: 'Retail & Commercial Spaces', short: 'Retail' },
  { name: 'Real Estate & Construction', short: 'Real Estate' },
  { name: 'Industrial & Manufacturing', short: 'Industrial' },
  { name: 'Residential Customers', short: 'Residential' },
];
