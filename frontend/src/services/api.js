const API_BASE = import.meta.env.VITE_API_URL || "/api";

export const FALLBACK_COURSES = [
  {
    id: null,
    title: "HDCA - Honours Diploma in Computer Applications",
    slug: "hdca-honours-diploma-in-computer-applications",
    code: "CSC-HDCA",
    category: "Diploma & Office",
    duration: "12 Months",
    level: "Job Oriented",
    fee: "18500.00",
    short_description:
      "Complete 1-year career diploma covering MS Office, Tally Prime with GST, C, C++, Python, and Web Design.",
    description:
      "Our flagship Honours Diploma in Computer Applications (HDCA) transforms beginners into confident office and IT professionals with 100% practical lab training.",
    eligibility: "10th / 12th / Any Graduate",
    certification: "CSC ISO-Certified Honours Diploma (HDCA)",
    highlights: [
      "1-on-1 Dedicated Lab System for Every Student",
      "Live Accounting & GST Return Filing Practice",
      "Mini Project & Viva Assessment",
      "100% Placement & Resume Assistance",
    ],
    syllabus: [
      {
        module: "Module 1: Computer Fundamentals & MS Office",
        topics: ["Windows 11 & File Management", "MS Word Documentation", "MS Excel Formulas & Pivot Tables"],
      },
      {
        module: "Module 2: Tally Prime & GST Accounting",
        topics: ["Company Creation & Ledgers", "GST Billing, GSTR-1 & GSTR-3B"],
      },
    ],
    career_roles: ["Office Administrator", "Junior Accountant", "MIS Executive"],
    is_featured: true,
  },
  {
    id: null,
    title: "DCA - Diploma in Computer Applications",
    slug: "dca-diploma-in-computer-applications",
    code: "CSC-DCA",
    category: "Diploma & Office",
    duration: "6 Months",
    level: "Beginner",
    fee: "8500.00",
    short_description:
      "Essential 6-month diploma covering Windows, MS Office Suite, Internet, C, and Database basics.",
    description:
      "Designed for school/college students and job seekers, DCA builds strong everyday computing, spreadsheet analytics, and foundational programming skills.",
    eligibility: "10th Pass & Above",
    certification: "CSC Diploma in Computer Applications (DCA)",
    highlights: [
      "Beginner-Friendly Step-by-Step Training",
      "Practical Assignments Every Session",
      "Flexible Morning, Evening & Weekend Batches",
    ],
    syllabus: [
      {
        module: "Module 1: MS Office Productivity",
        topics: ["MS Word Mail Merge", "MS Excel VLOOKUP & Charts", "MS PowerPoint"],
      },
    ],
    career_roles: ["Data Entry Operator", "Computer Operator", "Back Office Executive"],
    is_featured: true,
  },
  {
    id: null,
    title: "Python Full Stack Development (Django & React)",
    slug: "python-full-stack-development",
    code: "CSC-PYFS",
    category: "Web & Full Stack",
    duration: "6 Months",
    level: "Job Oriented",
    fee: "24000.00",
    short_description:
      "Build real-world web apps using Python, Django REST Framework, PostgreSQL, and React JS.",
    description:
      "Master end-to-end software engineering by building scalable REST APIs in Django with PostgreSQL and modern interactive UIs in React.",
    eligibility: "12th / Any Degree / Coding Enthusiasts",
    certification: "CSC Certified Full Stack Python Developer",
    highlights: [
      "Hands-On Django + PostgreSQL + React Stack",
      "3 Live Full-Stack Capstone Projects",
      "Mock Technical Interviews & GitHub Portfolio",
    ],
    syllabus: [
      {
        module: "Module 1: Python & OOP Mastery",
        topics: ["Data Structures", "OOP & Virtual Environments"],
      },
      {
        module: "Module 2: React & Django REST + PostgreSQL",
        topics: ["React Hooks & Router", "Django Models & PostgreSQL", "REST APIs"],
      },
    ],
    career_roles: ["Full Stack Developer", "Python Django Developer", "React Frontend Engineer"],
    is_featured: true,
  },
  {
    id: null,
    title: "Tally Prime with GST & E-Filing",
    slug: "tally-prime-with-gst",
    code: "CSC-TALLY",
    category: "Accounting & Tally",
    duration: "3 Months",
    level: "Job Oriented",
    fee: "7500.00",
    short_description:
      "Industry-oriented computerized accounting with Tally Prime, GST invoicing, TDS, and payroll.",
    description:
      "Become job-ready for accounting and finance roles with practical training on real business scenarios in Tally Prime.",
    eligibility: "12th / B.Com / Commerce & Non-Commerce Students",
    certification: "CSC Certified Tally Prime & GST Specialist",
    highlights: [
      "Real Invoice & Voucher Case Studies",
      "Complete GST Return & E-Way Bill Simulation",
    ],
    syllabus: [
      {
        module: "Module 1: Tally Prime & GST",
        topics: ["Ledgers & Vouchers", "GSTR-1 & GSTR-3B", "TDS & Payroll"],
      },
    ],
    career_roles: ["Accounts Executive", "Tally Operator", "GST Billing Executive"],
    is_featured: true,
  },
];

async function parseResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (data.detail) {
      throw new Error(String(data.detail));
    }
    const entries = Object.entries(data);
    if (entries.length > 0) {
      const messages = entries.map(([field, msg]) => {
        const text = Array.isArray(msg) ? msg[0] : msg;
        return field === "non_field_errors" ? String(text) : `${field.replace(/_/g, " ")}: ${text}`;
      });
      throw new Error(messages.join(" | "));
    }
    throw new Error("Something went wrong. Please try again.");
  }
  return data;
}

export async function fetchCourses(params = {}) {
  const query = new URLSearchParams();
  if (params.category && params.category !== "All") {
    query.set("category", params.category);
  }
  if (params.search) {
    query.set("search", params.search);
  }
  if (params.featured) {
    query.set("featured", "true");
  }
  const qs = query.toString();
  const res = await fetch(`${API_BASE}/courses/${qs ? `?${qs}` : ""}`);
  return parseResponse(res);
}

export async function fetchCourseBySlug(slug) {
  const res = await fetch(`${API_BASE}/courses/${slug}/`);
  return parseResponse(res);
}

export async function submitAdmissionEnquiry(payload) {
  const res = await fetch(`${API_BASE}/enquiries/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function submitContactMessage(payload) {
  const res = await fetch(`${API_BASE}/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}
