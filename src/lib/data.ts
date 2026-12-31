export interface ProjectItem {
  slug: string;
  name: string;
  location: string;
  category:
    | "Residential"
    | "Commercial"
    | "Industrial"
    | "Plotting"
    | "Redevelopment"
    | "Healthcare";
  scale: string;
  status: string;
  requiresConfirmation?: boolean;
  summary: string;
  description: string;
  highlights: string[];
  imageUrl: string;
}

export interface BusinessVerticalItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  imageUrl: string;
  href: string;
}

export interface InsightItem {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  imageUrl: string;
  readTime: string;
  publishedAt: string;
}

export const COMPANY_INFO = {
  name: "ANV REEALTY",
  positioning: "Integrated Real Estate Development & Investment Company",
  descriptor:
    "Developers | Investors | Asset Aggregators | Strategic Real Estate Partners",
  tagline: "Creating Assets. Unlocking Value. Building Wealth Together.",
  address: {
    line1: "315, Bramha Boulevard Towers,",
    line2: "Sadhu Vaswani Chowk,",
    cityStateCountry: "Pune, Maharashtra, India.",
    full: "315, Bramha Boulevard Towers, Sadhu Vaswani Chowk, Pune, Maharashtra, India.",
  },
  phone: "+91 97661 37115",
  phoneHref: "tel:+919766137115",
  whatsappHref:
    "https://wa.me/919766137115?text=Hello%20ANV%20REEALTY%2C%20I%20would%20like%20to%20connect%20regarding%20a%20real%20estate%20opportunity.",
  website: "https://anvreealty.com",
  email: "connect@anvreealty.com",
};

export const LIFECYCLE_STAGES = [
  {
    code: "01",
    stage: "ACQUIRE",
    title: "Land & Opportunity Sourcing",
    description:
      "Identifying high-conviction land parcels, redevelopment mandates, and under-valued inventory across growth corridors in Pune and Maharashtra.",
  },
  {
    code: "02",
    stage: "INVEST",
    title: "Structured Capital Deployment",
    description:
      "Aligning proprietary capital and Investor Corridor co-participants through project-specific equity, land co-investment, and structured SPVs.",
  },
  {
    code: "03",
    stage: "DEVELOP",
    title: "Design, Execution & Delivery",
    description:
      "Managing feasibility, statutory approvals, architectural planning, and disciplined construction execution backed by deep engineering pedigree.",
  },
  {
    code: "04",
    stage: "AGGREGATE",
    title: "Bulk & Barter Inventory Strategy",
    description:
      "Consolidating residential, commercial, and industrial inventory through negotiated bulk purchases and construction-linked barter arrangements.",
  },
  {
    code: "05",
    stage: "MONETISE",
    title: "Value Realisation & Exit",
    description:
      "Unlocking long-term asset value through strategic sales, institutional leasing, built-to-suit handovers, and structured portfolio exits.",
  },
];

