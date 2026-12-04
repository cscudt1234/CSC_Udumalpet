import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  GraduationCap,
  Send,
} from "lucide-react";
import { fetchCourseBySlug } from "../services/api";

export default function CourseDetailPage({ courses = [], onOpenEnquiry }) {
  const { slug } = useParams();
  const [course, setCourse] = useState(
    () => courses.find((c) => c.slug === slug) || null
  );
  const [loading, setLoading] = useState(!course);
  const [openModule, setOpenModule] = useState(0);

  useEffect(() => {
    let active = true;
    const matched = courses.find((c) => c.slug === slug);
    if (matched) {
      setCourse(matched);
      setLoading(false);
    } else {
      setLoading(true);
    }

    fetchCourseBySlug(slug)
      .then((data) => {
        if (active) setCourse(data);
      })
      .catch(() => {
        // Fallback already checked from courses list
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, courses]);

  if (loading) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: "center", color: "#64748b" }}>
          Loading course syllabus...
        </div>
      </section>
    );
  }

  if (!course) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ color: "var(--blue-900)", marginBottom: "12px" }}>
            Course Not Found
          </h2>
          <p style={{ color: "#64748b", marginBottom: "22px" }}>
            The requested course could not be found. Browse all available CSC
            courses below.
          </p>
          <Link to="/courses" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Courses
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Link
            to="/courses"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--blue-200)",
              fontWeight: 600,
              fontSize: "0.92rem",
              marginBottom: "16px",
            }}
          >
            <ArrowLeft size={16} /> Back to Course List
          </Link>
          <div style={{ marginBottom: "10px" }}>
            <span
              className="eyebrow"
              style={{
                background: "rgba(255,255,255,0.16)",
                color: "#ffffff",
                borderColor: "rgba(255,255,255,0.28)",
                marginBottom: 0,
              }}
            >
              {course.category} &bull; {course.code || "CSC"}
            </span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.short_description}</p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container detail-layout">
          <div>
            <motion.div
              className="detail-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 style={{ color: "var(--blue-900)", marginBottom: "12px" }}>
                Course Overview
              </h2>
              <p style={{ color: "#334155", margin: 0, lineHeight: 1.75 }}>
                {course.description}
              </p>
            </motion.div>

            {course.highlights && course.highlights.length > 0 && (
              <div className="detail-card">
                <h2 style={{ color: "var(--blue-900)", marginBottom: "16px" }}>
                  Key Training Highlights
                </h2>
                <div className="grid-2" style={{ gap: "12px" }}>
                  {course.highlights.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        padding: "12px 14px",
                        borderRadius: "10px",
                        background: "var(--blue-50)",
                        border: "1px solid var(--blue-100)",
                        fontSize: "0.92rem",
                        color: "var(--blue-900)",
                        fontWeight: 500,
                      }}
                    >
                      <CheckCircle2
                        size={18}
                        style={{ color: "var(--blue-600)", flexShrink: 0, marginTop: "2px" }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {course.syllabus && course.syllabus.length > 0 && (
              <div className="detail-card">
                <h2 style={{ color: "var(--blue-900)", marginBottom: "16px" }}>
                  Course Syllabus
                </h2>
                {course.syllabus.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div key={mod.module} className="syllabus-item">
                      <button
                        type="button"
                        className="syllabus-trigger"
                        onClick={() => setOpenModule(isOpen ? -1 : idx)}
                      >
                        <span>{mod.module}</span>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      {isOpen && (
                        <ul className="syllabus-topics">
                          {(mod.topics || []).map((topic) => (
                            <li key={topic}>
                              <CheckCircle2 size={15} style={{ color: "var(--blue-600)" }} />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside style={{ position: "sticky", top: "96px" }}>
            <div className="detail-card" style={{ borderColor: "var(--blue-300)" }}>
              <span className="course-cat" style={{ marginBottom: "14px", display: "inline-block" }}>
                Admission Open
              </span>
              <h3 style={{ color: "var(--blue-900)", marginBottom: "18px", fontSize: "1.2rem" }}>
                Course Highlights
              </h3>

              <div style={{ display: "grid", gap: "14px", marginBottom: "24px" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Clock size={18} style={{ color: "var(--blue-600)" }} />
                  <div>
                    <small style={{ color: "#64748b", display: "block" }}>Duration</small>
                    <strong style={{ color: "var(--blue-900)" }}>{course.duration}</strong>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <GraduationCap size={18} style={{ color: "var(--blue-600)" }} />
                  <div>
                    <small style={{ color: "#64748b", display: "block" }}>Eligibility</small>
                    <strong style={{ color: "var(--blue-900)" }}>
                      {course.eligibility || "10th / 12th / Graduate"}
                    </strong>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Award size={18} style={{ color: "var(--blue-600)" }} />
                  <div>
                    <small style={{ color: "#64748b", display: "block" }}>Certification</small>
                    <strong style={{ color: "var(--blue-900)" }}>
                      {course.certification}
                    </strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => onOpenEnquiry(course)}
              >
                <Send size={16} /> Enquire for This Course
              </button>
            </div>

            {course.career_roles && course.career_roles.length > 0 && (
              <div className="detail-card">
                <h3
                  style={{
                    color: "var(--blue-900)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "14px",
                    fontSize: "1.05rem",
                  }}
                >
                  <Briefcase size={18} style={{ color: "var(--blue-600)" }} /> Career Roles
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {course.career_roles.map((role) => (
                    <span key={role} className="course-cat">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
