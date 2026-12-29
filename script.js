document.documentElement.classList.add("js-ready");

const ROUTES = [
  "home",
  "activities",
  "tronicals",
  "team",
  "instructions",
  "schedule",
  "accommodation",
  "contact"
];

const SITE_CONFIG = {
  title: "CURRENTS '26",
  theme: "MICROELECTRONICS IN MEDICINE",
  tagline: "Where microelectronics advances medicine",
  copyright: "© 2026 Currents, NIT Trichy. All rights reserved.",
  email: "currents2k26@gmail.com",
  sheetUrl: "https://script.google.com/macros/s/AKfycbyDxZjcNW9DlW7x9wKwnh0HbBd899C1qDBy4q3C9sVWaYMF_i0VrjW5u6tQ4SrpCOHY/exec",
  contact: [
    {
      label: "Official Email",
      value: "currents2k26@gmail.com",
      href: "mailto:currents2k26@gmail.com",
      copyable: true
    },
    {
      label: "Department",
      value: "EEE Association (EEEA), Department of EEE (est. 1964), NIT Tiruchirappalli",
      copyable: false
    },
    {
      label: "Socials",
      value: "instagram.com/currents_nitt  •  linkedin.com/company/currents-nitt",
      copyable: false
    },
    {
      label: "Campus",
      value: "National Institute of Technology, Tiruchirappalli, Tamil Nadu",
      copyable: true
    }
  ],
  socialLinks: [
    { name: "Instagram", href: "https://instagram.com/currents_nitt", icon: "instagram" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/currents-nitt/", icon: "linkedin" }
  ]
};

const MISSION_ITEMS = [
  "Empowering students and professionals with state-of-the-art knowledge and technological skills.",
  "Enabling industries to adopt effective solutions in energy areas through research and consultancy.",
  "Evolving appropriate sustainable technologies for rural needs."
];

const ACTIVITIES = [
  {
    id: "hackathon-26",
    category: "Hackathon",
    dayLabel: "Day 1 • Fri, 27 March",
    slot: "2:30 PM – 6:00 PM • Orion",
    status: "Open",
    title: "Hackathon '26",
    short: "Competitive team hackathon sprint for groups of 3–4 members at Orion.",
    description: "Hackathon '26 brings teams of 3–4 members together on Day 1 from 2:30 PM to 6:00 PM at Orion.",
    meta: "Day 1 • 2:30 PM – 6:00 PM"
  },
  {
    id: "arduino-console",
    category: "Workshops",
    dayLabel: "Day 1 • Fri, 27 March",
    slot: "10:00 AM – 1:00 PM",
    status: "Registration Closed",
    title: "Arduino Based Gaming Console",
    short: "Hands-on student-run hardware workshop for teams of 1–4 participants.",
    description: "Practical embedded build session using Arduino for teams of 1–4 participants. Scheduled on Day 1 (10:00 AM – 1:00 PM).",
    meta: "Day 1 • 10:00 AM – 1:00 PM"
  },
  {
    id: "ohm-raider-2-1",
    category: "Events",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "7:00 PM • Unstop Registration",
    status: "Unstop Registration",
    title: "Ohm Raider 2.1",
    short: "Electrical-themed circuit treasure hunt testing core engineering intuition and speed.",
    description: "Currents '26 electrical-themed competitive event starting at 7:00 PM on Day 2 with registration hosted on Unstop.",
    meta: "Day 2 • 7:00 PM"
  },
  {
    id: "lightning-feud",
    category: "Events",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "6:30 PM • Unstop Registration",
    status: "Unstop Registration",
    title: "Lightning Feud",
    short: "Fast-paced interactive EEE technical quiz competition.",
    description: "Interactive competitive EEE quiz starting at 6:30 PM on Day 2 with registration hosted on Unstop.",
    meta: "Day 2 • 6:30 PM"
  },
  {
    id: "logic-to-silicon-vlsi",
    category: "Workshops",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "9:00 AM – 5:00 PM • Third i",
    status: "Registration Closed",
    title: "From Logic to Silicon: Understanding the VLSI Design Flow and Its Real-World Applications",
    short: "Maven Silicon theory and hands-on workshop exploring VLSI design flow (SPI Protocol using Qflow).",
    description: "Full-day Maven Silicon workshop at Third i (9:00 AM – 5:00 PM) covering VLSI design flow and real-world applications.",
    meta: "Day 2 • 9:00 AM – 5:00 PM"
  },
  {
    id: "battery-modelling-matlab",
    category: "Workshops",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "9:30 AM – 12:30 PM • Third i",
    status: "Registration Closed",
    title: "Battery Modelling for Electrification using MATLAB",
    short: "Technical workshop by MathWorks on battery modelling for electrification.",
    description: "MathWorks technical workshop at Third i (9:30 AM – 12:30 PM) focused on battery modelling for electrification using MATLAB.",
    meta: "Day 2 • 9:30 AM – 12:30 PM"
  },
  {
    id: "cyber-security",
    category: "Workshops",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "9:30 AM – 1:30 PM",
    status: "Registration Closed",
    title: "Cyber Security & Ethical Hacking",
    short: "Ditto Cybersecurity hands-on security and ethical hacking workshop.",
    description: "Ditto Cybersecurity workshop session scheduled on Day 2 from 9:30 AM to 1:30 PM.",
    meta: "Day 2 • 9:30 AM – 1:30 PM"
  },
  {
    id: "neural-style-transfer",
    category: "Workshops",
    dayLabel: "Day 2 • Sat, 28 March",
    slot: "3:00 PM – 6:00 PM",
    status: "Registration Closed",
    title: "Neural Style Transfer",
    short: "ML workshop exploring practical neural style transfer techniques.",
    description: "Machine learning workshop focused on Neural Style Transfer on Day 2 from 3:00 PM to 6:00 PM.",
    meta: "Day 2 • 3:00 PM – 6:00 PM"
  },
  {
    id: "gen-ai-agents",
    category: "Workshops",
    dayLabel: "Day 3 • Sun, 29 March",
    slot: "9:30 AM – 1:30 PM • Orion",
    status: "Registration Closed",
    title: "Gen AI & AI Agents",
    short: "Ditto Agentic AI workshop covering modern generative AI and agent workflows.",
    description: "Ditto Agentic AI workshop held at Orion on Day 3 from 9:30 AM to 1:30 PM.",
    meta: "Day 3 • 9:30 AM – 1:30 PM"
  },
  {
    id: "colloquium",
    category: "Events",
    dayLabel: "Day 3 • Sun, 29 March",
    slot: "1:30 PM • Unstop Registration",
    status: "Unstop Registration",
    title: "Colloquium",
    short: "Discussion-based academic research presentation event for PhD scholars.",
    description: "Discussion-based academic research showcase starting at 1:30 PM on Day 3 with registration via Unstop.",
    meta: "Day 3 • 1:30 PM"
  },
  {
    id: "irctc-dismantled",
    category: "Workshops",
    dayLabel: "Day 3 • Sun, 29 March",
    slot: "2:00 PM – 5:00 PM",
    status: "Registration Closed",
    title: "IRCTC Dismantled: The race for an online Train Ticket",
    short: "Software workshop deep dive into concurrency, race conditions, DB locking, and Docker.",
    description: "Technical software workshop on Day 3 (2:00 PM – 5:00 PM) exploring concurrency, race conditions, database locking, and Docker.",
    meta: "Day 3 • 2:00 PM – 5:00 PM"
  },
  {
    id: "dhruva",
    category: "Events",
    dayLabel: "Day 3 • Sun, 29 March",
    slot: "6:30 PM • Unstop Registration",
    status: "Unstop Registration",
    title: "Dhruva",
    short: "Flagship aptitude and logical reasoning quiz competition.",
    description: "Flagship Dhruva event starting at 6:30 PM on Day 3 with registration hosted on Unstop.",
    meta: "Day 3 • 6:30 PM"
  }
];

const TRONICALS_LATEST = {
  volume: "VOLUME 11 • ISSUE 2",
  badge: "READ THE LATEST ISSUE",
  title: "Microelectronics in Medicine",
  description: "Revolutionizing Healthcare Through Miniaturized Devices, Intelligent Sensors, and Precision Electronic Systems That Enhance Diagnosis, Monitoring, and Treatment.",
  url: "https://currents.nitt.edu/files/Tronicals_11.2.pdf"
};

const TRONICALS_PREVIOUS = [
  {
    volume: "VOLUME 11 • ISSUE 1",
    title: "Quantum Aided Device Design",
    description: "Quantum World — exploring how quantum engineering advances next-generation device design.",
    url: "https://currents.nitt.edu/files/Tronicals_11.1.pdf"
  },
  {
    volume: "VOLUME 10 • ISSUE 2 • 2025",
    title: "Watt the Future: AI's Growing Energy Crisis",
    description: "Cover story examining the escalating power and energy challenges driven by modern AI infrastructure.",
    url: "https://currents.nitt.edu/files/Tronicals_10.2.pdf"
  },
  {
    volume: "VOLUME 10 • ISSUE 1 • 2024",
    title: "Decarbonization Technologies",
    description: "Cover story: Innovation in Electrical systems for Net zero goals.",
    url: "https://currents.nitt.edu/files/Tronicals_10.1.pdf"
  }
];

const TEAM_GROUPS = [
  {
    heading: "Head Of the Department",
    members: [{ name: "Dr. Sishaj P Simon", role: "Head Of the Department" }]
  },
  {
    heading: "Faculty Advisor",
    members: [{ name: "Dr. S. Moorthi", role: "Faculty Advisor" }]
  },
  {
    heading: "ExComms",
    members: [
      { name: "Harini S", role: "Chairperson" },
      { name: "Aditya Janga", role: "Overall Coordinator" },
      { name: "Jayashree C", role: "Treasurer" }
    ]
  },
  {
    heading: "General Secretary",
    members: [
      { name: "Sandeep Srinivasan", role: "General Secretary" },
      { name: "Vikas Sagi", role: "General Secretary" }
    ]
  },
  {
    heading: "General Executive Member",
    members: [
      { name: "Rithik Anand", role: "General Executive Member" },
      { name: "Vishnupriya", role: "General Executive Member" }
    ]
  },
  {
    heading: "Joint Secretary",
    members: [
      { name: "Vidula A R", role: "Joint Secretary" },
      { name: "Priyadarsan ST", role: "Joint Secretary" }
    ]
  },
  {
    heading: "Joint Executive Member",
    members: [
      { name: "Pramod Teja Madduri", role: "Joint Executive Member" },
      { name: "Madhumitha", role: "Joint Executive Member" },
      { name: "Sumiran Rathore", role: "Joint Executive Member" },
      { name: "R Premesh Muthukumar", role: "Joint Executive Member" }
    ]
  },
  {
    heading: "Post Graduate Secretary",
    members: [
      { name: "Himanshu Makhwana", role: "Post Graduate Secretary" },
      { name: "Mustafa husain", role: "Post Graduate Secretary" }
    ]
  },
  {
    heading: "PhD Secretary",
    members: [{ name: "Venkatesh M", role: "PhD Secretary" }]
  },
  {
    heading: "Guest Lectures",
    members: [
      { name: "Rutuja Mukund Bidwai", role: "Guest Lectures" },
      { name: "Hariprasad Sivakumar", role: "Guest Lectures" }
    ]
  },
  {
    heading: "Events",
    members: [
      { name: "Jay Satvara", role: "Events" },
      { name: "Patel Dishant", role: "Events" }
    ]
  },
  {
    heading: "Workshops",
    members: [
      { name: "Srinithi N", role: "Workshops" },
      { name: "Yash Chavan", role: "Workshops" },
      { name: "Abhinay Sai", role: "Workshops" }
    ]
  },
  {
    heading: "Marketing",
    members: [
      { name: "Mukilvarshan S", role: "Marketing" },
      { name: "Prassanth Iyappan", role: "Marketing" }
    ]
  },
  {
    heading: "Publicity",
    members: [
      { name: "S Aravindh Krishna", role: "Publicity" },
      { name: "Akash", role: "Publicity" }
    ]
  },
  {
    heading: "Content",
    members: [
      { name: "Kartik Aashish", role: "Content" },
      { name: "Yashvi Chauhan", role: "Content" }
    ]
  },
  {
    heading: "Design",
    members: [
      { name: "Diksha Gulati", role: "Design" },
      { name: "Priyanka Kutiyare", role: "Design" }
    ]
  },
  {
    heading: "Webops",
    members: [
      { name: "Piyush Singh", role: "Webops" },
      { name: "Viswa R K", role: "Webops" },
      { name: "Harish", role: "Webops" }
    ]
  },
  {
    heading: "Quality Assurance",
    members: [{ name: "Yeswanth Naidu", role: "Quality Assurance" }]
  },
  {
    heading: "Social Responsibility",
    members: [
      { name: "Visalakshi M", role: "Social Responsibility" },
      { name: "Nivedita Dhar", role: "Social Responsibility" }
    ]
  },
  {
    heading: "Public Relations & Hospitality",
    members: [
      { name: "Srikumaran SS", role: "Public Relations & Hospitality" },
      { name: "Mohammed Sajid", role: "Public Relations & Hospitality" }
    ]
  },
  {
    heading: "Ambience",
    members: [
      { name: "Priya Darshni S", role: "Ambience" },
      { name: "Akshaya Pandian", role: "Ambience" }
    ]
  },
  {
    heading: "Organising Committee",
    members: [
      { name: "Haresh Kumar G S", role: "Organising Committee" },
      { name: "Mahalakshmi Karikalan", role: "Organising Committee" },
      { name: "Aniruddhan V", role: "Organising Committee" }
    ]
  }
];

const INSTRUCTIONS_SECTIONS = [
  {
    kicker: "01 / Refund Policy",
    title: "Eligible Refund Scenarios",
    warn: false,
    points: [
      "Full event cancellation: a complete refund will be issued to all ticket holders.",
      "Workshop cancellation: only the cancelled workshop ticket amount will be fully refunded.",
      "Medical emergencies: full or partial refunds may be granted upon valid documentation."
    ]
  },
  {
    kicker: "02 / Exclusions",
    title: "Scenarios Not Eligible for Refund",
    warn: true,
    points: [
      "Changes to performer lineup, event flow, or workshop timings.",
      "Personal constraints such as illness, travel delays, or changed plans.",
      "Missed sessions or late arrival after the scheduled start time."
    ]
  },
  {
    kicker: "03 / Process",
    title: "How to Request a Refund",
    warn: false,
    points: [
      "Email currents2k26@gmail.com within 1–2 days of the cancellation notice.",
      "Share your full name, ticket number, and the reason for your request.",
      "Our team will evaluate the request and reply within 3–5 business days."
    ]
  },
  {
    kicker: "04 / Timeline",
    title: "Refund Processing Timeline",
    warn: false,
    points: [
      "Approved refunds are processed within 3–5 business days.",
      "Refunds are sent back only through the original payment method."
    ]
  },
  {
    kicker: "05 / Notice",
    title: "Additional Information",
    warn: false,
    points: [
      "For questions or clarifications, contact currents2k26@gmail.com.",
      "These guidelines may be revised without prior notice; please check this page periodically."
    ]
  }
];

const SCHEDULE_DAYS = [
  {
    key: "day0",
    label: "DAY 0",
    items: [
      {
        time: "4:30 PM – 6:00 PM",
        title: "Inauguration",
        desc: "Opening ceremony of the event",
        tag: "Ceremony"
      }
    ]
  },
  {
    key: "day1",
    label: "DAY 1",
    items: [
      {
        time: "10:00 AM – 12:00 PM",
        title: "Chief Guest Talk",
        desc: "Talk by the chief guest",
        tag: "Guest Talk"
      },
      {
        time: "10:00 AM – 1:00 PM",
        title: "Hardware Workshop (Student Run)",
        desc: "Hands-on hardware-focused student-led workshop",
        tag: "Workshop"
      },
      {
        time: "2:30 PM – 6:00 PM",
        title: "Hackathon",
        desc: "Competitive hackathon session",
        venue: "Orion",
        tag: "Hackathon"
      }
    ]
  },
  {
    key: "day2",
    label: "DAY 2",
    items: [
      {
        time: "9:00 AM – 5:00 PM",
        title: "Maven Silicon Workshop",
        desc: "Understanding VLSI and its real-world application (VLSI Design Flow) - Theory & Hands-on",
        venue: "Third i",
        tag: "Workshop"
      },
      {
        time: "9:30 AM – 12:30 PM",
        title: "MathWorks Workshop",
        desc: "Technical workshop by MathWorks",
        venue: "Third i",
        tag: "Workshop"
      },
      {
        time: "9:30 AM – 1:30 PM",
        title: "Ditto Cybersecurity Workshop",
        desc: "Cybersecurity workshop session",
        tag: "Workshop"
      },
      {
        time: "2:00 PM – 5:00 PM",
        title: "BIS Guest Lecture",
        desc: "Guest lecture session",
        tag: "Guest Lecture"
      },
      {
        time: "3:00 PM – 6:00 PM",
        title: "ML Workshop",
        desc: "Neural Style Transfer workshop",
        tag: "Workshop"
      },
      {
        time: "6:30 PM",
        title: "Lightning Feud",
        desc: "Interactive competitive event",
        tag: "Event"
      },
      {
        time: "7:00 PM",
        title: "Ohm Raider 2.1",
        desc: "Electrical-themed competitive event",
        tag: "Event"
      }
    ]
  },
  {
    key: "day3",
    label: "DAY 3",
    items: [
      {
        time: "9:30 AM – 1:30 PM",
        title: "Ditto Agentic AI Workshop",
        desc: "Agentic AI workshop",
        venue: "Orion",
        tag: "Workshop"
      },
      {
        time: "1:00 PM",
        title: "Alumni Talk",
        desc: "Talk by alumni",
        tag: "Guest Talk"
      },
      {
        time: "1:30 PM",
        title: "Colloquium Event",
        desc: "Discussion-based academic event",
        tag: "Event"
      },
      {
        time: "2:00 PM – 5:00 PM",
        title: "Software Workshop",
        desc: "Technical software-focused workshop",
        tag: "Workshop"
      },
      {
        time: "5:30 PM",
        title: "Valediction",
        desc: "Closing ceremony and wrap-up",
        tag: "Ceremony"
      },
      {
        time: "6:30 PM",
        title: "Dhruva Event",
        desc: "Flagship Dhruva event",
        tag: "Event"
      }
    ]
  }
];

const ACCOMMODATION_DATA = [
  {
    tag: "Stay Details",
    title: "Dates, Check-In & Allocation",
    body: "Hostel allocation dates, check-in windows, and reporting desk details will be announced soon. Contact currents2k26@gmail.com for hospitality queries."
  },
  {
    tag: "Fees & Guidelines",
    title: "Charges, IDs & Hospitality Contacts",
    body: "Official accommodation charges, required documents, and coordinator contacts will be shared with registered participants prior to the symposium."
  }
];

const SOCIAL_ICONS = {
  instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let currentRoute = "home";
let activeFilter = "All";
let activeDay = "all";
let selectedActivity = null;
let authMode = "signin";
let toastTimer = null;

function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

function getInitials(name) {
  const cleaned = name.replace(/^Dr\.?\s+/i, "").trim().split(/\s+/);
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return (cleaned[0][0] + cleaned[cleaned.length - 1][0]).toUpperCase();
}

function hydrateContent() {
  document.getElementById("hero-title").textContent = SITE_CONFIG.title;
  document.getElementById("hero-theme").textContent = SITE_CONFIG.theme;
  document.getElementById("footer-tagline").textContent = SITE_CONFIG.tagline;
  document.getElementById("footer-copy").textContent = SITE_CONFIG.copyright;

  const missionGrid = document.getElementById("mission-grid");
  MISSION_ITEMS.forEach((text, index) => {
    const card = document.createElement("article");
    card.className = "mission-card reveal";
    const num = document.createElement("span");
    num.className = "mission-num";
    num.textContent = String(index + 1).padStart(2, "0");
    const p = document.createElement("p");
    p.textContent = text;
    card.append(num, p);
    missionGrid.appendChild(card);
  });

  // Tronicals featured + previous issues
  const featuredWrap = document.getElementById("tronicals-featured");
  const featured = document.createElement("article");
  featured.className = "featured-issue corner-ticks";
  const fLeft = document.createElement("div");
  const fBadge = document.createElement("span");
  fBadge.className = "card-kicker";
  fBadge.textContent = `${TRONICALS_LATEST.badge} • ${TRONICALS_LATEST.volume}`;
  const fTitle = document.createElement("h2");
  fTitle.textContent = TRONICALS_LATEST.title;
  const fDesc = document.createElement("p");
  fDesc.textContent = TRONICALS_LATEST.description;
  fLeft.append(fBadge, fTitle, fDesc);

  const fBtn = document.createElement("a");
  fBtn.className = "btn-outline-cyan";
  fBtn.href = TRONICALS_LATEST.url;
  fBtn.target = "_blank";
  fBtn.rel = "noopener noreferrer";
  fBtn.textContent = "DOWNLOAD PDF";
  featured.append(fLeft, fBtn);
  featuredWrap.appendChild(featured);

  const tronicalsGrid = document.getElementById("tronicals-grid");
  TRONICALS_PREVIOUS.forEach((issue) => {
    const card = document.createElement("article");
    card.className = "issue-card corner-ticks";
    const vol = document.createElement("span");
    vol.className = "issue-vol";
    vol.textContent = issue.volume;
    const h3 = document.createElement("h3");
    h3.textContent = issue.title;
    const p = document.createElement("p");
    p.textContent = issue.description;
    const foot = document.createElement("div");
    foot.className = "issue-foot";
    const link = document.createElement("a");
    link.className = "btn-outline-cyan btn-full";
    link.href = issue.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "DOWNLOAD";
    foot.appendChild(link);
    card.append(vol, h3, p, foot);
    tronicalsGrid.appendChild(card);
  });

  // Instructions
  const instGrid = document.getElementById("instructions-grid");
  INSTRUCTIONS_SECTIONS.forEach((sec) => {
    const card = document.createElement("article");
    card.className = `policy-card corner-ticks${sec.warn ? " is-warn" : ""}`;
    const kicker = document.createElement("span");
    kicker.className = "card-kicker";
    kicker.textContent = sec.kicker;
    const h3 = document.createElement("h3");
    h3.textContent = sec.title;
    const ul = document.createElement("ul");
    ul.className = "policy-list";
    sec.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    card.append(kicker, h3, ul);
    instGrid.appendChild(card);
  });

  // Accommodation
  const accGrid = document.getElementById("accommodation-grid");
  ACCOMMODATION_DATA.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "info-card corner-ticks";
    const tag = document.createElement("span");
    tag.className = "card-kicker";
    tag.textContent = entry.tag;
    const h3 = document.createElement("h3");
    h3.textContent = entry.title;
    const p = document.createElement("p");
    p.textContent = entry.body;
    card.append(tag, h3, p);
    accGrid.appendChild(card);
  });

  // Contact cards
  const contactList = document.getElementById("contact-list");
  SITE_CONFIG.contact.forEach((item) => {
    const box = document.createElement("div");
    box.className = "contact-item";
    const head = document.createElement("div");
    head.className = "contact-item-head";
    const h3 = document.createElement("h3");
    h3.textContent = item.label;
    head.appendChild(h3);

    if (item.copyable) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn-copy";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(item.value);
          showToast(`${item.label} copied`);
        } catch {
          showToast("Select and copy manually");
        }
      });
      head.appendChild(copyBtn);
    }

    box.appendChild(head);
    if (item.href) {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.value;
      box.appendChild(a);
    } else {
      const p = document.createElement("p");
      p.textContent = item.value;
      box.appendChild(p);
    }
    contactList.appendChild(box);
  });

  // Footer socials
  const socialWrap = document.getElementById("social-links");
  SITE_CONFIG.socialLinks.forEach((s) => {
    const a = document.createElement("a");
    a.className = "social-btn";
    a.href = s.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = s.name;
    a.setAttribute("aria-label", s.name);
    a.innerHTML = SOCIAL_ICONS[s.icon] || "";
    socialWrap.appendChild(a);
  });
}

