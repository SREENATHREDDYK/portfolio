import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/scroll";
import { MotionConfig } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Loader } from "@/components/Loader";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";
import Home from "@/pages/Home";
import ProjectDetails from "@/pages/ProjectDetails";

export default function App() {
  useEffect(() => initSmoothScroll(), []);
  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <ScrollProgress />
      <Background />
      <div className="app">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<ProjectDetails />} />
          </Routes>
        </main>
        <Footer />
        <ScrollTop />
      </div>
    </MotionConfig>
  );
}
