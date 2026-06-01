import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BenefitsPage from './pages/BenefitsPage';
import CasesPage from './pages/CasesPage';
import ContactsPage from './pages/ContactsPage';

import './App.css';

/* ── Scroll to top on navigation ── */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
};

/* ── Page fade wrapper ── */
const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.25, ease: 'easeIn' } },
};

const PageMotion = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

/* ── Animated Routes ── */
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageMotion><HomePage /></PageMotion>} />
        <Route path="/services" element={<PageMotion><ServicesPage /></PageMotion>} />
        <Route path="/services/:serviceId" element={<PageMotion><ServiceDetailPage /></PageMotion>} />
        <Route path="/benefits" element={<PageMotion><BenefitsPage /></PageMotion>} />
        <Route path="/cases" element={<PageMotion><CasesPage /></PageMotion>} />
        <Route path="/contacts" element={<PageMotion><ContactsPage /></PageMotion>} />

        {/* Fallback */}
        <Route path="*" element={
          <PageMotion>
            <NotFoundPage />
          </PageMotion>
        } />
      </Routes>
    </AnimatePresence>
  );
};

/* ── 404 Page ── */
const NotFoundPage = () => (
  <div style={{
    minHeight: '80vh', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', gap: '24px', textAlign: 'center',
    padding: '40px 20px',
  }}>
    <div style={{ fontSize: '6rem', fontFamily: 'var(--font-main)', fontWeight: 900, color: 'var(--red)', lineHeight: 1 }}>
      404
    </div>
    <h1 style={{ fontFamily: 'var(--font-main)', fontSize: '2rem', fontWeight: 800, color: 'var(--white)' }}>
      Страница не найдена
    </h1>
    <p style={{ color: 'var(--gray-400)', maxWidth: '400px', lineHeight: 1.7 }}>
      Страница, которую вы ищете, не существует или была перемещена.
    </p>
    <a href="/" className="btn btn-primary btn-lg">
      Вернуться на главную
    </a>
  </div>
);

/* ── Root ── */
function App() {
  return (
    <Router>
      <ScrollToTop />
      {/* Top bar + Header occupy ~85px; pages add their own hero padding */}
      <div className="app-layout">
        <Header />
        <main className="app-main">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