function renderTeam(query = "") {
  const container = document.getElementById("team-sections");
  const q = query.trim().toLowerCase();
  container.innerHTML = "";
  let totalMatched = 0;

  TEAM_GROUPS.forEach((group) => {
    const groupMatch = group.heading.toLowerCase().includes(q);
    const members = q && !groupMatch
      ? group.members.filter((m) => `${m.name} ${m.role}`.toLowerCase().includes(q))
      : group.members;

    if (!members.length) return;
    totalMatched += members.length;

    const section = document.createElement("section");
    section.className = "team-tier";

    const h2 = document.createElement("h2");
    h2.textContent = group.heading;

    const row = document.createElement("div");
    row.className = "team-row";

    members.forEach((m) => {
      const card = document.createElement("article");
      card.className = "member-card";

      const avatar = document.createElement("div");
      avatar.className = "member-avatar";
      if (m.photo) {
        const img = document.createElement("img");
        img.src = m.photo;
        img.alt = m.name;
        img.loading = "lazy";
        avatar.appendChild(img);
      } else {
        avatar.textContent = getInitials(m.name);
      }

      const nameEl = document.createElement("h3");
      nameEl.textContent = m.name;

      const roleEl = document.createElement("p");
      roleEl.className = "member-role";
      roleEl.textContent = m.role;

      card.append(avatar, nameEl, roleEl);
      row.appendChild(card);
    });

    section.append(h2, row);
    container.appendChild(section);
  });

  if (totalMatched === 0) {
    const empty = document.createElement("p");
    empty.className = "team-empty";
    empty.textContent = "No matching team members found.";
    container.appendChild(empty);
  }
}

