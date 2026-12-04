import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MailCheck,
  GraduationCap,
} from "lucide-react";
import { submitAdmissionEnquiry } from "../services/api";

const BATCH_OPTIONS = [
  "Morning (8:00 AM - 11:00 AM)",
  "Afternoon (11:30 AM - 3:30 PM)",
  "Evening (4:00 PM - 7:30 PM)",
  "Weekend (Saturday & Sunday)",
];

export default function AdmissionEnquiryModal({
  isOpen,
  onClose,
  courses = [],
  preselectedCourse = null,
}) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    course_id: "",
    course_name: "",
    preferred_batch: BATCH_OPTIONS[0],
    qualification: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setSuccessData(null);
    if (preselectedCourse && typeof preselectedCourse === "object") {
      setForm((prev) => ({
        ...prev,
        course_id: preselectedCourse.id || "",
        course_name: preselectedCourse.title || "",
      }));
    } else if (typeof preselectedCourse === "string" && preselectedCourse) {
      setForm((prev) => ({
        ...prev,
        course_id: "",
        course_name: preselectedCourse,
      }));
    } else if (courses.length > 0 && !form.course_name) {
      setForm((prev) => ({
        ...prev,
        course_id: courses[0].id || "",
        course_name: courses[0].title,
      }));
    }
  }, [isOpen, preselectedCourse, courses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "course_select") {
      const matched = courses.find((c) => c.title === value);
      setForm((prev) => ({
        ...prev,
        course_id: matched ? matched.id : "",
        course_name: value,
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        course_id: form.course_id ? Number(form.course_id) : null,
        course_name: form.course_name.trim(),
        preferred_batch: form.preferred_batch,
        qualification: form.qualification.trim(),
        message: form.message.trim(),
      };
      const result = await submitAdmissionEnquiry(payload);
      setSuccessData(result);
    } catch (err) {
      setError(err.message || "Unable to submit admission enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSuccessData(null);
    setError("");
    setForm({
      full_name: "",
      email: "",
      phone: "",
      course_id: "",
      course_name: courses[0]?.title || "",
      preferred_batch: BATCH_OPTIONS[0],
      qualification: "",
      message: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
        >
          <motion.div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <div className="modal-header">
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    background: "rgba(255,255,255,0.16)",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    marginBottom: "8px",
                  }}
                >
                  <GraduationCap size={14} /> CSC Admissions 2026
                </div>
                <h3 id="enquiry-modal-title">Admission Enquiry Form</h3>
                <p>
                  Submit your details to receive course syllabus, batch schedule &amp; free demo
                  class confirmation via email.
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={resetAndClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {successData ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ textAlign: "center", padding: "14px 8px" }}
                >
                  <div
                    style={{
                      width: "68px",
                      height: "68px",
                      borderRadius: "50%",
                      background: "#ecfdf5",
                      color: "#059669",
                      display: "grid",
                      placeItems: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 style={{ color: "var(--blue-900)", marginBottom: "8px" }}>
                    Enquiry Submitted Successfully!
                  </h3>
                  <p style={{ color: "#475569", margin: "0 0 18px" }}>
                    Thank you, <strong>{successData.full_name}</strong>. Your enquiry for{" "}
                    <strong>{successData.course_name}</strong> has been saved and{" "}
                    {successData.email_sent
                      ? "email notifications have been sent."
                      : "recorded."}
                  </p>

                  <div
                    style={{
                      background: "var(--blue-50)",
                      border: "1px solid var(--blue-100)",
                      borderRadius: "12px",
                      padding: "14px 18px",
                      marginBottom: "22px",
                      display: "grid",
                      gap: "6px",
                      fontSize: "0.9rem",
                    }}
                  >
                    <div>
                      Reference ID:{" "}
                      <strong style={{ color: "var(--blue-700)" }}>
                        {successData.reference_code || `CSC-ADM-${successData.id}`}
                      </strong>
                    </div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        color: successData.email_sent ? "#059669" : "#b45309",
                        fontWeight: 600,
                      }}
                    >
                      <MailCheck size={16} />
                      {successData.message_status}
                    </div>
                  </div>

                  <button type="button" className="btn btn-primary" onClick={resetAndClose}>
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {error && (
                    <div className="alert alert-error">
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="adm-name">Full Name *</label>
                      <input
                        id="adm-name"
                        name="full_name"
                        type="text"
                        required
                        className="form-control"
                        placeholder="e.g. Arun Kumar"
                        value={form.full_name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-phone">Mobile Number *</label>
                      <input
                        id="adm-phone"
                        name="phone"
                        type="tel"
                        required
                        minLength={10}
                        className="form-control"
                        placeholder="10-digit number (e.g. 9876543210)"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-email">Email Address *</label>
                      <input
                        id="adm-email"
                        name="email"
                        type="email"
                        required
                        className="form-control"
                        placeholder="student@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-qual">Qualification</label>
                      <input
                        id="adm-qual"
                        name="qualification"
                        type="text"
                        className="form-control"
                        placeholder="12th / B.Sc / B.E / Working"
                        value={form.qualification}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group full">
                      <label htmlFor="adm-course">Interested Course *</label>
                      <select
                        id="adm-course"
                        name="course_select"
                        required
                        className="form-control"
                        value={form.course_name}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          -- Select a Course --
                        </option>
                        {courses.map((course) => (
                          <option key={course.slug} value={course.title}>
                            {course.title} ({course.duration})
                          </option>
                        ))}
                        {form.course_name &&
                          !courses.some((c) => c.title === form.course_name) && (
                            <option value={form.course_name}>{form.course_name}</option>
                          )}
                      </select>
                    </div>

                    <div className="form-group full">
                      <label htmlFor="adm-batch">Preferred Batch Timing</label>
                      <select
                        id="adm-batch"
                        name="preferred_batch"
                        className="form-control"
                        value={form.preferred_batch}
                        onChange={handleChange}
                      >
                        {BATCH_OPTIONS.map((batch) => (
                          <option key={batch} value={batch}>
                            {batch}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group full">
                      <label htmlFor="adm-msg">Message / Questions (Optional)</label>
                      <textarea
                        id="adm-msg"
                        name="message"
                        rows={3}
                        className="form-control"
                        placeholder="Ask about batch timings, syllabus, or demo class..."
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "12px",
                      marginTop: "22px",
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={resetAndClose}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={17} className="spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          <Send size={16} /> Submit Enquiry &amp; Send Mail
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
