from django.core.management.base import BaseCommand
from institute.models import Course

COURSES_DATA = [
    {
        "title": "HDCA - Honours Diploma in Computer Applications",
        "slug": "hdca-honours-diploma-in-computer-applications",
        "code": "CSC-HDCA",
        "category": "Diploma & Office",
        "duration": "12 Months",
        "level": "Job Oriented",
        "fee": "18500.00",
        "short_description": "Complete 1-year career diploma covering MS Office, Tally Prime with GST, C, C++, Python, and Web Design.",
        "description": "Our flagship Honours Diploma in Computer Applications (HDCA) transforms beginners into confident office and IT professionals. Students gain 100% practical lab training across office automation, accounting with GST, programming fundamentals, and responsive web development.",
        "eligibility": "10th / 12th / Any Graduate",
        "certification": "CSC ISO-Certified Honours Diploma (HDCA)",
        "highlights": [
            "1-on-1 Dedicated Lab System for Every Student",
            "Live Accounting & GST Return Filing Practice",
            "Mini Project & Viva Assessment",
            "100% Placement & Resume Assistance",
        ],
        "syllabus": [
            {
                "module": "Module 1: Computer Fundamentals & MS Office",
                "topics": ["Windows 11 & File Management", "MS Word Documentation", "MS Excel Formulas & Pivot Tables", "MS PowerPoint & Internet"],
            },
            {
                "module": "Module 2: Tally Prime & GST Accounting",
                "topics": ["Company Creation & Ledgers", "Inventory & Voucher Entry", "GST Billing, GSTR-1 & GSTR-3B", "Payroll & TDS Basics"],
            },
            {
                "module": "Module 3: Programming Foundation",
                "topics": ["C Programming & Pointers", "Object-Oriented C++", "Python Core & File Handling"],
            },
            {
                "module": "Module 4: Web Design & Database",
                "topics": ["HTML5 & CSS3 Layouts", "JavaScript Essentials", "SQL & PostgreSQL Queries"],
            },
        ],
        "career_roles": ["Office Administrator", "Junior Accountant", "MIS Executive", "Support Programmer"],
        "is_featured": True,
        "display_order": 1,
    },
    {
        "title": "DCA - Diploma in Computer Applications",
        "slug": "dca-diploma-in-computer-applications",
        "code": "CSC-DCA",
        "category": "Diploma & Office",
        "duration": "6 Months",
        "level": "Beginner",
        "fee": "8500.00",
        "short_description": "Essential 6-month diploma covering Windows, MS Office Suite, Internet, C, and Database basics.",
        "description": "Designed for school/college students and job seekers, DCA builds strong everyday computing, document formatting, spreadsheet analytics, and foundational programming skills required across government and corporate offices.",
        "eligibility": "10th Pass & Above",
        "certification": "CSC Diploma in Computer Applications (DCA)",
        "highlights": [
            "Beginner-Friendly Step-by-Step Training",
            "Practical Assignments Every Session",
            "Recognized Certificate for Govt & Private Jobs",
            "Flexible Morning, Evening & Weekend Batches",
        ],
        "syllabus": [
            {
                "module": "Module 1: Operating System & Typing",
                "topics": ["Computer Hardware & OS", "Folder Management & Shortcuts", "English & Regional Typing Practice"],
            },
            {
                "module": "Module 2: MS Office Productivity",
                "topics": ["MS Word Mail Merge & Reports", "MS Excel Charts, VLOOKUP & Functions", "MS PowerPoint Presentations"],
            },
            {
                "module": "Module 3: C Programming & Internet",
                "topics": ["Flowcharts & Logic", "C Loops, Arrays & Functions", "Email, Cloud Storage & Cyber Safety"],
            },
        ],
        "career_roles": ["Data Entry Operator", "Computer Operator", "Back Office Executive", "Front Desk Coordinator"],
        "is_featured": True,
        "display_order": 2,
    },
    {
        "title": "Python Full Stack Development (Django & React)",
        "slug": "python-full-stack-development",
        "code": "CSC-PYFS",
        "category": "Web & Full Stack",
        "duration": "6 Months",
        "level": "Job Oriented",
        "fee": "24000.00",
        "short_description": "Build real-world web apps using Python, Django REST Framework, PostgreSQL, and React JS.",
        "description": "Master end-to-end software engineering by building scalable REST APIs in Django with PostgreSQL and modern interactive user interfaces in React. Includes Git, deployment, and 3 portfolio-ready capstone projects.",
        "eligibility": "12th / Any Degree / Coding Enthusiasts",
        "certification": "CSC Certified Full Stack Python Developer",
        "highlights": [
            "Hands-On Django + PostgreSQL + React Stack",
            "3 Live Full-Stack Capstone Projects",
            "Mock Technical Interviews & GitHub Portfolio",
            "Code Reviews by Industry Trainers",
        ],
        "syllabus": [
            {
                "module": "Module 1: Python & OOP Mastery",
                "topics": ["Data Structures & Comprehensions", "OOP, Decorators & Virtual Environments", "Exception Handling & File I/O"],
            },
            {
                "module": "Module 2: Frontend with React",
                "topics": ["HTML5, CSS3 & Responsive Design", "Modern JavaScript (ES6+)", "React Components, Hooks & Router"],
            },
            {
                "module": "Module 3: Backend with Django & PostgreSQL",
                "topics": ["Django Models, ORM & Migrations", "PostgreSQL Database Design", "Django REST Framework & JWT Auth"],
            },
            {
                "module": "Module 4: Deployment & Project",
                "topics": ["Git & GitHub Workflows", "Email Integration & Environment Config", "Capstone Full-Stack Deployment"],
            },
        ],
        "career_roles": ["Full Stack Developer", "Python Django Developer", "React Frontend Engineer", "Backend API Developer"],
        "is_featured": True,
        "display_order": 3,
    },
    {
        "title": "Tally Prime with GST & E-Filing",
        "slug": "tally-prime-with-gst",
        "code": "CSC-TALLY",
        "category": "Accounting & Tally",
        "duration": "3 Months",
        "level": "Job Oriented",
        "fee": "7500.00",
        "short_description": "Industry-oriented computerized accounting with Tally Prime, GST invoicing, TDS, and payroll.",
        "description": "Become job-ready for accounting and finance roles with practical training on real business scenarios in Tally Prime. Learn inventory valuation, GST compliance, e-way bills, TDS deductions, and financial statement finalization.",
        "eligibility": "12th / B.Com / Commerce & Non-Commerce Students",
        "certification": "CSC Certified Tally Prime & GST Specialist",
        "highlights": [
            "Real Invoice & Voucher Case Studies",
            "Complete GST Return & E-Way Bill Simulation",
            "Balance Sheet & P&L Finalization",
            "Placement Support in Audit & Corporate Firms",
        ],
        "syllabus": [
            {
                "module": "Module 1: Accounting Foundations",
                "topics": ["Golden Rules of Accounting", "Company Creation & Chart of Accounts", "Day-to-Day Voucher Entries"],
            },
            {
                "module": "Module 2: Inventory & Banking",
                "topics": ["Stock Groups, Batches & Godowns", "Bank Reconciliation (BRS)", "Cost Centres & Budgets"],
            },
            {
                "module": "Module 3: GST, TDS & Payroll",
                "topics": ["CGST, SGST, IGST Configuration", "GSTR-1, GSTR-2A & GSTR-3B Reports", "TDS Compliance & Salary Payroll"],
            },
        ],
        "career_roles": ["Accounts Executive", "Tally Operator", "GST Billing Executive", "Audit Assistant"],
        "is_featured": True,
        "display_order": 4,
    },
    {
        "title": "Java & Spring Boot Enterprise Programming",
        "slug": "java-spring-boot-programming",
        "code": "CSC-JAVA",
        "category": "Programming",
        "duration": "5 Months",
        "level": "Intermediate",
        "fee": "21000.00",
        "short_description": "Core Java, OOP, JDBC, PostgreSQL, and REST microservices with Spring Boot.",
        "description": "Build enterprise-grade backend applications using Java and Spring Boot. Covers data structures, multithreading, relational database mapping with JPA/Hibernate, and RESTful API testing.",
        "eligibility": "College Students / Graduates / IT Aspirants",
        "certification": "CSC Certified Java Enterprise Developer",
        "highlights": [
            "Strong Object-Oriented & DSA Foundations",
            "Spring Boot REST API + PostgreSQL Integration",
            "Weekly Coding Challenges & Debugging Labs",
            "Interview Preparation for Software Roles",
        ],
        "syllabus": [
            {
                "module": "Module 1: Core Java & OOP",
                "topics": ["JVM Architecture & Data Types", "Inheritance, Polymorphism & Interfaces", "Collections Framework & Streams"],
            },
            {
                "module": "Module 2: Database & JDBC",
                "topics": ["PostgreSQL Normalization & Joins", "JDBC Connection & Prepared Statements", "JPA & Hibernate ORM"],
            },
            {
                "module": "Module 3: Spring Boot APIs",
                "topics": ["Spring Boot Starters & Dependency Injection", "REST Controllers & Validation", "Unit Testing & Project Showcase"],
            },
        ],
        "career_roles": ["Java Developer", "Backend Engineer", "Software Trainee", "API Developer"],
        "is_featured": False,
        "display_order": 5,
    },
    {
        "title": "Advanced Excel, SQL & Data Analytics",
        "slug": "advanced-excel-sql-data-analytics",
        "code": "CSC-DATA",
        "category": "Data & AI",
        "duration": "4 Months",
        "level": "Intermediate",
        "fee": "15000.00",
        "short_description": "Turn raw data into executive dashboards using Advanced Excel, Power BI, SQL, and Python.",
        "description": "Designed for aspiring analysts and MIS professionals, this course teaches data cleaning, complex SQL queries in PostgreSQL, dynamic Excel dashboards, Power BI visualization, and Python Pandas analysis.",
        "eligibility": "Any Graduate / Working Professionals",
        "certification": "CSC Certified Data Analytics Professional",
        "highlights": [
            "Live Business Sales & HR Datasets",
            "Interactive Power BI & Excel Dashboards",
            "PostgreSQL Query Optimization Practice",
            "Capstone Analytics Presentation",
        ],
        "syllabus": [
            {
                "module": "Module 1: Advanced Excel & Macros",
                "topics": ["XLOOKUP, INDEX-MATCH & Array Formulas", "Pivot Tables & Power Query", "Interactive KPI Dashboards"],
            },
            {
                "module": "Module 2: SQL & PostgreSQL",
                "topics": ["Joins, Subqueries & CTEs", "Window Functions & Aggregations", "Database Views & Reporting"],
            },
            {
                "module": "Module 3: Power BI & Python Pandas",
                "topics": ["DAX Measures & Data Modeling", "Interactive Storyboards", "Exploratory Analysis with Pandas"],
            },
        ],
        "career_roles": ["Data Analyst", "MIS Analyst", "Business Intelligence Executive", "Reporting Specialist"],
        "is_featured": False,
        "display_order": 6,
    },
    {
        "title": "C & C++ Programming Mastery",
        "slug": "c-cpp-programming-mastery",
        "code": "CSC-CCPP",
        "category": "Programming",
        "duration": "3 Months",
        "level": "Beginner",
        "fee": "6500.00",
        "short_description": "Build rock-solid programming logic, pointers, memory management, and OOP with C and C++.",
        "description": "The ideal starting point for school, polytechnic, and engineering students. Learn algorithmic thinking from scratch, master pointers and structures in C, and transition smoothly into Object-Oriented Programming in C++.",
        "eligibility": "9th / 10th / 12th / Engineering & CS Students",
        "certification": "CSC Certificate in C & C++ Programming",
        "highlights": [
            "150+ Solved Coding Exercises",
            "Memory & Pointer Visualization",
            "University Syllabus & Placement Alignment",
            "Personal Mentor Doubt Clearing",
        ],
        "syllabus": [
            {
                "module": "Module 1: Structured C Programming",
                "topics": ["Variables, Loops & Control Flow", "Arrays, Strings & Functions", "Pointers, Structures & File Handling"],
            },
            {
                "module": "Module 2: Object-Oriented C++",
                "topics": ["Classes, Objects & Constructors", "Inheritance & Operator Overloading", "Templates & STL Basics"],
            },
        ],
        "career_roles": ["Junior Software Programmer", "Embedded Trainee", "CS Academic Excellence"],
        "is_featured": False,
        "display_order": 7,
    },
    {
        "title": "UI/UX & Graphic Design (Photoshop, CorelDraw, Figma)",
        "slug": "ui-ux-graphic-design",
        "code": "CSC-DESIGN",
        "category": "Design & Multimedia",
        "duration": "4 Months",
        "level": "Beginner",
        "fee": "14000.00",
        "short_description": "Create brand identities, social media creatives, print layouts, and modern app interfaces.",
        "description": "Unleash your creativity with industry-standard design tools. Master vector illustration in CorelDraw, photo retouching and poster design in Adobe Photoshop, and interactive web/mobile UI prototyping in Figma.",
        "eligibility": "10th / 12th / Creative Learners",
        "certification": "CSC Certified Graphic & UI Designer",
        "highlights": [
            "Portfolio of 15+ Real Design Projects",
            "Print Media + Digital UI/UX Workflows",
            "Color Theory & Typography Workshops",
            "Freelancing & Agency Readiness",
        ],
        "syllabus": [
            {
                "module": "Module 1: Graphic Design & Branding",
                "topics": ["Logo & Brand Identity in CorelDraw", "Brochures, Flyers & Packaging", "Print Pre-Press Standards"],
            },
            {
                "module": "Module 2: Photoshop Mastery",
                "topics": ["Layers, Masks & Color Grading", "Social Media Ad Creatives", "Product Retouching"],
            },
            {
                "module": "Module 3: Figma UI/UX",
                "topics": ["Wireframing & Design Systems", "Auto-Layout & Components", "Interactive Prototypes"],
            },
        ],
        "career_roles": ["Graphic Designer", "UI/UX Designer", "DTP Specialist", "Social Media Creative Designer"],
        "is_featured": False,
        "display_order": 8,
    },
]


class Command(BaseCommand):
    help = "Seed CSC Computer Training Institute courses into the database."

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0
        for item in COURSES_DATA:
            course, created = Course.objects.update_or_create(
                slug=item["slug"],
                defaults=item,
            )
            if created:
                created_count += 1
            else:
                updated_count += 1
        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded CSC courses successfully: {created_count} created, {updated_count} updated."
            )
        )
