import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  UilServer, UilDatabase, UilCloud, UilHdd,
  UilWifi, UilSetting, UilArrowRight, UilCheck,
  UilFire, UilFilter,
} from '../components/ui/Icons';
import { SERVICES } from '../data/siteData';
import ContactForm from '../components/ui/ContactForm';
import './ServicesPage.css';

const ICON_MAP = {
  server: UilServer, database: UilDatabase, cloud: UilCloud,
  'hard-drive': UilHdd, wifi: UilWifi, settings: UilSetting,
};

const CATEGORIES = ['Все', 'Хостинг', 'Облако', 'Безопасность', 'Управление'];

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <div className="services-page page-wrapper">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <motion.div
            className="page-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-badge">Все услуги</div>
            <h1 className="page-hero-title">
              Полный спектр услуг <span>ЦОД</span>
            </h1>
            <p className="page-hero-subtitle">
              От базового размещения оборудования до комплексного управления 
              IT-инфраструктурой — найдите решение для вашего бизнеса.
            </p>
            <div className="page-hero-stats">
              {[
                { v: '6', l: 'Категорий услуг' },
                { v: '99.99%', l: 'SLA гарантия' },
                { v: '24/7', l: 'Поддержка' },
              ].map((s, i) => (
                <div key={i} className="ph-stat">
                  <div className="ph-stat-val">{s.v}</div>
                  <div className="ph-stat-label">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Services Content */}
      <section className="section" ref={ref}>
        <div className="container">
          {/* Filter */}
          <motion.div
            className="services-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            <UilFilter size={18} style={{ color: 'var(--gray-500)' }} />
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`filter-btn ${activeCategory === c ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </motion.div>

          {/* Big Service Cards */}
          <div className="services-full-grid">
            {SERVICES.map((service, i) => {
              const Icon = ICON_MAP[service.icon] || UilServer;
              return (
                <motion.div
                  key={service.id}
                  className={`service-full-card ${service.popular ? 'service-full-card--popular' : ''}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  {service.popular && (
                    <div className="sfc-popular">
                      <UilFire size={14} /> Популярная услуга
                    </div>
                  )}

                  <div className="sfc-inner">
                    {/* Left */}
                    <div className="sfc-left">
                      <div className="sfc-icon-wrap">
                        <div className="sfc-icon">
                          <Icon size={36} />
                        </div>
                        <div className="sfc-price-badge">{service.price}</div>
                      </div>
                      <h2 className="sfc-title">{service.title}</h2>
                      <p className="sfc-desc">{service.description}</p>
                      <div className="sfc-actions">
                        <Link to={`/services/${service.id}`} className="btn btn-primary">
                          Подробнее
                          <UilArrowRight size={18} />
                        </Link>
                        <Link to="/contacts" className="btn btn-outline">
                          Рассчитать стоимость
                        </Link>
                      </div>
                    </div>

                    {/* Right — Features */}
                    <div className="sfc-right">
                      <div className="sfc-features-title">Что включено:</div>
                      <ul className="sfc-features">
                        {service.features.map((f, j) => (
                          <li key={j} className="sfc-feature">
                            <UilCheck size={16} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className="sfc-decoration"
                    style={{ background: `radial-gradient(circle at 90% 50%, ${service.color}15, transparent 60%)` }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why choose us strip */}
      <div className="why-choose-strip">
        <div className="container">
          <div className="wcs-inner">
            {[
              { icon: '🏆', title: 'Tier III Certified', desc: 'Сертификат Uptime Institute' },
              { icon: '🔒', title: 'ISO 27001', desc: 'Информационная безопасность' },
              { icon: '⚡', title: 'SLA 99.99%', desc: 'Гарантия бесперебойности' },
              { icon: '🌐', title: '400 Гбит/с', desc: 'Общая пропускная способность' },
              { icon: '🛡️', title: 'Anti-DDoS', desc: 'Защита до 1 Тбит/с' },
              { icon: '📞', title: '24/7 Support', desc: 'Всегда на связи' },
            ].map((item, i) => (
              <div key={i} className="wcs-item">
                <div className="wcs-emoji">{item.icon}</div>
                <div className="wcs-title">{item.title}</div>
                <div className="wcs-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContactForm compact />
    </div>
  );
};

export default ServicesPage;
