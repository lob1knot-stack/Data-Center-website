import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UilStar, UilQuoteRight, UilChevronLeft, UilChevronRight } from './Icons';
import { TESTIMONIALS, CASES, CLIENTS } from '../../data/siteData';
import './SocialProof.css';

const SocialProof = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const prev = () => setActiveTestimonial((p) => (p === 0 ? TESTIMONIALS.length - 1 : p - 1));
  const next = () => setActiveTestimonial((p) => (p === TESTIMONIALS.length - 1 ? 0 : p + 1));

  return (
    <section className="social-proof section" ref={ref} id="cases">
      <div className="container">
        {/* Clients Logos */}
        <motion.div
          className="clients-section"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="clients-label">Нам доверяют лидеры рынка</div>
          <div className="clients-track-wrapper">
            <div className="clients-track">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <div key={i} className="client-logo">
                  <div className="client-name">{c.name}</div>
                  <div className="client-industry">{c.industry}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Case Studies */}
       
        <div className="cases-grid">
          {CASES.map((c, i) => (
            <motion.div
              key={c.id}
              className="case-card card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="case-header">
                <div className="case-industry" style={{ background: `${c.color}20`, color: c.color, borderColor: `${c.color}30` }}>
                  {c.industry}
                </div>
                <div className="case-client">{c.client}</div>
              </div>

              <div className="case-section">
                <div className="case-label">Задача</div>
                <p className="case-text">{c.challenge}</p>
              </div>

              <div className="case-section">
                <div className="case-label">Решение</div>
                <p className="case-text">{c.solution}</p>
              </div>

              <div className="case-results">
                {c.results.map((r, j) => (
                  <div key={j} className="case-result">
                    <div className="case-result-metric" style={{ color: c.color }}>{r.metric}</div>
                    <div className="case-result-label">{r.label}</div>
                  </div>
                ))}
              </div>

              <div className="case-card-line" style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        
      </div>
    </section>
  );
};

export default SocialProof;