export const BUSINESS_VERTICALS: BusinessVerticalItem[] = [
  {
    slug: "real-estate-development",
    title: "Real Estate Development",
    subtitle: "Residential, Mixed-Use & Commercial",
    description:
      "End-to-end conceptualisation, design coordination, approvals, and execution of urban residential and commercial developments.",
    details: [
      "Residential Apartments & Premium Urban Housing",
      "Commercial Office & Retail Mixed-Use Developments",
      "Joint Development Agreements (JDA) with Landowners",
      "Construction & Project Management Oversight",
      "Quality Assurance, Billing Control & Schedule Governance",
    ],
    imageUrl: "/images/project-residential.jpg",
    href: "/business/development",
  },
  {
    slug: "strategic-equity-investments",
    title: "Strategic Equity Investments",
    subtitle: "Project-Level Capital Participation",
    description:
      "Selective equity participation in ongoing and upcoming developments at attractive entry valuations across Pune's key corridors.",
    details: [
      "Project Equity Participation in vetted residential & commercial builds",
      "Early-Stage Participation across land, pre-launch & construction",
      "Structured land banking, industrial parks & healthcare assets",
      "Privately structured and subject to formal regulatory & legal review",
    ],
    imageUrl: "/images/investor-corridor.jpg",
    href: "/business/investments",
  },
  {
    slug: "bulk-inventory-acquisition",
    title: "Bulk Inventory Acquisition",
    subtitle: "Wholesale Asset Aggregation",
    description:
      "Negotiated acquisition of multiple residential or commercial units from developers to unlock wholesale pricing advantages.",
    details: [
      "Negotiated wholesale acquisition of multiple residential or commercial units",
      "Velocity capital partnerships with developers at attractive entry terms",
      "Ready-inventory strategy for resale, corporate leasing, or rental yield",
    ],
    imageUrl: "/images/project-commercial.jpg",
    href: "/business/asset-aggregation",
  },
  {
    slug: "land-acquisition-aggregation",
    title: "Land Acquisition & Aggregation",
    subtitle: "Land Banking & Contiguous Assembly",
    description:
      "Strategic sourcing, title diligence, aggregation, and land banking for residential, plotted, and industrial developments.",
    details: [
      "Contiguous land sourcing and comprehensive title verification",
      "Demarcated plotting with internal roads and basic utilities",
      "Long-term land banking across Mulshi & Saswad growth corridors",
    ],
    imageUrl: "/images/project-plotting.jpg",
    href: "/land-plotting",
  },
  {
    slug: "barter-based-inventory-acquisition",
    title: "Barter-Based Inventory Acquisition",
    subtitle: "Execution & Material-Linked Inventory",
    description:
      "Acquiring completed or under-construction property inventory against agreed construction execution, contracting, or material supply.",
    details: [
      "Property inventory acquired against agreed construction contracting",
      "Execution-linked and building-material supply barter arrangements",
      "Capital-efficient consolidation for strategic resale or leasing",
    ],
    imageUrl: "/images/about-architecture.jpg",
    href: "/business/asset-aggregation",
  },
  {
    slug: "redevelopment-projects",
    title: "Redevelopment Projects",
    subtitle: "Urban Renewal & Society Partnerships",
    description:
      "Partnering with housing societies and urban landowners to transform ageing structures into modern, compliant developments.",
    details: [
      "Comprehensive legal, title, and DCR / FSI / TDR feasibility study",
      "Transparent member entitlement and corpus structuring",
      "RERA-compliant documentation and milestone reporting",
      "Upcoming 60,000 sq. ft. Codename D mandate in Aundh, Pune",
    ],
    imageUrl: "/images/hero-architecture.jpg",
    href: "/redevelopment",
  },
  {
    slug: "plotting-land-development",
    title: "Plotting & Land Development",
    subtitle: "Infra-Ready Land Parcels",
    description:
      "Curating demarcated, infrastructure-backed plotted developments across scenic and high-growth corridors such as Mulshi and Saswad.",
    details: [
      "Mulshi & Saswad plotting initiatives with clear title diligence",
      "Demarcated land parcels with internal roads and utilities",
      "Project-specific structuring for long-term land banking & exit",
    ],
    imageUrl: "/images/project-plotting.jpg",
    href: "/land-plotting",
  },
  {
    slug: "industrial-logistics-development",
    title: "Industrial & Logistics Development",
    subtitle: "Warehousing & Built-to-Suit Parks",
    description:
      "Developing industrial parks, warehousing hubs, factory buildings, and built-to-suit facilities in manufacturing belts like Talegaon.",
    details: [
      "Industrial Parks, Grade-A Warehousing & Logistics Hubs",
      "Factory Buildings & Built-to-Suit Facilities for 3PL & manufacturing",
      "Featured 40-Acre Industrial & Logistics Park mandate in Talegaon, Pune",
    ],
    imageUrl: "/images/project-industrial.jpg",
    href: "/industrial-logistics",
  },
  {
    slug: "healthcare-real-estate",
    title: "Healthcare Real Estate",
    subtitle: "Clinical Infrastructure Development",
    description:
      "Developing and structuring multispeciality hospital buildings, medical centres, and diagnostic facilities for qualified healthcare operators.",
    details: [
      "Multispeciality Hospital Buildings, Medical Centres & Diagnostics",
      "Compliant floor plates, high-capacity MEP & medical gas zoning",
      "Real estate structuring only — clinical operations run by operators",
    ],
    imageUrl: "/images/project-healthcare.jpg",
    href: "/healthcare-real-estate",
  },
  {
    slug: "construction-project-management",
    title: "Construction & Project Management",
    subtitle: "Execution Discipline & Cost Control",
    description:
      "Contracting, engineering oversight, quality assurance, and schedule governance across complex residential and institutional builds.",
    details: [
      "Civil, structural, MEP & finishing execution discipline",
      "Cost engineering, billing control & schedule governance",
      "Underwriting backed by Viraj Projects' 30+ year execution pedigree",
    ],
    imageUrl: "/images/project-commercial.jpg",
    href: "/business/development",
  },
];

