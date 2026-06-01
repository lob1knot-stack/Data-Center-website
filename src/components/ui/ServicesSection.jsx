import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  UilServer, UilDatabase, UilCloud, UilHdd,
  UilWifi, UilSetting, UilArrowRight, UilCheck, UilFire,
} from './Icons';
import { SERVICES } from '../../data/siteData';
import './ServicesSection.css';

const ICON_MAP = {
  server: UilServer,
  database: UilDatabase,
  cloud: UilCloud,
  'hard-drive': UilHdd,
  wifi: UilWifi,
  settings: UilSetting,
};

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="services-section section" id="services" ref={ref}>
      <div className="services-bg-decoration" />
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="section-badge">Наши услуги</div>
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Полный спектр <span>IT-инфраструктуры</span>
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            От размещения оборудования до полного управления IT — всё что нужно для вашего бизнеса.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || UilServer;
            return (
              <motion.div
                key={service.id}
                className={`service-card card ${service.popular ? 'service-card--popular' : ''} ${activeService === service.id ? 'service-card--active' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onMouseEnter={() => setActiveService(service.id)}
                onMouseLeave={() => setActiveService(null)}
              >
               

                <div className="service-header">
                  <div className="service-icon">
                    <Icon size={32} />
                    <div className="service-icon-glow" />
                  </div>
                  <div className="service-price">{service.price}</div>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.shortDesc}</p>

                <ul className="service-features">
                  {service.features.slice(0, 4).map((f, j) => (
                    <li key={j} className="service-feature">
                      <UilCheck size={16} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-actions">
                  <Link
                    to={`/services/${service.id}`}
                    className={`btn btn-sm ${service.popular ? 'btn-primary' : 'btn-outline'}`}
                  >
                    Подробнее
                    <UilArrowRight size={16} />
                  </Link>
                  <Link to="/contacts" className="service-cta-link">
                    Узнать стоимость →
                  </Link>
                </div>

                <div className="service-card-bg" style={{ background: `radial-gradient(circle at 80% 20%, ${service.color}18, transparent 60%)` }} />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="services-bottom-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="services-cta-text">
            Не нашли нужную услугу? Мы создаём индивидуальные решения.
          </p>
          <Link to="/contacts" className="btn btn-primary">
            Получить индивидуальное предложение
            <UilArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
