import { AudienceProfile, FaqItem, RepairService, SideProject, VisitStep } from "../types";

export const BUSINESS_INFO = {
  name: "Stefan Ojietu",
  role: "Computer Engineer & IT Specialist · Home & Office Repairs",
  phoneDisplay: "+234 806 476 3992",
  whatsappNumber: "2348064763992",
  email: "stefanojietu@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/stefan-ojietu-146365378/",
  city: "Lagos, Nigeria",
  serviceAreas: [
    "Ikotun",
    "Igando",
    "Surulere",
    "Ikeja",
    "Yaba",
    "Lekki & VI",
    "Remote Support",
  ],
  hoursSummary: "By appointment & same-day home or office callouts across Lagos",
  portraitExternal:
    "https://pbs.twimg.com/media/HKXkotTXgAAZOA7?format=jpg&name=large",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const REPAIR_SERVICES: RepairService[] = [
  {
    index: "01",
    title: "Laptop & Desktop Diagnostics and Repairs",
    summary:
      "Fast root-cause troubleshooting for systems that will not boot, freeze mid-task, run hot, shut down randomly, or suffer broken screens, hinges, batteries, and charging ports.",
    typicalTurnaround: "Same day – 48 hrs",
    commonIssues: [
      "Won't power on or stuck in boot loop",
      "Overheating, loud fans, sudden shutdowns",
      "Cracked display, faulty keyboard, weak battery",
      "Blue screens, crashes, and charging issues",
    ],
    audience: "Professionals · Students · Home users",
    whatsappTopic: "Laptop or desktop repair",
  },
  {
    index: "02",
    title: "Speed Upgrades, SSD & RAM Installs",
    summary:
      "Give a sluggish work or school laptop new life without buying a replacement. Clean NVMe or SATA SSD cloning, memory expansion, thermal repasting, and full file transfer.",
    typicalTurnaround: "2 – 4 hrs on-site",
    commonIssues: [
      "Slow startup and freezing browser tabs",
      "Running out of storage space",
      "HDD to SSD migration with zero lost files",
      "Thermal paste renewal and dust servicing",
    ],
    audience: "Students · Remote workers · Analysts",
    whatsappTopic: "SSD / RAM speed upgrade",
  },
  {
    index: "03",
    title: "Windows, macOS & Software Troubleshooting",
    summary:
      "Clean operating system reinstallations, driver repair, malware and pop-up removal, Office/productivity suite setup, and resolving stubborn application crashes.",
    typicalTurnaround: "1 – 3 hrs",
    commonIssues: [
      "Corrupted Windows update or login lockouts",
      "Virus, adware, and browser hijack removal",
      "Missing Wi-Fi, audio, or graphics drivers",
      "Software setup and data backup before formatting",
    ],
    audience: "Individuals · Small teams · Students",
    whatsappTopic: "OS or software troubleshooting",
  },
  {
    index: "04",
    title: "Office Wi-Fi, Networks & Printer Setup",
    summary:
      "Practical on-site IT support for home offices and small teams — router configuration, dead-zone fixes, network printer installation, shared drives, and tidy cable setup.",
    typicalTurnaround: "Same-day visit",
    commonIssues: [
      "Unstable Wi-Fi or slow office internet",
      "Printers going offline or failing to scan",
      "Setting up new workstations and backups",
      "Basic security and router hardening",
    ],
    audience: "Small offices · Founders · Hybrid teams",
    whatsappTopic: "Office Wi-Fi or printer setup",
  },
  {
    index: "05",
    title: "Data Recovery & Backup Protection",
    summary:
      "Careful recovery attempts for accidentally deleted project files, unbootable drives, and failing external hard disks, plus simple cloud and local backup routines.",
    typicalTurnaround: "Assessed on call",
    commonIssues: [
      "Accidentally deleted thesis or work documents",
      "Unresponsive laptop with important files inside",
      "External drive not showing up properly",
      "Automated backup setup so it won't happen again",
    ],
    audience: "Students · Executives · Families",
    whatsappTopic: "Data recovery or backup help",
  },
];

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    label: "Busy Professionals",
    headline: "Fixed at your desk or home office without disrupting your week.",
    description:
      "No unplugging everything and waiting in a crowded repair shop. Stefan comes straight to your office or apartment across Lagos with diagnostic tools, common replacement parts, and clear time estimates.",
    examples: [
      "Work laptop prep & urgent boot fixes",
      "Office printer, Wi-Fi, and shared-drive setup",
      "Same-day SSD upgrades with your files kept intact",
    ],
  },
  {
    label: "Students",
    headline: "Honest pricing and fast turnarounds before deadlines hit.",
    description:
      "When your laptop crashes the week of a presentation or thesis submission, you get a plain-English diagnosis on WhatsApp before any money is spent—and practical fixes built around student budgets.",
    examples: [
      "Windows reset with documents safely backed up",
      "Battery, keyboard, charger & hinge repairs",
      "Budget-friendly RAM and SSD speed boosts",
    ],
  },
  {
    label: "Individuals & Families",
    headline: "Calm, trustworthy tech help at home for everyday devices.",
    description:
      "Whether a home PC has slowed to a crawl, caught pop-up malware, or stopped connecting to the printer, Stefan explains what went wrong without jargon and sets things up reliably.",
    examples: [
      "Malware cleanup & safer browser configuration",
      "New laptop setup, accounts, and photo backups",
      "Home router coverage and device troubleshooting",
    ],
  },
];

