
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Partners from './pages/Partners';
import Solutions from './pages/Solutions';
import Programmes from './pages/Programmes';
import Insights from './pages/Insights';
import Contribute from './pages/Contribute';
import Contact from './pages/Contact';
import AdminBlog from './pages/AdminBlog';
import BlogPost from './pages/BlogPost';
import LoadingScreen from './components/LoadingScreen';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<BlogPost />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/blog" element={<AdminBlog />} />
      </Routes>
    </AnimatePresence>
  );
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="relative z-10 flex flex-col min-h-screen animate-fadeIn">
      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        <AnimatedRoutes />
      </main>
      {!isAdmin && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time matching the counter animation duration (~2000ms + buffer)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <HashRouter>
      <div className="relative min-h-screen font-sans text-white selection:bg-blue-500 selection:text-white bg-[#020617]">
        <AnimatePresence>
          {isLoading && <LoadingScreen />}
        </AnimatePresence>

        {/* Mount the heavy 3D canvas immediately so it's ready when loading finishes */}
        <div className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}>
          {/* 3D Canvas Removed as per request */}
          <div className="fixed inset-0 bg-[#020617] -z-10" />
        </div>

        {!isLoading && <AppContent />}
      </div>
    </HashRouter>
  );
};

export default App;