export const PROJECTS_PORTFOLIO: ProjectItem[] = [
  {
    slug: "shivay-residency-fursungi",
    name: "Shivay Residency",
    location: "Fursungi, Pune",
    category: "Residential",
    scale: "23,000 sq. ft.",
    status: "Ongoing",
    requiresConfirmation: false,
    summary:
      "Boutique residential development in Fursungi designed for functional urban living and efficient space planning.",
    description:
      "Shivay Residency represents ANV REEALTY's focused residential development footprint in Pune's eastern growth corridor at Fursungi, delivering 23,000 sq. ft. of thoughtfully planned residential spaces.",
    highlights: [
      "Scale: 23,000 sq. ft. residential development",
      "Location: Fursungi, Pune",
      "Current Status: Ongoing",
      "Focus on efficient layouts and timely execution",
    ],
    imageUrl: "/images/project-residential.jpg",
  },
  {
    slug: "lumina-towers-baner",
    name: "Lumina Towers",
    location: "Baner, Pune",
    category: "Residential",
    scale: "75,000 sq. ft.",
    status: "Ongoing",
    requiresConfirmation: false,
    summary:
      "Contemporary urban development in Baner positioned within one of West Pune's most established residential and commercial micro-markets.",
    description:
      "Located in Baner, Lumina Towers spans 75,000 sq. ft. and exemplifies ANV REEALTY's commitment to high-demand micro-markets with strong end-user and investor fundamentals.",
    highlights: [
      "Scale: 75,000 sq. ft.",
      "Location: Baner, Pune",
      "Current Status: Ongoing",
      "Prime West Pune connectivity and urban infrastructure",
    ],
    imageUrl: "/images/hero-architecture.jpg",
  },
  {
    slug: "classic-spine-road",
    name: "Classic",
    location: "Spine Road, Pune",
    category: "Commercial",
    scale: "1,20,000 sq. ft.",
    status: "To be confirmed",
    requiresConfirmation: true,
    summary:
      "Large-format 1,20,000 sq. ft. development opportunity along Pune's Spine Road corridor (project status subject to confirmation).",
    description:
      "Positioned along the strategic Spine Road belt, Classic is planned as a 1,20,000 sq. ft. development. Final project configuration and current execution status are subject to formal confirmation.",
    highlights: [
      "Scale: 1,20,000 sq. ft.",
      "Location: Spine Road, Pune",
      "Status: To be confirmed (subject to formal verification)",
    ],
    imageUrl: "/images/project-commercial.jpg",
  },
  {
    slug: "codename-d-aundh",
    name: "Codename D",
    location: "Aundh, Pune",
    category: "Redevelopment",
    scale: "60,000 sq. ft.",
    status: "Upcoming",
    requiresConfirmation: false,
    summary:
      "Upcoming 60,000 sq. ft. urban development in Aundh, one of Pune's most sought-after established neighbourhoods.",
    description:
      "Codename D is an upcoming 60,000 sq. ft. development in Aundh, combining prime location scarcity with disciplined architectural planning and capital structuring.",
    highlights: [
      "Scale: 60,000 sq. ft.",
      "Location: Aundh, Pune",
      "Current Status: Upcoming",
      "Prime established residential and mixed-use catchment",
    ],
    imageUrl: "/images/about-architecture.jpg",
  },
  {
    slug: "construction-contracting-mamurdi",
    name: "Construction Contracting",
    location: "Mamurdi, Pune",
    category: "Residential",
    scale: "₹150+ Cr project work",
    status: "Completed",
    requiresConfirmation: false,
    summary:
      "Large-scale construction contracting execution at Mamurdi representing ₹150+ Cr in completed project work.",
    description:
      "Delivered at Mamurdi along the Mumbai–Pune Expressway corridor, this completed construction contracting mandate demonstrates institutional execution capacity across ₹150+ Cr of project work.",
    highlights: [
      "Scale: ₹150+ Cr project work",
      "Location: Mamurdi, Pune",
      "Status: Completed",
      "Demonstrated large-format civil and structural execution",
    ],
    imageUrl: "/images/project-residential.jpg",
  },
  {
    slug: "industrial-logistics-park-talegaon",
    name: "Industrial & Logistics Park",
    location: "Talegaon, Pune",
    category: "Industrial",
    scale: "40 acres",
    status: "Ongoing",
    requiresConfirmation: true,
    summary:
      "40-acre Industrial & Logistics Park association at Talegaon, subject to confirmation of current phase status.",
    description:
      "Situated in the Talegaon manufacturing and logistics corridor, this 40-acre industrial and logistics park association is structured for warehousing, light manufacturing, and built-to-suit facilities. Current status is subject to formal confirmation.",
    highlights: [
      "Scale: 40 acres",
      "Location: Talegaon, Pune",
      "Status: Ongoing (association; current status subject to confirmation)",
      "Strategic proximity to MIDC Talegaon and highway freight corridors",
    ],
    imageUrl: "/images/project-industrial.jpg",
  },
  {
    slug: "residential-development-nibm",
    name: "Residential Development",
    location: "NIBM, Pune",
    category: "Residential",
    scale: "27,000 sq. ft.",
    status: "Ongoing",
    requiresConfirmation: false,
    summary:
      "Ongoing 27,000 sq. ft. residential development in Pune's established NIBM Road micro-market.",
    description:
      "An ongoing 27,000 sq. ft. residential project at NIBM, catering to South Pune's steady end-user demand with balanced architectural proportions and functional amenities.",
    highlights: [
      "Scale: 27,000 sq. ft.",
      "Location: NIBM, Pune",
      "Current Status: Ongoing",
    ],
    imageUrl: "/images/project-residential.jpg",
  },
  {
    slug: "plotting-initiatives-mulshi-saswad",
    name: "Plotting Initiatives",
    location: "Mulshi & Saswad, Pune",
    category: "Plotting",
    scale: "Multiple opportunities",
    status: "As per project",
    requiresConfirmation: false,
    summary:
      "Curated land and plotting initiatives across Mulshi and Saswad offering demarcated parcels with infrastructure planning.",
    description:
      "Across the scenic Mulshi valley and high-potential Saswad corridor, ANV REEALTY participates in land aggregation and plotting initiatives tailored for long-term land banking and end-user ownership.",
    highlights: [
      "Scale: Multiple opportunities",
      "Locations: Mulshi & Saswad, Pune",
      "Status: As per project",
      "Focus on clear title diligence and basic infrastructure readiness",
    ],
    imageUrl: "/images/project-plotting.jpg",
  },
];

