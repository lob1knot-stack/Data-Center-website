import React from 'react';
import { Link } from 'react-router-dom';
import {
  UilPhone, UilEnvelope, UilMapMarker,
  UilTelegram, UilLinkedin, UilFacebook, UilInstagram,
  UilArrowRight,
} from '../ui/Icons';
import { SITE_INFO, NAV_LINKS, SERVICES } from '../../data/siteData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Footer CTA Banner */}
      <div className="footer-cta-banner">
        <div className="container">
          <div className="footer-cta-inner">
            <div className="footer-cta-content">
              <h2 className="footer-cta-title">
                Готовы обсудить ваш проект?
              </h2>
              <p className="footer-cta-text">
                Оставьте заявку — наши эксперты свяжутся с вами в течение 15 минут.
              </p>
            </div>
            <div className="footer-cta-actions">
              <Link to="/contacts" className="btn btn-primary btn-lg">
                Оставить заявку
                <UilArrowRight size={20} />
              </Link>
              <a href={`tel:${SITE_INFO.phone.replace(/\s/g, '')}`} className="btn btn-outline btn-lg">
                <UilPhone size={20} />
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon">
                  <svg viewBox="0 0 40 40" fill="none">
                    <rect x="4" y="4" width="14" height="14" rx="3" fill="#2563EB"/>
                    <rect x="22" y="4" width="14" height="14" rx="3" fill="rgba(37,99,235,0.5)"/>
                    <rect x="4" y="22" width="14" height="14" rx="3" fill="rgba(37,99,235,0.5)"/>
                    <rect x="22" y="22" width="14" height="14" rx="3" fill="#A855F7"/>
                    <circle cx="20" cy="20" r="3" fill="white"/>
                  </svg>
                </div>
                <div>
                  <div className="footer-logo-name">DataCore</div>
                  <div className="footer-logo-tag">Data Center</div>
                </div>
              </Link>
              <p className="footer-brand-desc">
                Современный центр обработки данных с гарантией Uptime 99.99%. 
                Надёжная инфраструктура для вашего бизнеса.
              </p>
              <div className="footer-socials">
                <a href={SITE_INFO.social.telegram} target="_blank" rel="noreferrer" className="social-btn" title="Telegram">
                  <UilTelegram size={20} />
                </a>
                <a href={SITE_INFO.social.linkedin} target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">
                  <UilLinkedin size={20} />
                </a>
                <a href={SITE_INFO.social.facebook} target="_blank" rel="noreferrer" className="social-btn" title="Facebook">
                  <UilFacebook size={20} />
                </a>
                <a href={SITE_INFO.social.instagram} target="_blank" rel="noreferrer" className="social-btn" title="Instagram">
                  <UilInstagram size={20} />
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h3 className="footer-col-title">Услуги</h3>
              <ul className="footer-links">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link to={`/services/${s.id}`} className="footer-link">
                      <UilArrowRight size={14} />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="footer-col">
              <h3 className="footer-col-title">Навигация</h3>
              <ul className="footer-links">
                {NAV_LINKS.map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="footer-link">
                      <UilArrowRight size={14} />
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/faq" className="footer-link">
                    <UilArrowRight size={14} />
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contacts */}
            <div className="footer-col">
              <h3 className="footer-col-title">Контакты</h3>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <UilMapMarker size={18} />
                  </div>
                  <div>
                    <div>{SITE_INFO.address}</div>
                    <div className="footer-contact-sub">{SITE_INFO.address2}</div>
                  </div>
                </li>
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <UilPhone size={18} />
                  </div>
                  <div>
                    <a href={`tel:${SITE_INFO.phone.replace(/\s/g, '')}`} className="footer-link-plain">{SITE_INFO.phone}</a>
                    <div className="footer-contact-sub">{SITE_INFO.workHours}</div>
                  </div>
                </li>
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <UilEnvelope size={18} />
                  </div>
                  <div>
                    <a href={`mailto:${SITE_INFO.email}`} className="footer-link-plain">{SITE_INFO.email}</a>
                    <div className="footer-contact-sub">{SITE_INFO.supportHours}</div>
                  </div>
                </li>
              </ul>
              <div className="footer-cert-badges">
                <div className="cert-badge">Tier III</div>
                <div className="cert-badge">ISO 27001</div>
                <div className="cert-badge">PCI DSS</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © {currentYear} DataCore. Все права защищены.
            </p>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="footer-bottom-link">Политика конфиденциальности</Link>
              <Link to="/terms" className="footer-bottom-link">Пользовательское соглашение</Link>
              <Link to="/sitemap" className="footer-bottom-link">Карта сайта</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
