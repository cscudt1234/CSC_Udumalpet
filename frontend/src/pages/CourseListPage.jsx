import { useMemo, useState } from "react";
import { Search, BookOpen } from "lucide-react";
import CourseCard from "../components/CourseCard";

const CATEGORIES = [
  "All",
  "Diploma & Office",
  "Web & Full Stack",
  "Programming",
  "Accounting & Tally",
  "Data & AI",
  "Design & Multimedia",
];

export default function CourseListPage({ courses = [], loadingCourses, onOpenEnquiry }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCat =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.short_description.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        (course.code && course.code.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [courses, selectedCategory, searchQuery]);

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
            Course Catalog
          </span>
          <h1>Explore All Training Programs</h1>
          <p>
            Choose from career diplomas, full-stack software engineering, GST
            accounting, data analytics, and UI/UX design courses.
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search courses (e.g., HDCA, Python, Tally, Java, Excel)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="category-pills" role="tablist" aria-label="Course categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loadingCourses && courses.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", color: "#64748b" }}>
              Loading course catalog...
            </div>
          ) : filteredCourses.length === 0 ? (
            <div
              className="detail-card"
              style={{ textAlign: "center", padding: "52px 24px" }}
            >
              <BookOpen
                size={42}
                style={{ color: "var(--blue-600)", marginBottom: "12px" }}
              />
              <h3 style={{ color: "var(--blue-900)", marginBottom: "8px" }}>
                No matching courses found
              </h3>
              <p style={{ color: "#64748b", marginBottom: "18px" }}>
                Try clearing your search filter or send us an enquiry for custom
                training batches.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredCourses.map((course, idx) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  index={idx}
                  onEnquire={onOpenEnquiry}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