export const VIRAJ_PROJECTS_CREDENTIALS = {
  heading: "Construction Knowledge. Development Perspective.",
  subheading: "Strategic Association with Viraj Projects",
  established: "2001",
  projectsCompleted: "75+ projects undertaken and completed",
  exposure:
    "Residential, commercial, IT, industrial and infrastructure exposure",
  disclaimer:
    "The credentials and selected execution examples below represent Viraj Projects' execution portfolio and management-level association experience, and are distinct from projects independently completed by ANV REEALTY.",
  selectedExamples: [
    {
      name: "Megapolis – Pegasus Properties",
      location: "Hinjewadi, Pune",
      sector: "Large-Scale Residential Township",
    },
    {
      name: "Kumar Planet IT Building",
      location: "Hadapsar, Pune",
      sector: "Commercial & IT Infrastructure",
    },
    {
      name: "Bajaj Brand View",
      location: "Wakdewadi, Pune",
      sector: "Commercial Office",
    },
    {
      name: "Godrej Eternity",
      location: "Bengaluru",
      sector: "Residential Development",
    },
    {
      name: "John Deere Laboratory Infrastructure & Test Tracks",
      location: "Sanaswadi, Pune",
      sector: "Industrial & Testing Infrastructure",
    },
  ],
};

export const INVESTOR_CORRIDOR_JOURNEY = [
  {
    step: "01",
    title: "Opportunity Identification",
    description:
      "Sourcing land, redevelopment mandates, bulk inventory, and project equity opportunities with clear micro-market fundamentals.",
  },
  {
    step: "02",
    title: "Due Diligence & Feasibility",
    description:
      "Technical, legal, title, regulatory, and financial feasibility assessment before capital commitment.",
  },
  {
    step: "03",
    title: "Investment Structuring",
    description:
      "Designing project-specific participation formats—equity, co-acquisition, joint development, or SPV structures—aligned with applicable regulations.",
  },
  {
    step: "04",
    title: "Co-Investor Participation",
    description:
      "Onboarding aligned individual, HNI, family office, and institutional partners through transparent documentation.",
  },
  {
    step: "05",
    title: "Capital Deployment",
    description:
      "Milestone-linked deployment into land acquisition, approvals, construction execution, or bulk inventory procurement.",
  },
  {
    step: "06",
    title: "Project Monitoring",
    description:
      "Ongoing engineering supervision, cost governance, statutory compliance tracking, and periodic stakeholder updates.",
  },
  {
    step: "07",
    title: "Monetisation & Exit",
    description:
      "Structured value realisation via retail sales, institutional leasing, or strategic asset divestment.",
  },
];

