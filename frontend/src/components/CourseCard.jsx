import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Sparkles, Award } from "lucide-react";

export default function CourseCard({ course, index = 0, onEnquire }) {
  return (
    <motion.article
      className="course-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.07, 0.35) }}
    >
      <div className="course-card-accent" />
      <div className="course-card-body">
        <div className="course-meta-top">
          <span className="course-cat">{course.category}</span>
          <span className="course-level">
            {course.is_featured && (
              <Sparkles
                size={13}
                style={{ color: "var(--blue-600)", verticalAlign: "middle", marginRight: "4px" }}
              />
            )}
            {course.level}
          </span>
        </div>

        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-desc">{course.short_description}</p>

        <div className="course-specs">
          <span className="course-spec-item">
            <Clock size={15} style={{ color: "var(--blue-600)" }} />
            {course.duration}
          </span>
          <span className="course-spec-item" style={{ color: "var(--blue-700)" }}>
            <Award size={15} style={{ color: "var(--blue-600)" }} />
            {course.code || "Certified"}
          </span>
        </div>

        <div className="course-actions">
          <Link to={`/courses/${course.slug}`} className="btn btn-outline btn-sm">
            Details <ArrowRight size={14} />
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onEnquire(course)}
          >
            Enquire
          </button>
        </div>
      </div>
    </motion.article>
  );
}
