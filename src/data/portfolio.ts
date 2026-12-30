export type PageId =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'resume'
  | 'contact';

export type ProjectCategory =
  | 'all'
  | 'software'
  | 'networking'
  | 'data'
  | 'leadership';

export interface NavItem {
  id: PageId;
  label: string;
  dropdownLabel: string;
  title: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  homeCategoryBadge: string;
  homeFooterMeta: string;
  homeCtaLabel: string;
  accentBg: string;
  summary: string;
  homeSummary: string;
  tags: string[];
  imageType: 'image' | 'homelab' | 'attendance';
  imageSrc?: string;
  imageAlt: string;
  caseStudy: {
    timeframe: string;
    role: string;
    environment: string;
    overview: string;
    challenge: string;
    architecture: string[];
    highlights: { label: string; value: string }[];
    outcomes: string[];
  };
}

export const PROFILE = {
  name: 'Mohamad Najmi',
  headline: 'FTMK Student at UTeM | Software & Systems Builder',
  degree: 'B.Sc. Computer Science',
  specialization: 'Computer Networking · FTMK',
  university: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  location: 'Melaka, MY',
  fullLocation: 'Melaka & Johor, Malaysia',
  email: 'mnajmi06@gmail.com',
  phoneDisplay: '+6011-27318311',
  phoneRaw: '+601127318311',
  githubUrl: 'https://github.com/yqtrre',
  githubDisplay: 'github.com/yqtrre',
  linkedinUrl: 'https://www.linkedin.com/in/mohamad-najmi-11b440399/',
  linkedinDisplay: 'linkedin.com/in/mohamad-najmi-11b440399/',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAh-n8mNd-FRgjUbo6m0bzp0ZrbYmZ2G9d_gFp6yx4p_Vv02qt-PZ7xSs-TS4BfjIyigrQmCs2d3P-F6FbgS8SgJfzccUZW3myyiAP86BcQSHvYFOB335AE3pQndMNrWhTG2p8ZMu3cAG-167FoxbWZsdu6SoIIqC5UGY9WM3V7QK86uZnaRlq0UyK291o1t9rZewYGVxHXz7PVlVIz5JDCRJlHKA2UP7Lm9eCkjyRE_Rx5uL10Smd51A',
  runningPhotoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJiRROUEVobn22Odw5qrcN5nuNN276oP9VAEqEFfg-igdFWJlAT2MZ0LcUPWqvNUcaLNERwGv0CCUS-UhfJyJWJFvm9PQfQ93ngSR1E81x49QNrgHUN3Oa0wsevQhHI1ROecgA5NTlJwWMPKOBB7LNZIJOOkjsde66UMm4tSU_OELq5n6PmPo77mKTk2DE6z8tIM3KH0Mi6rLAHvkZeaGYEFmsvy-68PDEcnFjJQMJbAELZtEBK1aKRMw',
  resumeSummary:
    'Mohamad Najmi — FTMK Student at UTeM | Software & Systems Builder | C++, Java, MySQL, R, Cisco Packet Tracer, Proxmox VE, Docker | Email: mnajmi06@gmail.com | GitHub: github.com/yqtrre',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    dropdownLabel: 'Home',
    title: 'Home — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'about',
    label: 'About',
    dropdownLabel: 'About & Qualities',
    title: 'About & Personal Qualities — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'education',
    label: 'Education',
    dropdownLabel: 'Education',
    title: 'Education — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'skills',
    label: 'Skills',
    dropdownLabel: 'Skills',
    title: 'Skills — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'projects',
    label: 'Projects',
    dropdownLabel: 'Projects',
    title: 'Projects — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'resume',
    label: 'Resume',
    dropdownLabel: 'Resume',
    title: 'Resume — Mohamad Najmi | UTeM FTMK Portfolio',
  },
  {
    id: 'contact',
    label: 'Contact',
    dropdownLabel: 'Contact',
    title: 'Contact — Mohamad Najmi | UTeM FTMK Portfolio',
  },
];

