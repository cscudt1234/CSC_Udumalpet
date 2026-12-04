import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { submitContactMessage } from "../services/api";

export default function ContactPage({ onOpenEnquiry }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const res = await submitContactMessage(form);
      setSuccess(
        res.message_status || "Thank you! Your message has been sent to our team."
      );
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err.message || "Could not send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span
            className="eyebrow"
            style={{
              background: "rgba(255,255,255,0.16)",
              color: "#ffffff",
              borderColor: "rgba(255,255,255,0.25)",
            }}
          >
            Contact Us
          </span>
          <h1>Get in Touch with CSC Institute</h1>
          <p>
            Visit our training campus, call our academic counselors, or send us a
            direct message for batch timings and corporate training enquiries.
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start", gap: "36px" }}>
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              style={{ display: "grid", gap: "18px" }}
            >
              <div className="feature-card">
                <div className="feature-icon">
                  <MapPin size={22} />
                </div>
                <h3>Campus Address</h3>
                <p>
                  CSC Computer Education, Palani Road, Opps Gokul Hospital, Udumalpet - 642126, Tamil Nadu.
                </p>
              </div>

              <div className="grid-2" style={{ gap: "18px" }}>
                <div className="feature-card">
                  <div className="feature-icon">
                    <Phone size={22} />
                  </div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+919787660222" style={{ fontWeight: 600, color: "var(--blue-700)" }}>
                      +91 9787660222
                    </a>
                  </p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">
                    <Clock size={22} />
                  </div>
                  <h3>Working Hours</h3>
                  <p>Mon - Sat: 8:00 AM to 8:00 PM</p>
                  <p>Sun: 9:30 AM - 4:30 PM</p>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Mail size={22} />
                </div>
                <h3>Email</h3>
                <p style={{ overflowWrap: "anywhere" }}>
                  <a
                    href="mailto:csccomputereducationudt@gmail.com"
                    style={{ fontWeight: 600, color: "var(--blue-700)" }}
                  >
                    csccomputereducationudt@gmail.com
                  </a>
                </p>
              </div>

              <div
                style={{
                  background: "linear-gradient(135deg, var(--blue-900), var(--blue-600))",
                  color: "#ffffff",
                  borderRadius: "16px",
                  padding: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "14px",
                }}
              >
                <div>
                  <strong style={{ display: "block", fontSize: "1.08rem" }}>
                    Looking for Course Admission?
                  </strong>
                  <small style={{ opacity: 0.88 }}>
                    Use our instant Admission Enquiry form for faster callback.
                  </small>
                </div>
                <button
                  type="button"
                  className="btn btn-white btn-sm"
                  onClick={() => onOpenEnquiry("")}
                >
                  Admission Enquiry
                </button>
              </div>
            </motion.div>

            {/* Right Contact Form */}
            <motion.div
              className="detail-card"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 style={{ color: "var(--blue-900)", marginBottom: "8px" }}>
                Send Us a Message
              </h2>
              <p style={{ color: "#64748b", marginBottom: "22px" }}>
                Your message is saved in our database and forwarded immediately to
                our institute email.
              </p>

              {error && (
                <div className="alert alert-error">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="alert alert-success">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="c-name">Your Name *</label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      required
                      className="form-control"
                      placeholder="Full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-phone">Phone Number</label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group full">
                    <label htmlFor="c-email">Email Address *</label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      required
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group full">
                    <label htmlFor="c-subject">Subject *</label>
                    <input
                      id="c-subject"
                      name="subject"
                      type="text"
                      required
                      className="form-control"
                      placeholder="e.g. Course details, Corporate training, Weekend batch"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group full">
                    <label htmlFor="c-msg">Message *</label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows={4}
                      required
                      className="form-control"
                      placeholder="Write your query here..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "20px" }}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={17} className="spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
