import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import {
  UilShieldCheck, UilLock, UilBolt,
  UilTemperatureHalf, UilDesktop, UilHeadphones,
} from './Icons';
import { BENEFITS } from '../../data/siteData';
import './BenefitsSection.css';

const ICON_MAP = {
  shield: UilShieldCheck,
  lock: UilLock,
  zap: UilBolt,
  thermometer: UilTemperatureHalf,
  cpu: UilDesktop,
  headphones: UilHeadphones,
};

const STATS = [
  { value: 99.99, suffix: '%', label: 'Uptime SLA', decimals: 2 },
  { value: 2400, suffix: '+', label: 'Серверов', decimals: 0 },
  { value: 350, suffix: '+', label: 'Клиентов', decimals: 0 },
  { value: 10, suffix: '', label: 'Лет опыта', decimals: 0 },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const BenefitsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="benefits-section section" id="benefits">
      <div className="container">
        {/* Stats Bar */}
        <motion.div
          className="benefits-stats"
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {STATS.map((s, i) => (
            <div key={i} className="bs-stat">
              <div className="bs-stat-num">
                {statsInView ? (
                  <CountUp
                    end={s.value}
                    duration={2.5}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    separator=","
                  />
                ) : (
                  `0${s.suffix}`
                )}
              </div>
              <div className="bs-stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Section Header */}
        <div className="section-header" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="section-badge">Наши преимущества</div>
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Почему выбирают <span>DataCore</span>?
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Мы строим инфраструктуру, которой доверяют сотни компаний.
            Вот почему DataCore — правильный выбор.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          className="benefits-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {BENEFITS.map((b) => {
            const Icon = ICON_MAP[b.icon] || UilShieldCheck;
            return (
              <motion.div
                key={b.id}
                className={`benefit-card card ${b.color === 'red' ? 'benefit-card--red' : 'benefit-card--navy'}`}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
              >
                <div className="benefit-icon-wrap">
                  <div className={`benefit-icon icon-box ${b.color === 'red' ? 'icon-box-red' : 'icon-box-navy'}`}>
                    <Icon size={28} />
                  </div>
                  <div className="benefit-number">0{b.id}</div>
                </div>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-desc">{b.description}</p>
                <div className={`benefit-line ${b.color === 'red' ? 'line-red' : 'line-navy'}`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Big Feature Banner */}
        <motion.div
          className="benefits-banner"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="benefits-banner-glow" />
          <div className="banner-content">
            <h3 className="banner-title">
              Сертифицированный дата-центр уровня <span>Tier III</span>
            </h3>
            <p className="banner-desc">
              Наша инфраструктура сертифицирована по международным стандартам Uptime Institute, 
              ISO 27001 и PCI DSS. Независимое аудиторское подтверждение надёжности и безопасности.
            </p>
            <div className="banner-certs">
              {['Tier III', 'ISO 27001', 'PCI DSS', 'SOC 2'].map((c) => (
                <div key={c} className="banner-cert">
                  <span className="cert-check">✓</span>
                  {c}
                </div>
              ))}
            </div>
          </div>
          <div className="banner-visual">
            <div className="tier-badge">
              <div className="tier-badge-inner">
                <div className="tier-num">III</div>
                <div className="tier-label">TIER</div>
              </div>
            </div>
            <div className="tier-ring tier-ring-1" />
            <div className="tier-ring tier-ring-2" />
            <div className="tier-ring tier-ring-3" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