export const EDUCATION_TIMELINE = [
  {
    key: 'utem',
    period: '2025 — Present',
    periodHighlight: true,
    institution:
      'Universiti Teknikal Malaysia Melaka (UTeM) — Faculty of Information and Communication Technology (FTMK)',
    program: 'Bachelor of Computer Science (Computer Networking) with Honours',
    location: 'Durian Tunggal, Melaka',
    badgeClass: 'bg-pastel-blue',
    details:
      'Focusing on computer networking principles, structured data systems, object-oriented programming, and human-computer interaction. Active in student governance and inter-faculty sports organization.',
  },
  {
    key: 'foundation',
    period: '2024 — 2025',
    periodHighlight: false,
    institution: 'Foundation (UiTM Cawangan Dengkil)',
    program: 'Pre-University Pure Science',
    location: 'Dengkil, Sepang',
    badgeClass: 'bg-pastel-lavender',
    details:
      'Completed foundational coursework in mathematics, discrete logic, and introductory programming prior to entering FTMK at UTeM.',
  },
  {
    key: 'spm',
    period: '2019 — 2023',
    periodHighlight: false,
    institution:
      'Secondary Education — Sijil Pelajaran Malaysia (SPM) (SM Sains Sembrong)',
    program: 'Pure Science Stream',
    location: 'Kluang, Johor',
    badgeClass: 'bg-pastel-mint',
    details:
      'Built early problem-solving fundamentals in Additional Mathematics and Physics.',
  },
];

export const COURSEWORK = [
  {
    title: 'Data Structures',
    tag: 'C++ · Algorithms',
    badgeClass: 'bg-pastel-blue',
    iconBgClass: 'bg-pastel-blue/40',
    icon: 'account_tree' as const,
    description:
      'Linked lists, stacks, queues, binary search trees, graph traversal, and time-complexity analysis.',
  },
  {
    title: 'Object-Oriented Programming in Java',
    tag: 'Java · OOP',
    badgeClass: 'bg-pastel-lavender',
    iconBgClass: 'bg-pastel-lavender/40',
    icon: 'deployed_code' as const,
    description:
      'Encapsulation, inheritance, polymorphism, exception handling, and modular desktop application architecture.',
  },
  {
    title: 'Database Systems',
    tag: 'MySQL · ERD',
    badgeClass: 'bg-pastel-mint',
    iconBgClass: 'bg-pastel-mint/40',
    icon: 'database' as const,
    description:
      'Relational schema normalization (1NF–3NF), complex joins, indexing, and ACID transaction management.',
  },
  {
    title: 'Computer Networking',
    tag: 'Packet Tracer',
    badgeClass: 'bg-pastel-sand',
    iconBgClass: 'bg-pastel-sand/40',
    icon: 'hub' as const,
    description:
      'IPv4/IPv6 subnetting, VLAN trunking, and switch-router diagnostics in simulated topologies.',
  },
  {
    title: 'Data Analysis in R',
    tag: 'R · Statistics',
    badgeClass: 'bg-pastel-olive',
    iconBgClass: 'bg-pastel-olive/40',
    icon: 'bar_chart' as const,
    description:
      'Data wrangling, descriptive statistics, hypothesis testing, and reproducible visualizations using R.',
  },
  {
    title: 'Human-Computer Interaction',
    tag: 'HCI · Usability',
    badgeClass: 'bg-pastel-blue',
    iconBgClass: 'bg-pastel-blue/40',
    icon: 'devices' as const,
    description:
      'User-centered design, heuristic evaluation, accessible visual hierarchy, and interactive prototyping.',
  },
];

export const LANGUAGES_SKILLS = [
  {
    name: 'C++',
    badge: 'Systems',
    badgeClass: 'bg-pastel-blue',
    level: 'Advanced',
    dots: 5,
    description:
      'Data structures, file & console systems, MySQL Connector integration',
  },
  {
    name: 'Java',
    badge: 'OOP',
    badgeClass: 'bg-pastel-lavender',
    level: 'Proficient',
    dots: 4,
    description:
      'Object-oriented architecture, JDBC database connectivity, modular desktop apps',
  },
  {
    name: 'SQL',
    badge: 'MySQL',
    badgeClass: 'bg-pastel-mint',
    level: 'Proficient',
    dots: 4,
    description:
      'Normalized relational schemas (1NF–3NF), complex joins, aggregate reporting',
  },
  {
    name: 'R',
    badge: 'Analytics',
    badgeClass: 'bg-pastel-sand',
    level: 'Working',
    dots: 3,
    description:
      'Statistical modeling, data cleaning, ggplot2 grouped & faceted visualizations',
  },
];

