import { SolutionItem, OEMPartner, SectorItem, UniversityErpModule } from '../types';
import { APP_IMAGES } from '../assets/images';

export const COMPANY_DETAILS = {
  legalName: 'Infobeyond Technologies Pvt Ltd',
  shortName: 'IBTPL',
  tagline: "Powering India's Institutions & Enterprises with Integrated IT & ELV Solutions",
  subTagline: 'Your Trusted Multi-OEM Systems Integration & Digital Transformation Partner',
  address: '243, 1, Shakti Khand, Sector 10, Indirapuram, Ghaziabad, Uttar Pradesh 201014, India',
  city: 'Ghaziabad, NCR / Delhi',
  country: 'India',
  phone: '+91 9341413753',
  phoneRaw: '9341413753',
  email: 'info@infobeyond.in',
  salesEmail: 'sales@infobeyond.in',
  supportEmail: 'support@infobeyond.in',
  businessHours: 'Monday – Saturday: 9:00 AM – 5:00 PM IST',
  establishedYear: '2012',
  experienceYears: '12+',
  projectsCompleted: '150+',
  institutionsServed: '45+',
  oemPartnersCount: '20+',
  uptimeSla: '99.9%',
  whatsappLink: 'https://wa.me/919341413753?text=Hello%20Infobeyond%20Technologies,%20I%20would%20like%20to%20inquire%20about%20your%20IT%20and%20ELV%20solutions.',
};

