import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UilPhone, UilEnvelope, UilBars, UilTimes,
  UilChevronDown, UilServer, UilShieldCheck,
  UilTelegram, UilLinkedin, UilSun, UilMoon,
} from '../ui/Icons';
import { NAV_LINKS, SITE_INFO } from '../../data/siteData';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return localStorage.getItem('theme') || 'dark';
    } catch (error) {
      return 'dark';
    }
  });
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#030711' : '#ffffff');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      // Theme still works for the current session if storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  const serviceLinks = [
    { label: 'Колокация', path: '/services/colocation', icon: UilServer },
    { label: 'Выделенные серверы', path: '/services/dedicated', icon: UilServer },
    { label: 'Облако', path: '/services/cloud', icon: UilShieldCheck },
  ];

  return (
    <>


      {/* Main Header */}
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container">
          <div className="header-inner">
            {/* Logo */}
            <Link to="/" className="header-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="14" height="14" rx="3" fill="#2563EB"/>
                  <rect x="22" y="4" width="14" height="14" rx="3" fill="rgba(37,99,235,0.5)"/>
                  <rect x="4" y="22" width="14" height="14" rx="3" fill="rgba(37,99,235,0.5)"/>
                  <rect x="22" y="22" width="14" height="14" rx="3" fill="#A855F7"/>
                  <circle cx="20" cy="20" r="3" fill="white"/>
                </svg>
              </div>
              <div className="logo-text">
                <span className="logo-name">DataCore</span>
                <span className="logo-tagline">Data Center</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="header-nav">
              {NAV_LINKS.map((link) => {
                if (link.label === 'Услуги') {
                  return (
                    <div
                      key={link.path}
                      className="nav-dropdown-wrap"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      ref={dropdownRef}
                    >
                      <button className={`nav-link nav-link--dropdown ${location.pathname.startsWith('/services') ? 'active' : ''}`}>
                        {link.label}
                        <UilChevronDown
                          size={16}
                          className={`dropdown-arrow ${servicesOpen ? 'open' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            className="nav-dropdown"
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="dropdown-header">
                              <span>Наши услуги</span>
                            </div>
                            {serviceLinks.map((sl) => (
                              <NavLink key={sl.path} to={sl.path} className="dropdown-item">
                                <sl.icon size={18} />
                                <span>{sl.label}</span>
                              </NavLink>
                            ))}
                            <div className="dropdown-footer">
                              <Link to="/services" className="dropdown-all-link">
                                Все услуги →
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                  </NavLink>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="header-cta">
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Включить светлый режим' : 'Включить тёмный режим'}
                title={theme === 'dark' ? 'Светлый режим' : 'Тёмный режим'}
              >
                {theme === 'dark' ? <UilSun size={18} /> : <UilMoon size={18} />}
              </button>
              <Link to="/contacts" className="btn btn-outline btn-sm">
                Консультация
              </Link>
              <Link to="/contacts" className="btn btn-primary btn-sm">
                Оставить заявку
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <UilTimes size={24} /> : <UilBars size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="mobile-menu-inner">
              <div className="mobile-nav">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="mobile-cta">
                <button
                  type="button"
                  className="theme-toggle theme-toggle--mobile"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Включить светлый режим' : 'Включить тёмный режим'}
                >
                  {theme === 'dark' ? <UilSun size={18} /> : <UilMoon size={18} />}
                  <span>{theme === 'dark' ? 'Светлый режим' : 'Тёмный режим'}</span>
                </button>
                <Link to="/contacts" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Оставить заявку
                </Link>
                <div className="mobile-contacts">
                  <a href={`tel:${SITE_INFO.phone}`} className="topbar-link">
                    <UilPhone size={16} />
                    {SITE_INFO.phone}
                  </a>
                  <a href={`mailto:${SITE_INFO.email}`} className="topbar-link">
                    <UilEnvelope size={16} />
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