export const TOOLS_PLATFORMS = [
  {
    name: 'Visual Studio Community',
    shortName: 'Visual Studio',
    subtitle: 'C++ IDE & Debugging',
    tooltip: 'C++20 · Breakpoints',
    bgClass: 'bg-pastel-blue',
    icon: 'terminal' as const,
    fullSpan: false,
  },
  {
    name: 'MySQL Workbench',
    shortName: 'MySQL Workbench',
    subtitle: 'ERD & Query Tuning',
    tooltip: '1NF–3NF · Indexing',
    bgClass: 'bg-pastel-mint',
    icon: 'database' as const,
    fullSpan: false,
  },
  {
    name: 'GitHub',
    shortName: 'GitHub',
    subtitle: 'Version Control',
    tooltip: 'Git · Branching & PRs',
    bgClass: 'bg-pastel-lavender',
    icon: 'commit' as const,
    fullSpan: false,
  },
  {
    name: 'RStudio',
    shortName: 'RStudio',
    subtitle: 'Statistical Analysis',
    tooltip: 'ggplot2 · Tidyverse',
    bgClass: 'bg-pastel-sand',
    icon: 'bar_chart' as const,
    fullSpan: false,
  },
  {
    name: 'Cisco Packet Tracer',
    shortName: 'Packet Tracer',
    subtitle: 'VLAN & L2 Security',
    tooltip: 'Trunking · DHCP Snooping',
    bgClass: 'bg-pastel-olive',
    icon: 'hub' as const,
    fullSpan: false,
  },
  {
    name: 'Proxmox VE',
    shortName: 'Proxmox VE',
    subtitle: 'Hypervisor & VMs',
    tooltip: 'KVM · LXC Snapshots',
    bgClass: 'bg-pastel-blue',
    icon: 'dns' as const,
    fullSpan: false,
  },
  {
    name: 'Docker',
    shortName: 'Docker',
    subtitle: 'Containerized Services · Portainer · Tailscale Mesh',
    tooltip: 'Compose · Isolated Networks',
    bgClass: 'bg-pastel-lavender',
    icon: 'deployed_code' as const,
    fullSpan: true,
  },
];