export const VISIT_STEPS: VisitStep[] = [
  {
    number: "01",
    title: "Send a quick WhatsApp message",
    detail:
      "Share your laptop or device model, what it is doing (a quick photo or 10-second video helps), and your area in Lagos.",
  },
  {
    number: "02",
    title: "Get a free upfront estimate",
    detail:
      "Stefan replies directly with likely causes, whether it can be solved remotely or needs a home/office visit, and a clear estimate range.",
  },
  {
    number: "03",
    title: "On-site visit or remote fix",
    detail:
      "Pick a time that fits your schedule. Most software issues, upgrades, Wi-Fi tweaks, and printer setups are resolved in a single visit.",
  },
  {
    number: "04",
    title: "Tested in front of you",
    detail:
      "You verify your files, apps, Wi-Fi, and hardware work properly before wrapping up—plus practical tips to avoid repeat breakdowns.",
  },
];

export const DEVICE_OPTIONS = [
  "Windows Laptop",
  "MacBook",
  "Desktop PC",
  "Office Printer",
  "Wi-Fi / Network",
  "Multiple Office Systems",
];

export const ISSUE_OPTIONS = [
  "Won't turn on / boot loop",
  "Very slow or freezing",
  "Virus / pop-ups / OS error",
  "SSD or RAM upgrade",
  "Screen, keyboard, or battery",
  "Printer won't connect / print",
  "Wi-Fi dropping or setup",
  "Data recovery / backup",
  "Overheating / fan noise",
];

export const VISIT_MODES = [
  {
    id: "home",
    label: "Home callout",
    detail: "Come to my home / hostel",
  },
  {
    id: "office",
    label: "Office callout",
    detail: "Visit my workplace",
  },
  {
    id: "remote",
    label: "Remote / advice first",
    detail: "Check via WhatsApp first",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is the WhatsApp estimate really free?",
    answer:
      "Yes. Sending details, photos, or a short video on WhatsApp for an initial diagnosis and price estimate costs nothing. You only commit once you approve the plan and schedule a visit.",
  },
  {
    question: "Do I have to bring my computer to a shop?",
    answer:
      "Usually no. Most diagnostics, OS repairs, virus removals, SSD/RAM upgrades, printer setups, and Wi-Fi fixes are done directly at your home or office. Only complex motherboard-level bench work may require pickup with your permission.",
  },
  {
    question: "Will I lose my files or school work?",
    answer:
      "Data safety comes first. Before any reset, SSD upgrade, or operating system reinstall, Stefan checks and backs up your important folders, photos, and project files with you.",
  },
  {
    question: "Which parts of Lagos do you cover?",
    answer:
      "Stefan regularly takes home and office callouts across Ikotun, Igando, Surulere, Ikeja, Yaba, Lekki, and Victoria Island—plus remote software support anywhere.",
  },
  {
    question: "Do you still build websites and apps?",
    answer:
      "Yes, on the side. Computer troubleshooting and on-site IT support are the primary focus, while custom websites and small web apps are available by selective request.",
  },
];

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: "school-website",
    title: "Academic Portal & School Website",
    category: "School Website",
    year: "2025",
    summary:
      "Structured admissions pathways, calendar listings, and mobile-friendly parent information hub.",
    liveUrl: "https://ma-school-website.vercel.app/",
  },
  {
    id: "realestate-website",
    title: "Explora Homes & Properties",
    category: "Real Estate",
    year: "2026",
    summary:
      "Property listing catalog with search filtering and direct WhatsApp viewing inquiries.",
    liveUrl: "https://explora-homes-properties.vercel.app/",
  },
  {
    id: "business-website",
    title: "Abikeola Charity Foundation",
    category: "Organization Site",
    year: "2025",
    summary:
      "Clean informational website presenting mission updates, outreach programs, and contact channels.",
    liveUrl: "https://abikeolacharity.vercel.app/",
  },
];