document.getElementById("team-search").addEventListener("input", (e) => {
  renderTeam(e.target.value);
});

document.getElementById("help-copy-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SITE_CONFIG.email);
    showToast("Email copied: currents2k26@gmail.com");
  } catch {
    showToast("currents2k26@gmail.com");
  }
});

function renderFilters() {
  const bar = document.getElementById("filter-bar");
  const categories = ["All", ...new Set(ACTIVITIES.map((a) => a.category))];

  bar.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${cat === activeFilter ? " is-active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(cat === activeFilter));
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeFilter = cat;
      renderFilters();
      renderActivities();
    });
    bar.appendChild(btn);
  });
}

function renderActivities() {
  const grid = document.getElementById("activities-grid");
  const filtered =
    activeFilter === "All"
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeFilter);

  grid.innerHTML = "";
  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "activity-card corner-ticks";

    const topRow = document.createElement("div");
    topRow.className = "card-top-row";

    const tag = document.createElement("span");
    tag.className = "activity-tag";
    tag.textContent = item.category;

    const badge = document.createElement("span");
    badge.className = `status-badge${item.status.toLowerCase().includes("closed") ? " is-closed" : ""}`;
    badge.textContent = item.status;

    topRow.append(tag, badge);

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.short;

    const foot = document.createElement("div");
    foot.className = "card-foot";

    const meta = document.createElement("span");
    meta.className = "card-meta";
    meta.textContent = item.meta;

    const action = document.createElement("button");
    action.type = "button";
    action.className = "card-action";
    action.textContent = "Details →";
    action.addEventListener("click", () => openActivityModal(item));

    foot.append(meta, action);
    card.append(topRow, h3, p, foot);

    if (!prefersReducedMotion && hasFinePointer) {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -4.5;
        const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    }

    grid.appendChild(card);
  });
}

