import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Send,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const FACILITIES = [
  "Air-conditioned high-speed computer labs with 1:1 student-to-system ratio",
  "Updated software stack: Python, Django, PostgreSQL, React, Tally Prime & Adobe Suite",
  "Dedicated project mentoring and weekly coding / accounting assessments",
  "Printed courseware, digital notes, and lifetime doubt-clearing support",
  "Flexible batch schedules for school, college students, and working professionals",
  "Dedicated placement cell connecting graduates with local & metro IT employers",
];

export default function AboutPage({ onOpenEnquiry }) {
  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span
            className="eyebrow"
            style={{ background: "rgba(255,255,255,0.16)", color: "#ffffff", borderColor: "rgba(255,255,255,0.25)" }}
          >
            About CSC Institute
          </span>
          <h1>Empowering Digital Futures Since 1998</h1>
          <p>
            CSC Computer Eduaction bridges the gap between classroom
            theory and real workplace skills through disciplined practical
            education.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "42px" }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-title">
                Practical Computer Education Accessible to Everyone
              </h2>
              <p style={{ color: "#475569", marginBottom: "16px" }}>
                Founded with a mission to deliver affordable, high-impact IT and
                office automation training, CSC Computer Eduaction has
                trained over 15,000 students, job seekers, and corporate teams.
              </p>
              <p style={{ color: "#475569", marginBottom: "24px" }}>
                Whether you are taking your first step with DCA, mastering GST
                accounting in Tally Prime, or building full-stack software with
                React, Django, and PostgreSQL, our curriculum adapts to real
                industry expectations.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenEnquiry("")}
                >
                  <Send size={16} /> Admission Enquiry
                </button>
                <Link to="/courses" className="btn btn-outline">
                  Browse Courses
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="grid-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="feature-card">
                <div className="feature-icon">
                  <Target size={24} />
                </div>
                <h3>Our Mission</h3>
                <p>
                  Deliver job-oriented technical skills with 100% practical lab
                  exposure and honest career guidance.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <GraduationCap size={24} />
                </div>
                <h3>Our Vision</h3>
                <p>
                  Make every learner digitally confident, employable, and ready
                  for modern technology careers.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <Users size={24} />
                </div>
                <h3>Expert Faculty</h3>
                <p>
                  Certified instructors with real software engineering and
                  finance industry backgrounds.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <Award size={24} />
                </div>
                <h3>Recognized Value</h3>
                <p>
                  ISO-certified course completion diplomas trusted by employers
                  and institutions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Campus &amp; Labs</span>
            <h2 className="section-title">Modern Infrastructure &amp; Facilities</h2>
          </div>

          <div className="detail-card" style={{ maxWidth: "880px", margin: "0 auto" }}>
            <div style={{ display: "grid", gap: "14px" }}>
              {FACILITIES.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background: "var(--blue-50)",
                    border: "1px solid var(--blue-100)",
                  }}
                >
                  <CheckCircle2 size={20} style={{ color: "var(--blue-600)", flexShrink: 0 }} />
                  <span style={{ color: "var(--blue-900)", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "24px",
                padding: "18px 20px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, var(--blue-900), var(--blue-600))",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Cpu size={28} />
                <div>
                  <strong style={{ display: "block" }}>
                    Visit Our Lab for a Free Demo Session
                  </strong>
                  <small style={{ opacity: 0.9 }}>
                    Experience our teaching style before you enroll.
                  </small>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-white btn-sm"
                onClick={() => onOpenEnquiry("")}
              >
                Book Free Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