export const STATS = [
  {
    value: '12+',
    label: 'Years of Systems Integration',
    subtext: 'Delivering end-to-end IT & ELV excellence across India',
  },
  {
    value: '150+',
    label: 'Turnkey Projects Delivered',
    subtext: 'Campuses, enterprise HQs, data centers & public entities',
  },
  {
    value: '20+',
    label: 'Global OEM Alliances',
    subtext: 'Authorized multi-brand procurement & SLA warranty',
  },
  {
    value: '99.9%',
    label: 'Network & SLA Reliability',
    subtext: 'Managed NOC monitoring & preventive maintenance',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'elv-systems',
    title: 'ELV Systems & Smart Infrastructure',
    badge: 'Core Specialization',
    category: 'elv',
    imageUrl: APP_IMAGES.elvCommandCenter,
    shortDescription: 'Comprehensive Extra Low Voltage solutions including AI CCTV surveillance, biometrics, fire alarm, PA systems, and structured optic cabling.',
    fullDescription: 'IBTPL designs, procures, and executes turnkey Extra Low Voltage (ELV) and integrated building management systems for multi-acre university campuses, corporate headquarters, and high-security industrial facilities.',
    iconName: 'ShieldCheck',
    keyFeatures: [
      'AI-Powered IP Video Surveillance (CCTV, ANPR & Perimeter Intrusion)',
      'Biometric Access Control, Smart Card Systems & Motorized Turnstiles',
      'Addressable Fire Alarm, Detection & Clean Agent Gas Suppression',
      'Public Address (PA) & Background Music (BGM) with Zone Control',
      'Building Automation Systems (BMS) & Energy Optimization',
      'End-to-End Structured Cabling (Cat6A / Cat7 / OFC Backbone)'
    ],
    oemPartners: ['Hikvision', 'Honeywell', 'Schneider Electric', 'Matrix Comsec', 'CP Plus', 'CommScope'],
    deliverables: [
      'Detailed BOQ & CAD Layout Architecture',
      'Multi-Vendor Equipment Procurement',
      'On-site Conduit & Cable Pulling Rigour',
      'Central Control Command Center Setup',
      'Compliance Certification & Handover'
    ],
    idealFor: 'University Campuses, Corporate Offices, Manufacturing Plants, Data Centers, and Hospitals'
  },
  {
    id: 'wan-connectivity',
    title: 'WAN & Enterprise Connectivity',
    badge: 'Carrier-Agnostic',
    category: 'network',
    imageUrl: APP_IMAGES.fiberNetworkRack,
    shortDescription: 'High-availability enterprise networking, 1:1 Internet Leased Lines (ILL), SD-WAN architectures, and high-density campus Wi-Fi.',
    fullDescription: 'From high-speed symmetrical leased lines to multi-branch SD-WAN fabrics, IBTPL guarantees mission-critical network throughput, low latency, and zero-trust perimeter defense for geographically distributed institutions.',
    iconName: 'Network',
    keyFeatures: [
      '1:1 Symmetrical Internet Leased Lines (ILL) with Dual-Homed Redundancy',
      'SD-WAN Architecture for Seamless Multi-Branch & Cloud Orchestration',
      'MPLS VPNs & Point-to-Point Wireless / RF Backhauls',
      'High-Density Campus Wi-Fi 6 / Wi-Fi 7 with Central Controller',
      'Next-Gen Firewall (NGFW) & Unified Threat Management (UTM)',
      'Bandwidth Aggregation, Traffic Shaping & QoS Policy Enforcement'
    ],
    oemPartners: ['Cisco', 'Fortinet', 'Aruba Networks', 'Sophos', 'Ubiquiti', 'D-Link'],
    deliverables: [
      'RF & Network Site Heatmap Surveys',
      'Carrier Interconnect & Cross-Connect Sourcing',
      'Next-Gen Firewall Rule Configuration',
      '24/7 Bandwidth & Packet Loss Telemetry',
      'Guaranteed 4-Hour MTTR On-Site Support'
    ],
    idealFor: 'Higher-Ed Campuses, Multi-branch Enterprises, Retail Chains, and Remote Facilities'
  },
  {
    id: 'university-erp',
    title: 'Integrated University Management ERP',
    badge: 'Education Flagship',
    category: 'erp',
    imageUrl: APP_IMAGES.smartUniversity,
    shortDescription: 'Complete academic, administrative, fee collection, hostel, library, and examination automation ERP for Indian higher education institutions.',
    fullDescription: 'A modular, cloud-ready ERP platform engineered specifically to satisfy NAAC, NIRF, and NEP 2020 regulatory standards, empowering deans, registrars, faculty, and students with transparent, paperless workflows.',
    iconName: 'GraduationCap',
    keyFeatures: [
      'Paperless Online Admissions, Merit Ranking & Counseling Portal',
      'Automated Multi-Gateway Fee Collection & Real-Time Reconciliation',
      'Outcome-Based Education (OBE) & CBCS Curriculum Mapping',
      'End-to-End Examination Controller, Gradebook & Digital Transcripts',
      'Hostel Accommodation, Mess Management & Biometric Attendance',
      'Digital Library Management (Koha/RFID integration & OPAC)'
    ],
    oemPartners: ['Microsoft Azure', 'AWS Cloud', 'Linux RedHat', 'PostgreSQL / SQL Server'],
    deliverables: [
      'Legacy University Data Migration & Scrubbing',
      'Role-Based Role Access (Registrar, HOD, Faculty, Student, Parent)',
      'Mobile Apps for Android & iOS with Push Notifications',
      'Integration with Government DigiLocker & ABC ID',
      'Dedicated On-Campus Staff Training & Change Management'
    ],
    idealFor: 'State & Private Universities, Engineering Colleges, Medical Institutes, and Multi-Institute Group of Institutions'
  },
  {
    id: 'enterprise-software',
    title: 'Enterprise Software Solutions',
    badge: 'Custom & Cloud',
    category: 'software',
    imageUrl: APP_IMAGES.enterpriseCloud,
    shortDescription: 'Tailored enterprise software, document management (DMS), Microsoft 365 / Google Workspace deployment, and hybrid cloud migration.',
    fullDescription: 'IBTPL delivers business software engineering and SaaS rollout services that streamline organizational workflows, ensure data governance, and modernize legacy IT workloads onto secure cloud architectures.',
    iconName: 'Boxes',
    keyFeatures: [
      'Custom Workflow Automation & Internal Process Portals',
      'Enterprise Document Management & Digital Signature Systems (DMS)',
      'M365 & Google Workspace Deployment with Security Policies',
      'Hybrid Cloud Infrastructure Migration (AWS, Azure & Private Cloud)',
      'Automated Data Backup, Replication & Disaster Recovery (DR)',
      'Enterprise CRM, Asset Management & Helpdesk Ticketing'
    ],
    oemPartners: ['Microsoft', 'Google Cloud', 'Veeam', 'Red Hat', 'Acronis'],
    deliverables: [
      'System Architecture Blueprint & Security Audits',
      'Tenant Setup, Domain Identity & SSO Integration',
      'Data Loss Prevention (DLP) Policy Implementation',
      'Continuous Cloud Optimization & FinOps Consulting'
    ],
    idealFor: 'Corporates, Financial Services, Public Sector Undertakings (PSUs), and Logistics Providers'
  },
  {
    id: 'it-infrastructure',
    title: 'IT Infrastructure, Servers & Compute',
    badge: 'Hardware Tier-1',
    category: 'hardware',
    imageUrl: APP_IMAGES.heroDatacenter,
    shortDescription: 'Enterprise rack & blade servers, high-performance workstations, SAN/NAS storage, data center switches, and industrial online UPS.',
    fullDescription: 'Leveraging our direct partnerships with top-tier global hardware manufacturers, IBTPL provides right-sized compute, storage, and power conditioning hardware with authorized OEM warranties and custom configuration.',
    iconName: 'Server',
    keyFeatures: [
      'Enterprise Rack & Blade Compute (Dell PowerEdge, HPE, Lenovo)',
      'Precision CAD, 3D Rendering & Engineering Workstations',
      'Scalable Storage Arrays (All-Flash, Hybrid SAN/NAS & Unified Storage)',
      'Data Center Core, Distribution & Top-of-Rack Fiber Switches',
      'Online Modular UPS Power Conditioning & Thermal Management',
      'Server Virtualization (VMware vSphere, Proxmox, Hyper-V)'
    ],
    oemPartners: ['Dell Technologies', 'HPE', 'Lenovo', 'APC by Schneider', 'Eaton', 'Vertiv'],
    deliverables: [
      'Compute Capacity Sizing & Workload Benchmarking',
      'Factory Direct Hardware Sourcing with OEM Support Packs',
      'Rack Mounting, Clean Cable Dressing & Thermal Balancing',
      'RAID Configuration, Hypervisor Clustering & SAN Provisioning'
    ],
    idealFor: 'Data Centers, Engineering Labs, Research Labs, Enterprise HQ Server Rooms, and Media Production'
  },
  {
    id: 'consulting-support',
    title: 'IT Consulting & Managed AMC Services',
    badge: 'Lifecycle SLA',
    category: 'consulting',
    imageUrl: APP_IMAGES.itEngineeringTeam,
    shortDescription: 'Comprehensive Annual Maintenance Contracts (CAMC/AMC), 24/7 remote NOC monitoring, IT infrastructure audits, and multi-vendor SLA support.',
    fullDescription: 'Protect your technology investments with IBTPL’s certified engineers. We take single-point responsibility for your multi-brand infrastructure, minimizing downtime and optimizing operational expenditure.',
    iconName: 'Headset',
    keyFeatures: [
      'Comprehensive & Non-Comprehensive AMC / CAMC Contracts',
      '24/7 Network Operations Center (NOC) & Infrastructure Telemetry',
      'Vulnerability Assessment & Penetration Testing (VAPT) Audits',
      'On-Demand L1/L2/L3 Resident Engineers for Large Campuses',
      'Multi-Vendor OEM Warranty Coordination & Spare Parts Buffer',
      'IT Budgeting, Lifecycle Refresh Planning & Green IT Decommissioning'
    ],
    oemPartners: ['Multi-OEM Authorized Service Channels', 'Certified Engineers'],
    deliverables: [
      'Guaranteed SLA (4-Hour Response, 8-Hour Resolution in NCR)',
      'Quarterly Preventive Maintenance & Firmware Updates',
      'Monthly Health Check & Incident Performance Dashboards',
      'Dedicated Technical Account Manager (TAM)'
    ],
    idealFor: 'Institutions seeking hassle-free operations without maintaining expensive in-house IT departments'
  }
];