function renderScheduleTabs() {
  const bar = document.getElementById("schedule-tabs");
  const tabs = [
    { key: "all", label: "All Days" },
    ...SCHEDULE_DAYS.map((d) => ({ key: d.key, label: d.label }))
  ];

  bar.innerHTML = "";
  tabs.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${t.key === activeDay ? " is-active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(t.key === activeDay));
    btn.textContent = t.label;
    btn.addEventListener("click", () => {
      activeDay = t.key;
      renderScheduleTabs();
      renderSchedule();
    });
    bar.appendChild(btn);
  });
}

function renderSchedule() {
  const wrap = document.getElementById("schedule-sections");
  const days = activeDay === "all" ? SCHEDULE_DAYS : SCHEDULE_DAYS.filter((d) => d.key === activeDay);

  wrap.innerHTML = "";
  days.forEach((day) => {
    const block = document.createElement("section");
    block.className = "schedule-day-block";

    const h2 = document.createElement("h2");
    h2.textContent = day.label;

    const list = document.createElement("div");
    list.className = "schedule-list";

    day.items.forEach((item) => {
      const row = document.createElement("article");
      row.className = "schedule-row";

      const left = document.createElement("div");
      const timeEl = document.createElement("span");
      timeEl.className = "schedule-time";
      timeEl.textContent = item.time;
      left.appendChild(timeEl);
      if (item.venue) {
        const venueEl = document.createElement("span");
        venueEl.className = "schedule-venue";
        venueEl.textContent = `Venue: ${item.venue}`;
        left.appendChild(venueEl);
      }

      const mid = document.createElement("div");
      mid.className = "schedule-info";
      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.desc;
      mid.append(h3, p);

      const badge = document.createElement("span");
      badge.className = "status-badge";
      badge.textContent = item.tag;

      row.append(left, mid, badge);
      list.appendChild(row);
    });

    block.append(h2, list);
    wrap.appendChild(block);
  });
}