export const PARTNER_TYPES = [
  {
    title: "Real Estate Developers",
    description:
      "Joint development, co-investment, and structured capital or execution partnerships for residential and commercial projects.",
    enquiryType: "Real Estate Developer",
  },
  {
    title: "Landowners",
    description:
      "Outright land sale, joint development agreements (JDA), and revenue-sharing partnerships across Pune and Maharashtra.",
    enquiryType: "Landowner",
  },
  {
    title: "Builders Requiring Bulk Inventory Buyers",
    description:
      "Negotiated wholesale acquisition of residential or commercial inventory to accelerate project cash flows.",
    enquiryType: "Bulk Inventory Partner",
  },
  {
    title: "Contractors",
    description:
      "Civil, structural, MEP, and finishing contracting collaborations alongside barter-linked inventory models.",
    enquiryType: "Contractor",
  },
  {
    title: "Construction Material Suppliers",
    description:
      "Strategic procurement and barter-based supply arrangements for steel, cement, finishing, and building materials.",
    enquiryType: "Material Supplier",
  },
  {
    title: "Housing Societies",
    description:
      "Transparent, feasibility-backed redevelopment partnerships for cooperative housing societies in prime urban neighbourhoods.",
    enquiryType: "Housing Society",
  },
  {
    title: "Industrial Operators",
    description:
      "Built-to-suit manufacturing facilities, warehousing, and industrial park land or lease requirements.",
    enquiryType: "Industrial Operator",
  },
  {
    title: "Healthcare Operators",
    description:
      "Long-term lease, built-to-suit hospital buildings, and medical centre infrastructure partnerships.",
    enquiryType: "Healthcare Operator",
  },
  {
    title: "Individual & Institutional Investors",
    description:
      "Project-specific co-investment opportunities via the ANV Investor Corridor, subject to applicable regulatory review.",
    enquiryType: "Investor Partner",
  },
];

