import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Clock, ArrowRight } from "lucide-react";

export default function Footer({ onOpenEnquiry }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: "16px" }}>
              <div className="brand-mark">CSC</div>
              <div className="brand-text">
                <strong style={{ color: "#ffffff" }}>CSC Computer Education</strong>
                <span style={{ color: "var(--blue-400)" }}>ISO 9001:2015 Certified Institute</span>
              </div>
            </div>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.7, margin: "0 0 18px" }}>
              Empowering students and working professionals with practical, job-ready
              computer skills, software engineering, and computerized accounting since 1998.
            </p>
            <button
              type="button"
              className="btn btn-white btn-sm"
              onClick={() => onOpenEnquiry("")}
            >
              Admission Enquiry <ArrowRight size={15} />
            </button>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Institute</Link></li>
              <li><Link to="/courses">All Courses</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Popular Courses</h4>
            <ul className="footer-links">
              <li>
                <Link to="/courses/hdca-honours-diploma-in-computer-applications">
                  HDCA Honours Diploma
                </Link>
              </li>
              <li>
                <Link to="/courses/dca-diploma-in-computer-applications">
                  DCA Computer Diploma
                </Link>
              </li>
              <li>
                <Link to="/courses/python-full-stack-development">
                  Python Full Stack
                </Link>
              </li>
              <li>
                <Link to="/courses/tally-prime-with-gst">
                  Tally Prime with GST
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Reach Our Campus</h4>
            <ul className="footer-links">
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <MapPin size={17} style={{ color: "var(--blue-400)", flexShrink: 0, marginTop: "3px" }} />
                <span>Palani Road, Opps Gokul Hospital, Udumalpet - 642126</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <Phone size={17} style={{ color: "var(--blue-400)", flexShrink: 0 }} />
                <span>+91 9787660222</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <Mail size={17} style={{ color: "var(--blue-400)", flexShrink: 0 }} />
                <span>csccomputereducationudt@gmail.com</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <Clock size={17} style={{ color: "var(--blue-400)", flexShrink: 0 }} />
                <span>Mon - Sat: 8:00 AM to 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CSC Computer Eduaction. All rights reserved.</span>
          <span>Powered by React, Django & PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