function navigateTo(rawRoute, { pushHash = true, scrollTarget = "" } = {}) {
  const route = ROUTES.includes(rawRoute) ? rawRoute : "home";
  currentRoute = route;

  setDrawer(false);

  document.querySelectorAll(".spa-view").forEach((view) => {
    view.hidden = view.dataset.view !== route;
  });

  document.querySelectorAll("[data-route]").forEach((el) => {
    const active = el.dataset.route === route;
    el.classList.toggle("is-active", active);
    if (active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });

  const labelMap = {
    home: "Currents '26 - The Annual Technical Symposium of NIT Trichy",
    activities: "Activities — Currents '26",
    tronicals: "Tronicals | Currents '26",
    team: "EEEA Core Team | Currents '26",
    instructions: "Instructions | Currents '26",
    schedule: "Schedule — Currents '26",
    accommodation: "Accommodation — Currents '26",
    contact: "Contact Us — Currents '26"
  };
  document.title = labelMap[route] || labelMap.home;

  if (pushHash) {
    const nextHash = `#${route}`;
    if (window.location.hash !== nextHash) {
      history.pushState(null, "", nextHash);
    }
  }

  if (route === "home") {
    resizeScope();
    if (!prefersReducedMotion && !scopeHeld && scopeRafId === null) {
      scopeRafId = requestAnimationFrame(tickScope);
    }
    if (scrollTarget) {
      requestAnimationFrame(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  } else {
    if (scopeRafId !== null) {
      cancelAnimationFrame(scopeRafId);
      scopeRafId = null;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  document.getElementById("scroll-progress").style.transform = "scaleX(0)";
}

document.querySelectorAll("[data-route]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(el.dataset.route);
  });
});

document.getElementById("hero-about-btn").addEventListener("click", (e) => {
  e.preventDefault();
  navigateTo("home", { scrollTarget: "about-anchor" });
});

window.addEventListener("hashchange", () => {
  const clean = window.location.hash.replace("#", "").toLowerCase();
  if (clean === "about-anchor" || clean === "vision-mission") {
    navigateTo("home", { pushHash: false, scrollTarget: clean });
    return;
  }
  navigateTo(clean || "home", { pushHash: false });
});

function openModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = true;
  document.body.style.overflow = "";
}

function openActivityModal(item) {
  selectedActivity = item;
  document.getElementById("detail-tag").textContent = item.category;
  const badge = document.getElementById("detail-status-badge");
  const isClosed = item.status.toLowerCase().includes("closed");
  badge.textContent = item.status;
  badge.classList.toggle("is-closed", isClosed);
  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-desc").textContent = item.description;
  document.getElementById("detail-meta").textContent = `${item.dayLabel} • ${item.slot}`;
  document.getElementById("detail-form-note").textContent = isClosed
    ? "Registrations are currently closed for this workshop on the official portal."
    : "";
  const msg = document.getElementById("detail-form-msg");
  msg.textContent = "";
  msg.className = "form-msg";
  openModal("detail-modal");
}

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  document.getElementById("login-title").textContent = isSignup ? "Create Account" : "Access Portal";
  document.getElementById("login-subtitle").textContent = isSignup
    ? "Register to manage your Currents '26 activities"
    : "Enter your credentials to manage your registrations";
  document.getElementById("login-name-field").hidden = !isSignup;
  document.getElementById("forgot-row").hidden = isSignup;
  document.getElementById("login-submit-btn").textContent = isSignup ? "Create Account →" : "Sign In →";
  document.getElementById("auth-switch-prompt").textContent = isSignup ? "Already have an account?" : "Not registered yet?";
  document.getElementById("toggle-auth-mode-btn").textContent = isSignup ? "Sign In" : "Create Account";
  const msg = document.getElementById("login-msg");
  msg.textContent = "";
  msg.className = "form-msg";
}

document.getElementById("toggle-auth-mode-btn").addEventListener("click", () => {
  setAuthMode(authMode === "signin" ? "signup" : "signin");
});

