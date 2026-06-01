import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UilStar } from '../components/ui/Icons';
import { CASES, TESTIMONIALS } from '../data/siteData';
import ContactForm from '../components/ui/ContactForm';
import './CasesPage.css';

const CasesPage = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <div className="cases-page page-wrapper" ref={ref}>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <motion.div
            className="page-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="section-badge">Кейсы и отзывы</div>
            <h1 className="page-hero-title">
              Реальные истории <span>успеха</span> наших клиентов
            </h1>
            <p className="page-hero-subtitle">
              Узнайте, как компании из разных отраслей решили свои 
              IT-задачи с помощью инфраструктуры DataCore.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        {/* Full Case Studies */}
        <section className="section-sm">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '40px' }}>
            Кейсы клиентов
          </h2>
          <div className="cases-full-list">
            {CASES.map((c, i) => (
              <motion.div
                key={c.id}
                className="case-full-card"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                <div className="cfc-bar" style={{ background: c.color }} />
                <div className="cfc-inner">
                  <div className="cfc-left">
                    <div className="cfc-industry" style={{ color: c.color, background: `${c.color}20`, borderColor: `${c.color}30` }}>
                      {c.industry}
                    </div>
                    <h3 className="cfc-client">{c.client}</h3>

                    <div className="cfc-section">
                      <div className="cfc-label">Проблема</div>
                      <p className="cfc-text">{c.challenge}</p>
                    </div>
                    <div className="cfc-section">
                      <div className="cfc-label">Решение DataCore</div>
                      <p className="cfc-text">{c.solution}</p>
                    </div>
                  </div>

                  <div className="cfc-right">
                    <div className="cfc-results-title">Результаты:</div>
                    <div className="cfc-results">
                      {c.results.map((r, j) => (
                        <div key={j} className="cfc-result">
                          <div className="cfc-metric" style={{ color: c.color }}>{r.metric}</div>
                          <div className="cfc-metric-label">{r.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
       
      </div>

      <ContactForm compact />
    </div>
  );
};

export default CasesPage;