export const INITIAL_INSIGHTS: InsightItem[] = [
  {
    slug: "integrated-real-estate-lifecycle-value-creation",
    title: "Beyond Bricks: Value Creation Across the Real Estate Lifecycle",
    category: "Development Strategy",
    excerpt:
      "Why participating across land sourcing, construction execution, and inventory aggregation creates stronger risk-adjusted resilience than single-stage development.",
    content: [
      "Conventional real estate firms often operate in narrow silos—focusing solely on land brokerage, pure contracting, or retail development. While each stage carries its own margin profile, single-stage participants remain exposed to cyclical bottlenecks.",
      "An integrated enterprise participates across the full lifecycle: acquiring land at disciplined basis, structuring capital efficiently, governing construction quality and timelines, aggregating bulk or barter-linked inventory, and planning monetisation channels early.",
      "In high-growth urban regions like Pune—spanning Baner, Aundh, Fursungi, Talegaon, and Mulshi—this multi-stage visibility enables more resilient underwriting and flexible exit pathways.",
    ],
    imageUrl: "/images/about-architecture.jpg",
    readTime: "4 min read",
    publishedAt: "2026-11-15",
  },
  {
    slug: "barter-and-bulk-inventory-aggregation-in-indian-real-estate",
    title: "Bulk & Barter Inventory Aggregation as a Capital Efficiency Lever",
    category: "Asset Aggregation",
    excerpt:
      "How negotiated wholesale inventory acquisition and construction-linked barter transactions align incentives between developers, contractors, and capital partners.",
    content: [
      "Liquidity timing is one of the defining challenges in mid-to-large real estate development. Developers frequently need upfront construction velocity or material supply before retail sales reach peak momentum.",
      "Bulk inventory acquisition and barter-based inventory structuring address this gap directly: capital partners or execution-linked entities acquire demarcated units at negotiated entry terms in exchange for liquidity, contracting, or material supply.",
      "When underpinned by sound legal documentation and realistic micro-market absorption analysis, asset aggregation creates mutually beneficial alignment across the value chain.",
    ],
    imageUrl: "/images/project-commercial.jpg",
    readTime: "5 min read",
    publishedAt: "2026-10-28",
  },
  {
    slug: "pune-industrial-and-healthcare-real-estate-corridors",
    title: "Institutional Infrastructure: Industrial Parks & Healthcare Real Estate",
    category: "Sector Focus",
    excerpt:
      "Examining the structural demand drivers behind built-to-suit warehousing in Talegaon and purpose-built clinical real estate in urban Pune.",
    content: [
      "Beyond residential housing, institutional real estate demand in Maharashtra is increasingly anchored by two specialised asset classes: industrial/logistics infrastructure and healthcare real estate.",
      "Manufacturing and logistics corridors such as Talegaon benefit from highway connectivity, MIDC ecosystems, and built-to-suit warehousing requirements. Meanwhile, urban healthcare operators require purpose-built hospital and diagnostic premises without locking up their operating capital in land and construction.",
      "By separating real estate development and ownership from specialised clinical operations, developers can deliver compliant healthcare spaces while qualified medical operators focus on patient care.",
    ],
    imageUrl: "/images/project-industrial.jpg",
    readTime: "5 min read",
    publishedAt: "2026-10-05",
  },
];