document.getElementById("toggle-pass-btn").addEventListener("click", (e) => {
  const input = document.getElementById("login-pass");
  const showing = input.type === "text";
  input.type = showing ? "password" : "text";
  e.currentTarget.setAttribute("aria-pressed", String(!showing));
  e.currentTarget.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

document.getElementById("forgot-pass-btn").addEventListener("click", () => {
  const idVal = document.getElementById("login-identifier").value.trim();
  const msg = document.getElementById("login-msg");
  msg.className = "form-msg ok";
  msg.textContent = idVal
    ? `Password reset isn't enabled in this preview for ${idVal}. Contact currents2k26@gmail.com for help.`
    : "Enter your email or phone above, then tap Forgot Password.";
});

document.getElementById("google-login-btn").addEventListener("click", () => {
  const msg = document.getElementById("login-msg");
  msg.className = "form-msg ok";
  msg.textContent = "Google Sign-In is disabled in this frontend preview.";
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

const drawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const navToggle = document.getElementById("nav-toggle");

function setDrawer(open) {
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  drawerBackdrop.hidden = !open;
  navToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

navToggle.addEventListener("click", () => setDrawer(true));
document.getElementById("drawer-close").addEventListener("click", () => setDrawer(false));
drawerBackdrop.addEventListener("click", () => setDrawer(false));

document.getElementById("open-login").addEventListener("click", () => {
  setAuthMode("signin");
  openModal("login-modal");
});

document.getElementById("open-login-mobile").addEventListener("click", () => {
  setDrawer(false);
  setAuthMode("signin");
  openModal("login-modal");
});

document.getElementById("detail-register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nameVal = document.getElementById("reg-name").value.trim();
  const rollVal = document.getElementById("reg-roll").value.trim();
  const mailVal = document.getElementById("reg-email").value.trim();
  const msg = document.getElementById("detail-form-msg");
  const btn = document.getElementById("detail-submit-btn");
  msg.className = "form-msg";

  if (nameVal.length < 2) {
    msg.textContent = "Please enter your full name.";
    msg.classList.add("err");
    return;
  }
  if (rollVal.length < 6) {
    msg.textContent = "Please enter a valid roll number.";
    msg.classList.add("err");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailVal)) {
    msg.textContent = "Please enter a valid email address.";
    msg.classList.add("err");
    return;
  }

  const eventName = selectedActivity ? selectedActivity.title : "General";

  if (!SITE_CONFIG.sheetUrl) {
    msg.textContent = `Validated for ${eventName}. Paste your Apps Script URL into SITE_CONFIG.sheetUrl to save live.`;
    msg.classList.add("ok");
    e.target.reset();
    return;
  }

  btn.disabled = true;
  btn.textContent = "Submitting...";

  const formData = new FormData();
  formData.append("name", nameVal);
  formData.append("roll", rollVal);
  formData.append("mail", mailVal);
  formData.append("event", eventName);

  try {
    await fetch(SITE_CONFIG.sheetUrl, {
      method: "POST",
      body: formData,
      mode: "no-cors"
    });
    msg.textContent = `Registered ${nameVal} (${rollVal}) for ${eventName}!`;
    msg.classList.add("ok");
    const rect = btn.getBoundingClientRect();
    spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
    e.target.reset();
  } catch {
    msg.textContent = "Network error. Please try again.";
    msg.classList.add("err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Confirm Registration";
  }
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("login-name").value.trim();
  const identifier = document.getElementById("login-identifier").value.trim();
  const pass = document.getElementById("login-pass").value;
  const msg = document.getElementById("login-msg");
  msg.className = "form-msg";

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  const isPhone = /^\+?[0-9\s-]{10,15}$/.test(identifier);

  if (authMode === "signup" && fullName.length < 2) {
    msg.textContent = "Please enter your full name.";
    msg.classList.add("err");
    return;
  }
  if (!isEmail && !isPhone) {
    msg.textContent = "Enter a valid email address or 10-digit phone number.";
    msg.classList.add("err");
    return;
  }
  if (pass.length < 6) {
    msg.textContent = "Password must be at least 6 characters.";
    msg.classList.add("err");
    return;
  }

  msg.textContent = authMode === "signup"
    ? "Account created (preview mode - no backend connected)."
    : "Signed in (preview mode - no backend connected).";
  msg.classList.add("ok");
  e.target.reset();
});

document.getElementById("query-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("query-name").value.trim();
  const email = document.getElementById("query-email").value.trim();
  const college = document.getElementById("query-college").value.trim();
  const text = document.getElementById("query-msg").value.trim();
  const status = document.getElementById("query-status");
  status.className = "form-msg";

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || college.length < 2 || text.length < 8) {
    status.textContent = "Please fill Name, Email, College, and Query (8+ characters).";
    status.classList.add("err");
    return;
  }

  status.textContent = "Message looks good! For urgent queries, email currents2k26@gmail.com directly.";
  status.classList.add("ok");
  e.target.reset();
});

const progressBar = document.getElementById("scroll-progress");
let scrollTicking = false;

window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      scrollTicking = false;
    });
  },
  { passive: true }
);

const scopeCanvas = document.getElementById("scope-canvas");
const scopeCtx = scopeCanvas.getContext("2d");
const heroEl = document.getElementById("home-hero");
const scopeReadout = document.getElementById("scope-readout");
const scopeHoldBtn = document.getElementById("scope-hold-btn");
const scopeHoldLabel = document.getElementById("scope-hold-label");

let scopeW = 0;
let scopeH = 0;
let scopePhase = 0;
let heroVisible = true;
let scopeRafId = null;
let scopeMode = "ecg";
let scopeHeld = false;
let lastReadoutText = "";
let nodes = [];
let mouseX = -999;
let mouseY = -999;

const BASE_SPEED = 0.025;
const BASE_AMP_SCALE = 1;
let targetSpeed = BASE_SPEED;
let currentSpeed = BASE_SPEED;
let targetAmpScale = BASE_AMP_SCALE;
let currentAmpScale = BASE_AMP_SCALE;

function seedNodes() {
  const count = scopeW < 640 ? 18 : 38;
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * scopeW,
    y: Math.random() * scopeH,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28
  }));
}

function updateReadout() {
  let nextText = "";
  if (scopeMode === "ecg") {
    const bpm = Math.round(72 + (currentSpeed - BASE_SPEED) * 900);
    nextText = `${bpm} BPM`;
  } else if (scopeMode === "sine") {
    const hz = Math.round(50 + (currentSpeed - BASE_SPEED) * 320);
    nextText = `${hz} Hz AC`;
  } else {
    const duty = Math.round(Math.min(Math.max(50 + (currentAmpScale - 1) * 55, 15), 85));
    nextText = `${duty}% DUTY`;
  }
  if (nextText !== lastReadoutText) {
    scopeReadout.textContent = nextText;
    lastReadoutText = nextText;
  }
}

function resizeScope() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  scopeW = heroEl.clientWidth;
  scopeH = heroEl.clientHeight;
  if (!scopeW || !scopeH) return;
  scopeCanvas.width = Math.floor(scopeW * dpr);
  scopeCanvas.height = Math.floor(scopeH * dpr);
  scopeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  seedNodes();
  if (prefersReducedMotion || scopeHeld) drawScopeFrame();
}

function drawMesh() {
  const maxDist = scopeW < 640 ? 130 : 175;
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    if (!prefersReducedMotion && !scopeHeld) {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > scopeW) a.vx *= -1;
      if (a.y < 0 || a.y > scopeH) a.vy *= -1;
    }

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist > maxDist) continue;
      const alpha = (1 - dist / maxDist) * 0.22;
      scopeCtx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
      scopeCtx.lineWidth = 1;
      scopeCtx.beginPath();
      scopeCtx.moveTo(a.x, a.y);
      scopeCtx.lineTo(b.x, b.y);
      scopeCtx.stroke();
    }

    const md = Math.hypot(a.x - mouseX, a.y - mouseY);
    if (md < 180) {
      const ma = (1 - md / 180) * 0.35;
      scopeCtx.strokeStyle = `rgba(186, 230, 253, ${ma.toFixed(3)})`;
      scopeCtx.beginPath();
      scopeCtx.moveTo(a.x, a.y);
      scopeCtx.lineTo(mouseX, mouseY);
      scopeCtx.stroke();
    }

    scopeCtx.fillStyle = "rgba(186, 230, 253, 0.48)";
    scopeCtx.beginPath();
    scopeCtx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
    scopeCtx.fill();
  }
}

