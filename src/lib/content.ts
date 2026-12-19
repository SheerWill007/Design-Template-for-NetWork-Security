// All copy lives here so the site can be edited without touching components.
// Text is carried over from the current netsecinfotech.com site.

export const site = {
  name: "NetSec Infotech",
  email: "connect@netsecinfotech.com",
  phones: [
    { label: "India", display: "+91 81282 51172", href: "tel:+918128251172" },
    { label: "Toll-free", display: "+1 800 592 6387", href: "tel:+18005926387" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "Insights", href: "#insights" },
];

export const marquee = [
  "Enterprise Networking & SD-WAN",
  "UI/UX & Dashboard Design",
  "Full-Stack Web Development",
  "Next-Gen Firewalls & Network Setup",
  "Website Banners & Brand Graphics",
  "Cloud Infrastructure & APIs",
  "24/7 Managed IT Support",
];

export const about = {
  statement:
    "NetSec Infotech is a specialized technology consultancy delivering high-availability networking, creative UI/UX & marketing design, and robust full-stack software. We build resilient digital foundations and engaging visual experiences that drive sustainable business growth.",
  points: [
    "Certified network engineers & infrastructure architects (CCNA, CCNP, CISSP)",
    "Intuitive UI/UX, dashboards & high-impact marketing graphics",
    "Scalable full-stack web applications & cloud development",
    "Proactive 24/7 threat hunting, firewalls & network monitoring",
  ],
};

export const services = {
  networking: {
    index: "01",
    title: "Networking Solutions",
    blurb:
      "High-availability enterprise networks, SD-WAN and zero-trust perimeters, engineered and staged with zero disruption.",
    items: [
      "Enterprise Network Infrastructure",
      "Next-Gen Firewalls & Cyber Defense",
      "Structured cabling & server racks",
    ],
  },
  design: {
    index: "02",
    title: "Creative UI/UX Design",
    blurb:
      "Interactive dashboards, product interfaces and brand graphics that make complex systems feel effortless.",
    items: ["UI/UX & Interactive Dashboards", "Website Banners & Marketing Graphics"],
  },
  development: {
    index: "03",
    title: "Software Development",
    blurb:
      "Custom web and enterprise software, built full-stack and engineered to scale with your business.",
    items: ["Custom Web & Enterprise Software", "Multi-device responsive apps"],
  },
  cloud: {
    title: "Cloud & DevOps",
    blurb: "Cloud infrastructure, APIs and DevOps engineering with automated pipelines.",
  },
  support: {
    title: "24/7 Managed IT",
    blurb: "A security operations center watching your network around the clock.",
  },
};

export const whyUs = [
  {
    kicker: "99.99%",
    title: "Uptime guarantee",
    body: "Redundant, high-availability topologies designed so your business never notices a failover.",
  },
  {
    kicker: "Zero-Trust",
    title: "Security by default",
    body: "Comprehensive identity verification and micro-segmentation stopping lateral threat movement.",
  },
  {
    kicker: "Certified",
    title: "Elite engineers",
    body: "A team of certified network architects, ethical hackers and cloud practitioners.",
  },
  {
    kicker: "AI tooling",
    title: "Advanced tooling",
    body: "Integrated threat intelligence, automated AI vulnerability scanning and SIEM/SOAR platforms.",
  },
  {
    kicker: "<15 min",
    title: "Rapid SLA",
    body: "Direct priority support lines with guaranteed under-15-minute response for critical issues.",
  },
];

export const projects = [
  {
    category: "UI/UX & Dashboard Design",
    title: "Web & mobile system analytics dashboard",
    tags: ["UI/UX Design", "Dashboard"],
    visual: "dashboard" as const,
  },
  {
    category: "Website Banners & Marketing Graphics",
    title: "Digital security creative assets & web branding",
    tags: ["Branding", "Graphics"],
    visual: "branding" as const,
  },
  {
    category: "Office Network Infrastructure",
    title: "Structured cabling, server rack & fiber integration",
    tags: ["Networking", "Server Rack"],
    visual: "network" as const,
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Enterprise clients protected" },
  { value: 50, suffix: "+", label: "Certified engineers" },
  { value: 99.99, suffix: "%", decimals: 2, label: "Uptime guarantee" },
  { value: 15, prefix: "<", suffix: " min", label: "Critical response SLA" },
];

export const process = [
  {
    step: "01",
    title: "Comprehensive security audit",
    body: "We analyze your entire network topology, perimeter firewalls and cloud configuration to identify vulnerabilities and compliance gaps.",
    tags: ["Topology review", "Firewall audit", "Compliance gaps"],
  },
  {
    step: "02",
    title: "Tailored architecture & deployment",
    body: "Our certified engineers design and stage zero-disruption solutions, from SD-WAN and NGFW setups to cloud infrastructure migrations.",
    tags: ["SD-WAN", "NGFW", "Cloud migration"],
  },
  {
    step: "03",
    title: "Continuous 24/7 monitoring & support",
    body: "Our Security Operations Center provides real-time threat monitoring, automated patch updates and dedicated emergency response.",
    tags: ["SOC", "Patch automation", "Emergency response"],
  },
];

export const team = [
  { name: "Himanshu Chavda", role: "Co-Founder", initials: "HC" },
  { name: "Raghuraj Upadhyay", role: "Co-Founder", initials: "RU" },
  { name: "Jatin Rohit", role: "Business Development Manager", initials: "JR" },
];

export const testimonials = [
  {
    quote:
      "NetSec Infotech revamped our entire multi-branch network and introduced zero-trust segmentation. We haven't had a single second of downtime, and our security compliance audit was cleared with zero deficiencies.",
    name: "Alexander Hayes",
    role: "VP of Technology, FinCore Solutions",
    initials: "AH",
  },
  {
    quote:
      "Their 24/7 SOC team detected and neutralized a credential-stuffing wave before it could touch our customer data. The peace of mind NetSec Infotech provides our team is unmatched.",
    name: "Sarah Jenkins",
    role: "Chief Information Officer, OmniHealth",
    initials: "SJ",
  },
];

export const insights = [
  {
    category: "Networking",
    title: "Enterprise network infrastructure: designing high-availability ZTNA & SD-WAN topologies",
    read: "5 min read",
    hue: "from-cyan-500/40 via-sky-500/20 to-transparent",
  },
  {
    category: "Design",
    title: "The psychology of modern dashboard design: enhancing data clarity & user engagement",
    read: "4 min read",
    hue: "from-violet-500/40 via-indigo-500/20 to-transparent",
  },
  {
    category: "Development",
    title: "Full-stack web engineering: building multi-device responsive enterprise applications",
    read: "6 min read",
    hue: "from-lime-400/30 via-emerald-500/20 to-transparent",
  },
];

export const contactServices = [
  "Enterprise Network Infrastructure",
  "Next-Gen Firewalls & Cyber Defense",
  "UI/UX & Interactive Dashboard Design",
  "Website Banners & Marketing Graphics",
  "Custom Web & Enterprise Software",
  "Cloud Infrastructure & DevOps Engineering",
];

export const tagline = ["Zero downtime", "Zero-trust security", "24/7 SOC", "Sub-15m SLA", "Certified engineers"];

export const certifications = ["CCNA", "CCNP", "CISSP", "SD-WAN", "ZTNA", "NGFW", "SIEM / SOAR", "Cloud & DevOps"];

export const problems = [
  {
    title: "Every outage costs you",
    body: "A single flat network or failing switch can take a whole office offline, and it always happens on the busiest day.",
    icon: "outage" as const,
  },
  {
    title: "Security is bolted on",
    body: "Firewalls added after the fact leave gaps between branches, cloud and remote staff that attackers move straight through.",
    icon: "shield" as const,
  },
  {
    title: "Nobody watches at 3am",
    body: "Threats don't keep office hours. Without round-the-clock monitoring, intrusions sit unnoticed for weeks.",
    icon: "watch" as const,
  },
  {
    title: "Design & code live in silos",
    body: "Infrastructure, interfaces and software built by different vendors rarely fit together, and you pay for every seam.",
    icon: "silos" as const,
  },
];

export const story = {
  statements: ["From the first cable", "To the last line of defense"],
  steps: [
    "Most businesses only think about their network when something breaks: an outage, a breach, a slow branch office.",
    "We start with the floor plan, mapping every rack, room and cable run before a single device is installed.",
    "Then we engineer the topology: redundant core, access points and SD-WAN links built for 99.99% uptime.",
    "And we defend it. Next-gen firewalls and a 24/7 SOC stop threats at the edge, before they reach your data.",
  ],
};

export const preloader = {
  spec: [
    ["Type", "Technology consultancy"],
    ["Focus", "Networking, UI/UX design & software development"],
    ["Contact", "connect@netsecinfotech.com"],
  ],
  boot: [
    "Initialize network core",
    "Load firewall policies",
    "Sync SD-WAN nodes",
    "Verify zero-trust identity",
    "Start SOC monitoring",
    "Render interface",
  ],
};
