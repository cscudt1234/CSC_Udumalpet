import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Laptop,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import CourseCard from "../components/CourseCard";

const WHY_CSC = [
  {
    icon: Laptop,
    title: "100% Practical Lab Access",
    desc: "Dedicated 1:1 desktop system for every learner with guided daily lab exercises and real-world projects.",
  },
  {
    icon: Users,
    title: "Experienced Industry Trainers",
    desc: "Learn directly from certified software engineers, GST accounting experts, and patient academic mentors.",
  },
  {
    icon: Award,
    title: "ISO-Certified Diplomas",
    desc: "Earn recognized CSC certificates valued across IT companies, banks, corporate offices, and government exams.",
  },
  {
    icon: Briefcase,
    title: "Placement & Career Assistance",
    desc: "Resume workshops, mock technical interviews, GitHub portfolio building, and local hiring partner referrals.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Free Career Counseling",
    desc: "Click Admission Enquiry to discuss your goals and pick the right course and batch timing.",
  },
  {
    step: "02",
    title: "Concept + Live Lab",
    desc: "Every theory session is paired immediately with hands-on practice in our modern computer labs.",
  },
  {
    step: "03",
    title: "Real Capstone Projects",
    desc: "Build full-stack apps, GST company accounts, or analytics dashboards reviewed by trainers.",
  },
  {
    step: "04",
    title: "Certification & Placement",
    desc: "Complete your assessment, receive your CSC certificate, and attend placement drives.",
  },
];

const TESTIMONIALS = [
  {
    name: "Divya Bharathi",
    role: "Junior Software Engineer",
    course: "Python Full Stack",
    quote:
      "The Django and React practical labs at CSC gave me the confidence to build my own projects and clear technical interviews.",
  },
  {
    name: "Praveen Kumar",
    role: "Accounts Executive",
    course: "Tally Prime with GST",
    quote:
      "Within 3 months I learned live GST billing, GSTR filing, and payroll from scratch. The trainers explain every entry clearly.",
  },
  {
    name: "Sneha Ramesh",
    role: "MIS Analyst",
    course: "HDCA Honours Diploma",
    quote:
      "Flexible morning batches and friendly lab mentors made it easy for me to master Excel, SQL, and programming after college.",
  },
];