function ecgWave(u) {
  const g = (mu, sigma) => Math.exp(-0.5 * ((u - mu) / sigma) ** 2);
  return (
    0.16 * g(0.20, 0.032) -
    0.14 * g(0.345, 0.014) +
    1.0 * g(0.38, 0.015) -
    0.28 * g(0.415, 0.016) +
    0.28 * g(0.62, 0.055)
  );
}

function pwmWave(u, duty) {
  const edge = 0.014;
  if (u < edge) return -1 + (u / edge) * 2;
  if (u < duty) return 1;
  if (u < duty + edge) return 1 - ((u - duty) / edge) * 2;
  return -1;
}

function drawScopeFrame() {
  if (!scopeW || !scopeH) return;
  scopeCtx.clearRect(0, 0, scopeW, scopeH);
  drawMesh();

  const midY = scopeH * 0.54;
  const isMobile = scopeW < 640;
  const step = isMobile ? 2 : 1;

  scopeCtx.strokeStyle = "rgba(94, 234, 212, 0.08)";
  scopeCtx.lineWidth = 1;
  scopeCtx.beginPath();
  scopeCtx.moveTo(0, midY);
  scopeCtx.lineTo(scopeW, midY);
  scopeCtx.stroke();

  if (scopeMode === "ecg") {
    const period = isMobile ? Math.max(210, scopeW * 0.58) : Math.max(270, scopeW * 0.28);
    const amp = (isMobile ? Math.min(54, scopeH * 0.085) : Math.min(86, scopeH * 0.13)) * currentAmpScale;

    scopeCtx.beginPath();
    scopeCtx.strokeStyle = "rgba(94, 234, 212, 0.72)";
    scopeCtx.lineWidth = isMobile ? 1.6 : 2;
    scopeCtx.shadowColor = "#5eead4";
    scopeCtx.shadowBlur = isMobile ? 5 : 9;

    for (let x = 0; x <= scopeW; x += step) {
      const u = ((((x - scopePhase * 62) % period) + period) % period) / period;
      const edgeFade = Math.sin((x / scopeW) * Math.PI);
      const y = midY - ecgWave(u) * amp * Math.max(0.2, edgeFade);
      if (x === 0) scopeCtx.moveTo(x, y);
      else scopeCtx.lineTo(x, y);
    }
    scopeCtx.stroke();
  } else if (scopeMode === "sine") {
    const baseAmp = (isMobile ? Math.min(42, scopeH * 0.07) : Math.min(68, scopeH * 0.11)) * currentAmpScale;
    const waves = [
      { mult: 0.62, freq: 0.015, off: 1.9, color: "rgba(245, 158, 11, 0.34)", blur: 5, width: 1.4 },
      { mult: 1.0, freq: 0.011, off: 0, color: "rgba(94, 234, 212, 0.78)", blur: isMobile ? 5 : 10, width: 2 }
    ];
    waves.forEach((w) => {
      scopeCtx.beginPath();
      scopeCtx.strokeStyle = w.color;
      scopeCtx.lineWidth = w.width;
      scopeCtx.shadowColor = w.color;
      scopeCtx.shadowBlur = w.blur;
      for (let x = 0; x <= scopeW; x += 2) {
        const env = Math.sin((x / scopeW) * Math.PI);
        const y = midY + Math.sin(x * w.freq + scopePhase * 1.4 + w.off) * baseAmp * w.mult * env;
        if (x === 0) scopeCtx.moveTo(x, y);
        else scopeCtx.lineTo(x, y);
      }
      scopeCtx.stroke();
    });
  } else {
    const period = isMobile ? 130 : 190;
    const amp = isMobile ? Math.min(34, scopeH * 0.058) : Math.min(52, scopeH * 0.08);
    const duty = Math.min(Math.max(0.5 + (currentAmpScale - 1) * 0.55, 0.15), 0.85);

    scopeCtx.beginPath();
    scopeCtx.strokeStyle = "rgba(245, 158, 11, 0.82)";
    scopeCtx.lineWidth = isMobile ? 1.6 : 2;
    scopeCtx.lineJoin = "round";
    scopeCtx.shadowColor = "#f59e0b";
    scopeCtx.shadowBlur = isMobile ? 5 : 9;

    for (let x = 0; x <= scopeW; x += step) {
      const u = ((((x - scopePhase * 56) % period) + period) % period) / period;
      const y = midY - pwmWave(u, duty) * amp;
      if (x === 0) scopeCtx.moveTo(x, y);
      else scopeCtx.lineTo(x, y);
    }
    scopeCtx.stroke();
  }

  scopeCtx.shadowBlur = 0;
  updateReadout();
}

function tickScope() {
  if (currentRoute !== "home" || !heroVisible || prefersReducedMotion || scopeHeld) {
    scopeRafId = null;
    return;
  }
  currentSpeed += (targetSpeed - currentSpeed) * 0.06;
  currentAmpScale += (targetAmpScale - currentAmpScale) * 0.06;
  scopePhase += currentSpeed;

  drawScopeFrame();
  scopeRafId = requestAnimationFrame(tickScope);
}

function setScopeMode(mode, notify = false) {
  scopeMode = mode;
  document.querySelectorAll(".scope-pill").forEach((pill) => {
    const active = pill.dataset.mode === mode;
    pill.classList.toggle("is-active", active);
    pill.setAttribute("aria-pressed", String(active));
  });
  drawScopeFrame();
  if (notify) {
    const labels = { ecg: "ECG Bio-Signal", sine: "50 Hz AC Sine", pwm: "PWM Digital Pulse" };
    showToast(`Scope: ${labels[mode]}`);
  }
}

function toggleScopeHold() {
  scopeHeld = !scopeHeld;
  scopeHoldBtn.classList.toggle("is-held", scopeHeld);
  scopeHoldBtn.setAttribute("aria-pressed", String(scopeHeld));
  scopeHoldLabel.textContent = scopeHeld ? "HOLD" : "LIVE";
  if (!scopeHeld && currentRoute === "home" && heroVisible && !prefersReducedMotion && scopeRafId === null) {
    scopeRafId = requestAnimationFrame(tickScope);
  }
  showToast(scopeHeld ? "Waveform frozen (HOLD)" : "Waveform live");
}

document.querySelectorAll(".scope-pill").forEach((pill) => {
  pill.addEventListener("click", () => setScopeMode(pill.dataset.mode, true));
});

scopeHoldBtn.addEventListener("click", toggleScopeHold);

if (!prefersReducedMotion && hasFinePointer) {
  heroEl.addEventListener(
    "mousemove",
    (e) => {
      const rect = heroEl.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      const xRatio = Math.min(Math.max(mouseX / (rect.width || 1), 0), 1);
      const yRatio = Math.min(Math.max(mouseY / (rect.height || 1), 0), 1);

      targetSpeed = 0.012 + xRatio * 0.063;
      targetAmpScale = 0.65 + (1 - yRatio) * 0.85;
    },
    { passive: true }
  );

  heroEl.addEventListener("mouseleave", () => {
    mouseX = -999;
    mouseY = -999;
    targetSpeed = BASE_SPEED;
    targetAmpScale = BASE_AMP_SCALE;
  });
}