export const UNIVERSITY_ERP_MODULES: UniversityErpModule[] = [
  {
    id: 'admissions',
    title: 'Admissions & Enrollment',
    subtitle: 'End-to-End Student Acquisition',
    iconName: 'UserCheck',
    capabilities: [
      'Customizable Online Application Form with Document Upload',
      'Automated Merit List Calculation & Reservation Quota Rules',
      'Seat Allocation, Spot Counseling & Instant Token Generation',
      'Integrated SMS/Email Verification and WhatsApp Alerts'
    ],
    benefit: 'Eliminates paper admission queues and cuts admission processing cycle time by 75%.'
  },
  {
    id: 'fees-finance',
    title: 'Smart Fee Collection & Accounting',
    subtitle: 'Zero-Reconciliation Revenue Engine',
    iconName: 'CreditCard',
    capabilities: [
      'Multi-Bank Payment Gateway Integration (UPI, Netbanking, Cards, EMI)',
      'Automated Fee Head Breakdown (Tuition, Hostel, Exam, Lab, Transport)',
      'Scholarship, Waiver, Concession & Instalment Management',
      'Instant Auto-Generated GST Invoices & Tally/ERP Integration'
    ],
    benefit: '100% automated bank reconciliation with real-time defalcation checks and zero manual slip errors.'
  },
  {
    id: 'academics-obe',
    title: 'Academics & OBE Curriculum',
    subtitle: 'NEP 2020 & NAAC Compliance',
    iconName: 'BookOpen',
    capabilities: [
      'Outcome-Based Education (OBE) with PO, PSO & CO Attainment Mapping',
      'Choice-Based Credit System (CBCS) Course Selection & Timetable Builder',
      'Faculty Daily Lesson Plans, Syllabus Tracking & Digital Attendance',
      'Student Feedback Collection with Real-Time Analytics for Accreditations'
    ],
    benefit: 'One-click generation of institutional data reports required for NAAC, NIRF, and NBA accreditations.'
  },
  {
    id: 'examination',
    title: 'Examination & Gradebook Controller',
    subtitle: 'Secure & Tamper-Proof Assessment',
    iconName: 'Award',
    capabilities: [
      'Admit Card / Hall Ticket Generation with Barcode & Photo',
      'Internal Assessment (IA) & Continuous Evaluation Marks Entry',
      'Grace Marks, Moderation Rules & CGPA/SGPA Calculation Algorithms',
      'Digital Marksheets, Transcripts & NAD/DigiLocker Integration'
    ],
    benefit: 'Publish error-free semester examination results in days instead of months.'
  },
  {
    id: 'hostel-mess',
    title: 'Hostel, Mess & Transport',
    subtitle: 'Campus Residential Automation',
    iconName: 'Home',
    capabilities: [
      'Room & Bed Allocation with Inventory Checklist',
      'Biometric In/Out Gate Pass & Parent Notification System',
      'Mess Diet Management, Meal Coupons & Dietary Tracking',
      'Campus Bus Route Management with GPS Vehicle Telemetry'
    ],
    benefit: 'Complete transparency in hostel occupancy, mess logistics, and 24/7 student safety monitoring.'
  },
  {
    id: 'library',
    title: 'Digital Library & RFID Integration',
    subtitle: 'Modern Knowledge Hub Management',
    iconName: 'Library',
    capabilities: [
      'Koha Open-Source Compatibility & MARC21 Cataloging',
      'RFID Gate Security, Self-Issue Kiosk & Smart Return Drop-Boxes',
      'Online Public Access Catalog (OPAC) with Mobile Search',
      'Automated Overdue Fine Calculation & Digital eBook Repository'
    ],
    benefit: 'Zero inventory loss with automated book tracking and frictionless student self-checkout.'
  }
];