export default function HomePage({ courses = [], loadingCourses, onOpenEnquiry }) {
  const featuredCourses = courses.filter((c) => c.is_featured).slice(0, 4);
  const displayCourses =
    featuredCourses.length > 0 ? featuredCourses : courses.slice(0, 4);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />

        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="eyebrow">
              <Sparkles size={15} /> Admissions Open for 2026 Batches
            </div>
            <h1 className="hero-title">
              Launch Your Tech Career at{" "}
              <span>CSC Computer Eduaction</span>
            </h1>
            <p className="hero-desc">
              Master in-demand computer skills — from HDCA, DCA &amp; Tally Prime
              with GST to Python Full Stack (Django &amp; React), PostgreSQL, and
              Data Analytics with 100% hands-on lab training.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                id="home-admission-enquiry-btn"
                className="btn btn-primary btn-pulse"
                onClick={() => onOpenEnquiry("")}
              >
                <Send size={17} />
                Admission Enquiry
              </button>

              <Link to="/courses" className="btn btn-outline">
                Explore All Courses <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hero-trust-strip">
              <div className="trust-item">
                <strong>25+ Years</strong>
                <span>Training Excellence</span>
              </div>
              <div className="trust-item">
                <strong>15,000+</strong>
                <span>Students Trained</span>
              </div>
              <div className="trust-item">
                <strong>100%</strong>
                <span>Practical Lab Sessions</span>
              </div>
              <div className="trust-item">
                <strong>Flexible</strong>
                <span>Morning &amp; Evening Batches</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="floating-pill floating-pill-top">
              <ShieldCheck size={18} style={{ color: "var(--blue-600)" }} />
              <span>ISO 9001:2015 Certified</span>
            </div>

            <div className="hero-card">
              <div className="hero-card-header">
                <div>
                  <h3 style={{ color: "var(--blue-900)", fontSize: "1.15rem" }}>
                    Career-Track Programs
                  </h3>
                  <small style={{ color: "#64748b" }}>
                    Industry-aligned curriculum
                  </small>
                </div>
                <span className="hero-card-badge">Job Ready</span>
              </div>

              <div className="track-list">
                <div className="track-item">
                  <div className="track-icon">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <strong>Python Full Stack (Django + React)</strong>
                    <small>6 Months &bull; PostgreSQL &amp; Live Projects</small>
                  </div>
                </div>

                <div className="track-item">
                  <div className="track-icon">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <strong>HDCA &amp; DCA Career Diplomas</strong>
                    <small>6 - 12 Months &bull; Office, Tally &amp; Coding</small>
                  </div>
                </div>

                <div className="track-item">
                  <div className="track-icon">
                    <Database size={20} />
                  </div>
                  <div>
                    <strong>Data Analytics, SQL &amp; Power BI</strong>
                    <small>4 Months &bull; Dashboards &amp; Reporting</small>
                  </div>
                </div>

                <div className="track-item">
                  <div className="track-icon">
                    <Cpu size={20} />
                  </div>
                  <div>
                    <strong>Tally Prime with GST &amp; E-Filing</strong>
                    <small>3 Months &bull; Real Business Vouchers</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-pill floating-pill-bottom">
              <CheckCircle2 size={18} style={{ color: "#059669" }} />
              <span>Boon for Middle Class</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE CSC */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why CSC Institute</span>
            <h2 className="section-title">
              Structured Learning Built for Real Careers
            </h2>
            <p className="section-subtitle">
              We combine conceptual clarity, daily lab hours, and personalized
              mentoring so every student gains real technical confidence.
            </p>
          </div>

          <div className="grid-4">
            {WHY_CSC.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Featured Courses</span>
            <h2 className="section-title">Popular Career Programs</h2>
            <p className="section-subtitle">
              Explore our most sought-after diploma, software development, and
              accounting programs. Click any course to inspect the full syllabus.
            </p>
          </div>

          {loadingCourses && displayCourses.length === 0 ? (
            <p style={{ textAlign: "center", color: "#64748b" }}>
              Loading courses...
            </p>
          ) : (
            <div className="grid-2">
              {displayCourses.map((course, idx) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  index={idx}
                  onEnquire={onOpenEnquiry}
                />
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/courses" className="btn btn-outline">
              View Complete Course List <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="section section-blue-tint">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">How It Works</span>
            <h2 className="section-title">Your 4-Step Path to Getting Hired</h2>
            <p className="section-subtitle">
              From your first admission enquiry to your final project viva and
              career placement.
            </p>
          </div>

          <div className="grid-4">
            {JOURNEY_STEPS.map((s, idx) => (
              <motion.div
                key={s.step}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div
                  style={{
                    fontSize: "1.65rem",
                    fontWeight: 800,
                    color: "var(--blue-600)",
                    marginBottom: "12px",
                  }}
                >
                  {s.step}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Student Voices</span>
            <h2 className="section-title">Trusted by Thousands of Alumni</h2>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <span className="course-cat" style={{ marginBottom: "14px", display: "inline-block" }}>
                  {t.course}
                </span>
                <p style={{ color: "#334155", marginBottom: "18px", fontStyle: "italic" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <strong style={{ color: "var(--blue-900)", display: "block" }}>{t.name}</strong>
                <small style={{ color: "#64748b" }}>{t.role}</small>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION CTA BANNER */}
      <section className="section" style={{ paddingTop: "20px" }}>
        <div className="container">
          <motion.div
            className="cta-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ position: "relative", zIndex: 2 }}>
              <h2>Ready to Start Your Computer Training?</h2>
              <p>
                Book a free counseling session or request our latest course
                syllabus and batch schedule directly to your email.
              </p>
            </div>
            <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
              <button
                type="button"
                className="btn btn-white"
                onClick={() => onOpenEnquiry("")}
              >
                <Send size={17} />
                Admission Enquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
