import React, { Suspense, lazy } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./i18n";

// Lazy load components for code splitting
const Header = lazy(() => import("./components/Header"));
const Hero = lazy(() => import("./components/Hero"));
const Services = lazy(() => import("./components/Services"));
const About = lazy(() => import("./components/About"));
const Gallery = lazy(() => import("./components/Gallery"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

// Loading component
const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F5EFE7]">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#D4AF37] border-t-transparent"></div>
    </div>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<Loading />}>
        <Header />
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