export const OEM_PARTNERS: OEMPartner[] = [
  {
    id: 'dell',
    name: 'Dell Technologies',
    category: 'Compute & Storage',
    description: 'PowerEdge Enterprise Servers, Precision Workstations, Latitude Business Laptops, and Dell EMC Storage Arrays.',
    specialization: 'Rack Servers, Workstations & Enterprise SAN',
    logoPlaceholder: 'DELL'
  },
  {
    id: 'hpe',
    name: 'Hewlett Packard Enterprise (HPE)',
    category: 'Compute & Storage',
    description: 'ProLiant Compute Platforms, HPE Nimble/Alletra Storage, and HPE Aruba Enterprise Switches.',
    specialization: 'ProLiant Servers & High-Density Storage',
    logoPlaceholder: 'HPE'
  },
  {
    id: 'lenovo',
    name: 'Lenovo ISG',
    category: 'Compute & Storage',
    description: 'ThinkSystem High-Performance Servers, ThinkStation Workstations, and Enterprise Storage Systems.',
    specialization: 'ThinkSystem Compute & Edge Devices',
    logoPlaceholder: 'LENOVO'
  },
  {
    id: 'cisco',
    name: 'Cisco Systems',
    category: 'Networking & Security',
    description: 'Catalyst Core & Edge Switches, Meraki Cloud Wi-Fi, Firepower NGFW, and Enterprise Routers.',
    specialization: 'Enterprise Switching, Routing & Cloud Wi-Fi',
    logoPlaceholder: 'CISCO'
  },
  {
    id: 'fortinet',
    name: 'Fortinet',
    category: 'Networking & Security',
    description: 'FortiGate Next-Generation Firewalls, FortiSwitch, FortiAP, and Secure SD-WAN Architectures.',
    specialization: 'FortiGate NGFW & Secure SD-WAN',
    logoPlaceholder: 'FORTINET'
  },
  {
    id: 'aruba',
    name: 'Aruba Networks (HPE)',
    category: 'Networking & Security',
    description: 'High-Density Campus Wi-Fi 6/6E Access Points, Aruba CX Switches, and ClearPass Policy Manager.',
    specialization: 'Campus Wireless & Network Access Control',
    logoPlaceholder: 'ARUBA'
  },
  {
    id: 'sophos',
    name: 'Sophos',
    category: 'Networking & Security',
    description: 'Sophos XGS Next-Gen Firewalls, Synchronized Security, and Intercept X Endpoint Protection.',
    specialization: 'Cybersecurity, Firewall & Endpoint Defense',
    logoPlaceholder: 'SOPHOS'
  },
  {
    id: 'hikvision',
    name: 'Hikvision',
    category: 'ELV & Surveillance',
    description: 'AI DeepinView CCTV Cameras, Network Video Recorders (NVR), Face Recognition Terminals, and VMS.',
    specialization: 'IP Surveillance, AI Analytics & Access Control',
    logoPlaceholder: 'HIKVISION'
  },
  {
    id: 'honeywell',
    name: 'Honeywell Building Solutions',
    category: 'ELV & Surveillance',
    description: 'Intelligent Addressable Fire Alarm Systems, Voice Evacuation PA Systems, and Building Management (BMS).',
    specialization: 'Fire Detection, PA Systems & BMS Automation',
    logoPlaceholder: 'HONEYWELL'
  },
  {
    id: 'matrix',
    name: 'Matrix Comsec',
    category: 'ELV & Surveillance',
    description: 'COSEC Biometric Time-Attendance, Access Control, IP Video Surveillance, and IP-PBX Telephony.',
    specialization: 'Biometric Access, Time Attendance & Telecom',
    logoPlaceholder: 'MATRIX'
  },
  {
    id: 'schneider',
    name: 'Schneider Electric / APC',
    category: 'Power & Infrastructure',
    description: 'Smart-UPS Online Modular Power Conditioning, Data Center Racks, PDUs, and Precision Cooling.',
    specialization: 'Online UPS, Data Center Racks & Power',
    logoPlaceholder: 'SCHNEIDER'
  },
  {
    id: 'commscope',
    name: 'CommScope / Systimax',
    category: 'Power & Infrastructure',
    description: 'Structured Copper Cabling (Cat6 / Cat6A), Fiber Optic Trunks, Patch Panels, and Cable Management.',
    specialization: 'Structured Cabling & High-Speed Fiber Backbone',
    logoPlaceholder: 'COMMSCOPE'
  }
];

