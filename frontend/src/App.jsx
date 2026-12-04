import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdmissionEnquiryModal from "./components/AdmissionEnquiryModal";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CourseListPage from "./pages/CourseListPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import ContactPage from "./pages/ContactPage";
import { FALLBACK_COURSES, fetchCourses } from "./services/api";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [courses, setCourses] = useState(FALLBACK_COURSES);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    fetchCourses()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCourses(data);
        }
      })
      .catch(() => {
        // Keep fallback courses if backend isn't running yet
      })
      .finally(() => setLoadingCourses(false));
  }, []);

  const handleOpenEnquiry = (course = null) => {
    setSelectedCourse(course || null);
    setEnquiryOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar onOpenEnquiry={handleOpenEnquiry} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  courses={courses}
                  loadingCourses={loadingCourses}
                  onOpenEnquiry={handleOpenEnquiry}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenEnquiry={handleOpenEnquiry} />}
            />
            <Route
              path="/courses"
              element={
                <CourseListPage
                  courses={courses}
                  loadingCourses={loadingCourses}
                  onOpenEnquiry={handleOpenEnquiry}
                />
              }
            />
            <Route
              path="/courses/:slug"
              element={
                <CourseDetailPage
                  courses={courses}
                  onOpenEnquiry={handleOpenEnquiry}
                />
              }
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenEnquiry={handleOpenEnquiry} />}
            />
          </Routes>
        </main>

        <Footer onOpenEnquiry={handleOpenEnquiry} />

        <AdmissionEnquiryModal
          isOpen={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          courses={courses}
          preselectedCourse={selectedCourse}
        />
      </div>
    </BrowserRouter>
  );
}