const heroObserver = new IntersectionObserver((entries) => {
  heroVisible = entries[0].isIntersecting;
  if (currentRoute === "home" && heroVisible && !prefersReducedMotion && !scopeHeld && scopeRafId === null) {
    scopeRafId = requestAnimationFrame(tickScope);
  }
});

const sparkCanvas = document.getElementById("spark-canvas");
const sparkCtx = sparkCanvas.getContext("2d");
const sparks = [];
let sparkRafId = null;

function resizeSparks() {
  sparkCanvas.width = window.innerWidth;
  sparkCanvas.height = window.innerHeight;
}

function spawnSparks(x, y, count = 14) {
  if (prefersReducedMotion || sparks.length > 42) return;
  const palette = ["#5eead4", "#bae6fd", "#f59e0b"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.03 + Math.random() * 0.025,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
  if (sparkRafId === null) sparkRafId = requestAnimationFrame(tickSparks);
}

function tickSparks() {
  sparkCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    const px = p.x;
    const py = p.y;
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.93;
    p.vy *= 0.93;
    p.vy += 0.1;
    p.life -= p.decay;

    if (p.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    sparkCtx.beginPath();
    sparkCtx.globalAlpha = p.life;
    sparkCtx.strokeStyle = p.color;
    sparkCtx.lineWidth = 2;
    sparkCtx.moveTo(px, py);
    sparkCtx.lineTo(p.x, p.y);
    sparkCtx.stroke();
  }
  sparkCtx.globalAlpha = 1;

  if (sparks.length > 0) {
    sparkRafId = requestAnimationFrame(tickSparks);
  } else {
    sparkCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
    sparkRafId = null;
  }
}

function initReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (prefersReducedMotion) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  nodes.forEach((n) => revealObserver.observe(n));
}

const paletteInput = document.getElementById("palette-input");
const paletteList = document.getElementById("palette-list");
let paletteIndex = 0;
let filteredPaletteActions = [];

function getPaletteActions() {
  const go = (route, scrollTarget = "") => () => {
    closeModal("palette-modal");
    navigateTo(route, { scrollTarget });
  };
  const switchScope = (mode) => () => {
    closeModal("palette-modal");
    navigateTo("home");
    setScopeMode(mode, true);
  };

  const base = [
    { label: "HOME", group: "Page", run: go("home") },
    { label: "About Us & Heritage Timeline", group: "Home", run: go("home", "about-anchor") },
    { label: "Vision & Mission", group: "Home", run: go("home", "vision-mission") },
    { label: "ACTIVITIES", group: "Page", run: go("activities") },
    { label: "TRONICALS MAGAZINE", group: "Page", run: go("tronicals") },
    { label: "EEE ASSOCIATION CORE (TEAM)", group: "Page", run: go("team") },
    { label: "INSTRUCTIONS & GUIDELINES", group: "Page", run: go("instructions") },
    { label: "CURRENTS '26 SCHEDULE", group: "Page", run: go("schedule") },
    { label: "ACCOMMODATION", group: "Page", run: go("accommodation") },
    { label: "CONTACT US", group: "Page", run: go("contact") },
    {
      label: "Open Access Portal (Login)",
      group: "Action",
      run: () => {
        closeModal("palette-modal");
        setAuthMode("signin");
        openModal("login-modal");
      }
    },
    { label: "Scope → ECG Bio-Signal", group: "Signal", run: switchScope("ecg") },
    { label: "Scope → 50 Hz AC Sine", group: "Signal", run: switchScope("sine") },
    { label: "Scope → PWM Digital Pulse", group: "Signal", run: switchScope("pwm") },
    {
      label: scopeHeld ? "Resume Live Waveform" : "Freeze Waveform (HOLD)",
      group: "Signal",
      run: () => {
        closeModal("palette-modal");
        toggleScopeHold();
      }
    }
  ];

  const eventItems = ACTIVITIES.map((act) => ({
    label: act.title,
    group: act.category,
    run: () => {
      closeModal("palette-modal");
      navigateTo("activities");
      openActivityModal(act);
    }
  }));

  return [...base, ...eventItems];
}

function renderPalette(query = "") {
  const q = query.trim().toLowerCase();
  const all = getPaletteActions();
  filteredPaletteActions = q
    ? all.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q))
    : all;
  paletteIndex = 0;

  paletteList.innerHTML = "";
  if (!filteredPaletteActions.length) {
    const empty = document.createElement("p");
    empty.className = "palette-empty";
    empty.textContent = "No matching pages or activities.";
    paletteList.appendChild(empty);
    return;
  }

  filteredPaletteActions.forEach((action, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `palette-item${idx === paletteIndex ? " is-selected" : ""}`;
    btn.setAttribute("role", "option");
    const labelSpan = document.createElement("span");
    labelSpan.textContent = action.label;
    const groupSpan = document.createElement("span");
    groupSpan.className = "palette-group";
    groupSpan.textContent = action.group;
    btn.append(labelSpan, groupSpan);
    btn.addEventListener("click", action.run);
    paletteList.appendChild(btn);
  });
}

function openPalette() {
  setDrawer(false);
  closeModal("detail-modal");
  closeModal("login-modal");
  paletteInput.value = "";
  renderPalette("");
  openModal("palette-modal");
  setTimeout(() => paletteInput.focus(), 20);
}

document.getElementById("footer-palette-btn").addEventListener("click", openPalette);
document.getElementById("drawer-palette-btn").addEventListener("click", openPalette);
paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));

paletteInput.addEventListener("keydown", (e) => {
  if (!filteredPaletteActions.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    paletteIndex = (paletteIndex + 1) % filteredPaletteActions.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    paletteIndex = (paletteIndex - 1 + filteredPaletteActions.length) % filteredPaletteActions.length;
  } else if (e.key === "Enter") {
    e.preventDefault();
    filteredPaletteActions[paletteIndex].run();
    return;
  } else {
    return;
  }
  paletteList.querySelectorAll(".palette-item").forEach((el, idx) => {
    el.classList.toggle("is-selected", idx === paletteIndex);
    if (idx === paletteIndex) el.scrollIntoView({ block: "nearest" });
  });
});

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const modal = document.getElementById("palette-modal");
    if (modal.hidden) openPalette();
    else closeModal("palette-modal");
    return;
  }
  if (e.key !== "Escape") return;
  setDrawer(false);
  closeModal("detail-modal");
  closeModal("login-modal");
  closeModal("palette-modal");
});

hydrateContent();
renderTeam();
renderFilters();
renderActivities();
renderScheduleTabs();
renderSchedule();
initReveals();
resizeSparks();
updateReadout();

window.addEventListener("resize", () => {
  if (currentRoute === "home") resizeScope();
  resizeSparks();
});

const initialHash = window.location.hash.replace("#", "").toLowerCase();
if (initialHash === "about-anchor" || initialHash === "vision-mission") {
  navigateTo("home", { pushHash: false, scrollTarget: initialHash });
} else {
  navigateTo(initialHash || "home", { pushHash: false });
}

heroObserver.observe(heroEl);