export const SECTORS: SectorItem[] = [
  {
    id: 'higher-education',
    title: 'Higher Education & Universities',
    tagline: 'Empowering Smart, Connected & Paperless Campuses',
    description: 'From 50-acre multi-faculty universities to premier engineering and medical institutes, we deliver end-to-end IT backbone, campus-wide Wi-Fi, automated ERP software, and perimeter surveillance.',
    iconName: 'GraduationCap',
    imageUrl: APP_IMAGES.smartUniversity,
    solutionsProvided: [
      'University Management ERP (Admissions, Fees, Exams, LMS)',
      'High-Density Campus-Wide Wi-Fi 6 & 1:1 Internet Leased Lines',
      'Hostel & Gate Biometric Access Control & Turnstiles',
      'Campus-wide AI CCTV Surveillance & Command Center'
    ],
    highlight: '45+ Higher Education Campuses Empowered'
  },
  {
    id: 'corporate-enterprise',
    title: 'Mid-Market & Large Enterprises',
    tagline: 'Resilient Infrastructure for Uninterrupted Operations',
    description: 'Architecting high-throughput SD-WAN networks, data center compute clusters, secure remote access, and comprehensive AMC services for growing enterprises.',
    iconName: 'Building2',
    imageUrl: APP_IMAGES.corporateOffice,
    solutionsProvided: [
      'Multi-Location SD-WAN & Symmetrical Leased Lines',
      'Enterprise Servers (Dell/HPE/Lenovo) & SAN Storage',
      'Boardroom AV, Video Conferencing & Access Control',
      '24/7 Managed NOC & Comprehensive IT Maintenance (CAMC)'
    ],
    highlight: '99.9% Uptime Guarantee Across Branches'
  },
  {
    id: 'public-sector',
    title: 'Public Sector & Government',
    tagline: 'Secure, Compliant & Certified Public Integrations',
    description: 'Deploying high-security network architectures, CCTV surveillance grids, structured cabling, and centralized public command centers compliant with government norms.',
    iconName: 'Landmark',
    imageUrl: APP_IMAGES.bankingFinance,
    solutionsProvided: [
      'High-Security Structured Cabling & Fiber Backbones',
      'Next-Gen Firewalls & Air-Gapped Network Enclaves',
      'Public Address Systems & Emergency Announcement Arrays',
      'Tier-1 Server & Workstation Procurement via GeM/Tenders'
    ],
    highlight: 'Adherent to Strict Government Compliance Standards'
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Hospital Campuses',
    tagline: 'Life-Critical Network & Facility Infrastructure',
    description: 'Zero-downtime network infrastructure, nurse call systems, patient record servers, and precision access control for multispecialty hospital chains.',
    iconName: 'Activity',
    imageUrl: APP_IMAGES.healthcareHospital,
    solutionsProvided: [
      'Zero-Failover Network Switching for Medical Diagnostic Equipment',
      'Isolated Wi-Fi for Patient Portals & Clinical Devices',
      'Sensitive Ward Access Control & Fire Suppression',
      'High-Reliability PACS / EMR Storage Infrastructure'
    ],
    highlight: 'Life-Critical 24/7 Support Readiness'
  },
  {
    id: 'smart-facilities',
    title: 'Smart Real Estate & Manufacturing',
    tagline: 'Intelligent Extra Low Voltage Building Automation',
    description: 'Integrating industrial surveillance, boom barriers, license plate recognition (ANPR), and building energy management for commercial tech parks.',
    iconName: 'Factory',
    imageUrl: APP_IMAGES.manufacturingFacility,
    solutionsProvided: [
      'ANPR Vehicle Boom Barriers & Smart Parking Automation',
      'Perimeter Intrusion Detection & Thermal CCTV',
      'Building Energy Management (BMS) & Fire Safety Automation',
      'Industrial-Grade Fiber Switching & Noise-Tolerant Cabling'
    ],
    highlight: 'End-to-End Turnkey Civil-IT Execution'
  }
];