export const SOFT_SKILLS = [
  {
    name: 'Leadership',
    bgClass: 'bg-pastel-blue',
    icon: 'award' as const,
    description:
      'Guiding student committees and aligning teams around clear milestones.',
  },
  {
    name: 'Problem Solving',
    bgClass: 'bg-pastel-lavender',
    icon: 'brain' as const,
    description:
      'Breaking down root causes in code, schemas, and network topologies.',
  },
  {
    name: 'Team Coordination',
    bgClass: 'bg-pastel-sand',
    icon: 'users' as const,
    description:
      'Managing schedules, logistics, and cross-faculty communication smoothly.',
  },
  {
    name: 'Adaptability',
    bgClass: 'bg-pastel-mint',
    icon: 'repeat' as const,
    description:
      'Picking up new frameworks, tools, and environments rapidly under pressure.',
  },
  {
    name: 'Discipline',
    bgClass: 'bg-pastel-olive',
    icon: 'check' as const,
    description:
      'Consistent daily execution across coursework, labs, and endurance training.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'badminton-pos',
    title: 'Badminton Racket Stringing System',
    shortTitle: 'Badminton Stringing System',
    category: 'software',
    categoryLabel: 'Software Dev',
    homeCategoryBadge: 'C++ · SQL',
    homeFooterMeta: 'C++ · MySQL',
    homeCtaLabel: 'Case Study',
    accentBg: 'bg-pastel-blue',
    summary:
      'C++ & MySQL desktop management system featuring string inventory tracking, customer tension logs, and automated revenue management reports.',
    homeSummary:
      'Console and database management application tracking string inventory, customer racket tension orders, and monthly revenue reports.',
    tags: ['C++', 'MySQL', 'Inventory'],
    imageType: 'image',
    imageSrc: '/src/assets/images/proj_badminton_pos_1798642909929.jpg',
    imageAlt:
      'Badminton Racket Stringing Management System desktop interface',
    caseStudy: {
      timeframe: 'FTMK Database & Systems Workshop',
      role: 'Solo Software & Database Developer',
      environment: 'Visual Studio Community · MySQL Workbench',
      overview:
        'A desktop point-of-service and operations system built for badminton stringing workshops. It replaces handwritten tension cards and spreadsheets with a normalized MySQL backend and a fast C++ console workflow.',
      challenge:
        'Stringing orders require tracking multiple string models, stock levels, preferred main/cross tensions, racket brands, and pickup schedules without introducing duplicate customer records or negative inventory counts.',
      architecture: [
        'Normalized 3NF relational schema separating Customers, Rackets, StringInventory, Orders, and Payments with foreign-key constraints.',
        'C++ data access layer using MySQL Connector with parameterized queries to guard against malformed inputs.',
        'Interactive CLI menus supporting live stock deduction, order status transitions (Pending → Strung → Collected), and receipt formatting.',
        'Automated monthly aggregate SQL reporting for top-selling string models, average tension demand, and gross revenue.',
      ],
      highlights: [
        { label: 'Schema Design', value: '1NF–3NF' },
        { label: 'Primary Stack', value: 'C++ & MySQL' },
        { label: 'Core Modules', value: 'Inventory · Orders · Reports' },
      ],
      outcomes: [
        'Eliminated manual lookup time for returning customer tension preferences.',
        'Prevented overselling of low-stock string reels via atomic stock checks.',
        'Delivered structured monthly sales summaries directly from SQL views.',
      ],
    },
  },
  {
    id: 'homelab',
    title: 'Home Server & Virtualization Lab',
    shortTitle: 'Home Server & Virtualization',
    category: 'networking',
    categoryLabel: 'Networking',
    homeCategoryBadge: 'Proxmox',
    homeFooterMeta: 'Docker · Tailscale',
    homeCtaLabel: 'View Details',
    accentBg: 'bg-pastel-lavender',
    summary:
      'Self-hosted hypervisor environment running isolated Linux VMs and containerized services with encrypted remote mesh access via Tailscale.',
    homeSummary:
      'Self-hosted hypervisor environment running isolated Linux VMs and containerized services with encrypted remote mesh access via Tailscale.',
    tags: ['Proxmox VE', 'Docker', 'Tailscale'],
    imageType: 'homelab',
    imageAlt:
      'Home Server and Virtualization Lab architecture with Proxmox VE, Docker, and Tailscale',
    caseStudy: {
      timeframe: 'Ongoing Personal Lab · 2025 — Present',
      role: 'Systems & Infrastructure Builder',
      environment: 'Proxmox VE · Linux VMs · Docker Compose · Portainer · Tailscale',
      overview:
        'A compact self-hosted homelab engineered to practice real-world server provisioning, VM isolation, container orchestration, backup snapshots, and zero-port-forward remote networking.',
      challenge:
        'Running multiple development services and personal tools safely from a residential network without exposing open router ports to the public internet.',
      architecture: [
        'Proxmox VE bare-metal hypervisor hosting separated Linux VMs and lightweight LXC containers with scheduled snapshot backups.',
        'Docker Compose stacks managed through Portainer for reproducible deployments and persistent volume mounts.',
        'Private encrypted WireGuard-based mesh networking via Tailscale allowing secure remote SSH and web dashboard access from anywhere.',
        'Resource limits and isolated Docker bridge networks separating public-facing test apps from internal databases.',
      ],
      highlights: [
        { label: 'Hypervisor', value: 'Proxmox VE' },
        { label: 'Orchestration', value: 'Docker & Portainer' },
        { label: 'Remote Access', value: 'Tailscale Mesh' },
      ],
      outcomes: [
        'Zero open inbound WAN ports required for remote administration.',
        'Rapid rollback of experimental Linux configurations using hypervisor snapshots.',
        'Hands-on fluency with Linux systemd services, networking bridges, and container logs.',
      ],
    },
  },
  {
    id: 'campus-network-lab',
    title: 'Campus Network Security Lab',
    shortTitle: 'Campus Network Security Lab',
    category: 'networking',
    categoryLabel: 'Networking',
    homeCategoryBadge: 'Packet Tracer',
    homeFooterMeta: 'VLANs · Security',
    homeCtaLabel: 'View Details',
    accentBg: 'bg-pastel-sand',
    summary:
      'Segmented VLAN topology in Cisco Packet Tracer enforcing Layer 2 switch port security, DHCP snooping, and internal DNS resolution.',
    homeSummary:
      'Segmented VLAN topology in Cisco Packet Tracer enforcing Layer 2 switch port security, DHCP snooping, and internal DNS resolution.',
    tags: ['Packet Tracer', 'VLANs', 'L2 Security'],
    imageType: 'image',
    imageSrc: '/src/assets/images/proj_network_lab_1798642910251.jpg',
    imageAlt:
      'Campus Network Security Lab topology diagram in Cisco Packet Tracer',
    caseStudy: {
      timeframe: 'Computer Networking Lab Series · UTeM',
      role: 'Network Designer & Configurator',
      environment: 'Cisco Packet Tracer · IOS CLI',
      overview:
        'A hierarchical campus network simulation modeling departmental segmentation across Engineering, Admin, Labs, and Student Wi-Fi zones with hardened Layer 2 switch security controls.',
      challenge:
        'Preventing unauthorized devices, rogue DHCP servers, and unconstrained broadcast traffic across shared campus switching infrastructure.',
      architecture: [
        'Dedicated VLANs (10, 20, 30, 40) with 802.1Q trunk links and router-on-a-stick / inter-VLAN routing.',
        'Switchport security configured with sticky MAC address learning and violation shutdown policies on access ports.',
        'DHCP snooping enabled across untrusted edge ports while explicitly trusting only uplink distribution interfaces.',
        'Internal DNS and IPv4 subnetting plan sized per departmental host requirement with minimal wasted address space.',
      ],
      highlights: [
        { label: 'Segmentation', value: '4 VLAN Zones' },
        { label: 'Hardening', value: 'Port Sec · DHCP Snoop' },
        { label: 'Tooling', value: 'Cisco Packet Tracer' },
      ],
      outcomes: [
        'Verified rogue DHCP blocking and unauthorized MAC shutdown in simulation packet captures.',
        'Cleanly isolated broadcast domains improving simulated network stability.',
        'Produced structured IP addressing tables and CLI verification checklists.',
      ],
    },
  },
  {
    id: 'attendance-data',
    title: 'Attendance Data Analysis & Report',
    shortTitle: 'Attendance Data Analysis',
    category: 'data',
    categoryLabel: 'Data Analysis',
    homeCategoryBadge: 'R · Data',
    homeFooterMeta: 'RStudio · ggplot2',
    homeCtaLabel: 'Inspect Report',
    accentBg: 'bg-pastel-mint',
    summary:
      'Exploratory statistical analysis and multi-variable attendance reporting using RStudio with ggplot2 grouped and faceted charts.',
    homeSummary:
      'Exploratory statistical pipeline in RStudio using ggplot2 grouped and faceted charts to uncover student attendance patterns.',
    tags: ['RStudio', 'ggplot2', 'Faceted Charts'],
    imageType: 'attendance',
    imageAlt:
      'Attendance Data Analysis and Visualization charts built in RStudio with ggplot2',
    caseStudy: {
      timeframe: 'Data Analysis in R Coursework · FTMK',
      role: 'Data Analyst & Report Author',
      environment: 'RStudio · R · Tidyverse · ggplot2',
      overview:
        'An end-to-end exploratory data analysis workflow examining student attendance trends across weeks, course sections, and session types to turn raw logs into clear visual insights.',
      challenge:
        'Raw attendance CSV exports contained inconsistent date formats, missing values, and ungrouped session labels that obscured drop-off patterns across the semester.',
      architecture: [
        'Data cleaning pipeline normalizing dates, handling missing records, and deriving attendance rate columns using dplyr.',
        'Descriptive summary tables computing mean, median, variance, and distribution quantiles per group.',
        'Multi-variable visualizations in ggplot2 including grouped bar charts, faceted weekly trend panels, and distribution plots.',
        'Reproducible academic report explaining anomalies, peak attendance windows, and follow-up recommendations.',
      ],
      highlights: [
        { label: 'Environment', value: 'RStudio · Tidyverse' },
        { label: 'Visuals', value: 'Grouped & Faceted' },
        { label: 'Focus', value: 'EDA & Reporting' },
      ],
      outcomes: [
        'Surfaced clear mid-semester attendance shifts across morning vs. afternoon lab sessions.',
        'Created clean, publication-ready charts formatted with consistent visual hierarchy.',
        'Built a repeatable R script template adaptable to future dataset evaluations.',
      ],
    },
  },
  {
    id: 'ftmk-events',
    title: 'FTMK Event & Operations Playbook',
    shortTitle: 'FTMK Event Playbook',
    category: 'leadership',
    categoryLabel: 'Leadership',
    homeCategoryBadge: 'FICTS · SAF-20',
    homeFooterMeta: 'Leadership · Ops',
    homeCtaLabel: 'Case Study',
    accentBg: 'bg-pastel-olive',
    summary:
      'Structured event proposals, budget logistics, and tournament schedules for ARTIK Fusion 2026 and SAF-20 inter-faculty sports.',
    homeSummary:
      'Operational playbooks, budget tracking, and tournament schedules coordinating FICTS initiatives and SAF-20 inter-faculty sports.',
    tags: ['FICTS', 'SAF-20', 'ARTIK Fusion'],
    imageType: 'image',
    imageSrc: '/src/assets/images/proj_ftmk_events_1798642910045.jpg',
    imageAlt:
      'FTMK student event management and SAF-20 sports coordination',
    caseStudy: {
      timeframe: '2025 — 2026 Academic Term',
      role: 'Deputy President (FICTS) & Head of Sports (SAF-20)',
      environment: 'UTeM FTMK · Student Governance & Sports Operations',
      overview:
        'Operational leadership and structured documentation covering faculty-wide student events, inter-faculty tournament logistics for Sukan Antara Fakulti (SAF-20), and ARTIK Fusion 2026 planning.',
      challenge:
        'Coordinating dozens of student athletes, match fixtures, venue allocations, and committee volunteers across overlapping academic deadlines without schedule clashes.',
      architecture: [
        'Standardized proposal templates covering objectives, committee hierarchy, risk mitigation, and budget breakdowns.',
        'Master fixture sheets tracking courts, match timings, referee assignments, and contingent check-ins.',
        'Clear delegation channels between executive committee leads, team captains, and university sports administrators.',
        'Post-event review documentation capturing turnout insights and process improvements for incoming batches.',
      ],
      highlights: [
        { label: 'Society Role', value: 'Deputy President FICTS' },
        { label: 'Sports Lead', value: 'Head of SAF-20' },
        { label: 'Showcase', value: 'ARTIK Fusion 2026' },
      ],
      outcomes: [
        'Kept multi-day tournament schedules running smoothly across venues and faculty contingents.',
        'Produced reusable event playbooks adopted for future student society operations.',
        'Strengthened cross-functional communication and stakeholder coordination skills.',
      ],
    },
  },
];

export const CONTACT_CHANNELS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    display: '+6011-27318311',
    copyValue: '+601127318311',
    href: 'https://wa.me/601127318311',
    bgClass: 'bg-pastel-mint',
    tabular: true,
    icon: 'chat' as const,
  },
  {
    id: 'gmail',
    label: 'Gmail',
    display: 'mnajmi06@gmail.com',
    copyValue: 'mnajmi06@gmail.com',
    href: 'mailto:mnajmi06@gmail.com',
    bgClass: 'bg-pastel-blue',
    tabular: false,
    icon: 'mail' as const,
  },
  {
    id: 'github',
    label: 'GitHub',
    display: 'github.com/yqtrre',
    copyValue: 'https://github.com/yqtrre',
    href: 'https://github.com/yqtrre',
    bgClass: 'bg-pastel-lavender',
    tabular: false,
    icon: 'code' as const,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'linkedin.com/in/mohamad-najmi-11b440399/',
    copyValue: 'https://www.linkedin.com/in/mohamad-najmi-11b440399/',
    href: 'https://www.linkedin.com/in/mohamad-najmi-11b440399/',
    bgClass: 'bg-pastel-sand',
    tabular: false,
    icon: 'work' as const,
  },
];