export const DIFFERENTIATORS = [
  {
    id: 'multi-oem',
    title: 'True Multi-OEM Freedom',
    description: 'We are never locked into a single manufacturer. We objectively evaluate Dell, HPE, Lenovo, Cisco, Fortinet, Hikvision, and Honeywell to design the exact best-fit solution for your budget and performance requirements.',
    iconName: 'Shuffle'
  },
  {
    id: 'turnkey-lifecycle',
    title: 'Single-Point Turnkey Accountability',
    description: 'From initial CAD design, fiber trenching, and OEM procurement to software rollout, server configuration, and 24/7 SLA maintenance—you deal with one accountable partner, never finger-pointing vendors.',
    iconName: 'GitMerge'
  },
  {
    id: 'education-depth',
    title: 'Deep Education Sector Specialization',
    description: 'We understand the unique complexities of Indian higher education: NAAC criteria, NEP 2020 compliance, multi-bank fee reconciliation, hostel discipline, and high-density student Wi-Fi concurrency.',
    iconName: 'Award'
  },
  {
    id: 'pan-india-support',
    title: 'Rapid Pan-India & NCR Field Reach',
    description: 'Headquartered in Ghaziabad (Delhi NCR) with certified deployment engineers and an extensive spare parts buffer, we guarantee 4-hour on-site response times for critical network and server outages.',
    iconName: 'MapPin'
  }
];

export const TESTIMONIALS = [
  {
    quote: "Infobeyond completely overhauled our 35-acre university campus network and installed our entire ELV surveillance backbone. Their multi-OEM approach saved us substantial capital expenditure while giving us enterprise-grade Cisco and Fortinet reliability.",
    author: "Prof. R. K. Sharma",
    role: "Registrar & Director of IT",
    organization: "Leading Technical University, NCR"
  },
  {
    quote: "The University Management ERP delivered by IBTPL digitized our entire admission and examination workflow. Publishing semester results and managing online fee collections across 12,000+ students is now completely seamless.",
    author: "Dr. Ananya Verma",
    role: "Dean of Academics",
    organization: "Multi-Institute Educational Group, Uttar Pradesh"
  },
  {
    quote: "Managing SD-WAN connectivity and server hardware across our 14 regional branches was a constant bottleneck until IBTPL took over our infrastructure AMC. Their proactive NOC telemetry and swift support have been invaluable.",
    author: "Virendra Singh",
    role: "VP - Information Technology",
    organization: "National Logistics & Supply Chain Enterprise"
  }
];

export const FAQ_ITEMS = [
  {
    question: "Why should we choose a Multi-OEM Systems Integrator over buying directly from a single brand?",
    answer: "A single OEM will always push only their proprietary catalog, often resulting in overpriced components or mismatched specs. As a certified multi-OEM systems integrator, IBTPL blends best-of-breed hardware (e.g., Dell servers + Cisco switching + Hikvision AI surveillance + Fortinet firewalls) to provide superior performance, lower total cost of ownership (TCO), and a single point of warranty contact."
  },
  {
    question: "Can IBTPL handle turnkey projects including civil conduit, cabling, and software setup?",
    answer: "Yes. IBTPL specializes in complete turnkey execution. We manage site surveys, CAD layouts, physical conduit and fiber trenching, equipment rack-mounting, software installation, staff training, and final handover with certified test reports."
  },
  {
    question: "Is your University Management ERP compatible with NEP 2020 and NAAC requirements?",
    answer: "Absolutely. Our Campus360 ERP includes built-in Outcome-Based Education (OBE) mapping, Program Outcome (PO) and Course Outcome (CO) attainment calculation, Choice Based Credit System (CBCS) elective structures, and instant export of institutional reports required for NAAC, NIRF, and NBA compliance."
  },
  {
    question: "What are your standard support SLA and response times?",
    answer: "For institutions and enterprises under our Comprehensive AMC (CAMC), we provide 24/7 remote monitoring with a 15-minute remote triage SLA and a guaranteed 4-hour on-site response time within Delhi NCR / Western UP, backed by local inventory buffers."
  },
  {
    question: "Where is Infobeyond Technologies located and how can we schedule a site visit?",
    answer: "Our corporate office is located at 243, 1, Shakti Khand, Sector 10, Indirapuram, Ghaziabad, UP 201014. You can reach our engineering desk directly at +91 9341413753 or request a consultation via our online portal."
  }
];
