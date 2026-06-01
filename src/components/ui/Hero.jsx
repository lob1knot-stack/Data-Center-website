import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  UilArrowRight, UilShieldCheck,
  UilServer, UilBolt, UilHeadphones,
} from './Icons';
import './Hero.css';

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  opacity: Math.random() * 0.5 + 0.1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}));

const FEATURES = [
  { icon: UilShieldCheck, text: 'SLA 99.99%' },
  { icon: UilServer, text: 'Tier III ЦОД' },
  { icon: UilBolt, text: 'Anti-DDoS' },
  { icon: UilHeadphones, text: '24/7 Support' },
];

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x * 30);
      mouseY.set(y * 20);
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="hero" ref={heroRef}>
      {/* Animated Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow-red" />
        <div className="hero-glow-navy" />
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="hero-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
        {/* Animated Lines */}
        <div className="hero-lines">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="hero-line" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </div>
      </div>

      {/* Cursor Glow */}
      <motion.div
        className="cursor-glow"
        style={{
          x: mousePos.x - 200,
          y: mousePos.y - 200,
        }}
      />

      <div className="container">
        <div className="hero-inner">
          {/* Left Content */}
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Сертифицированный ЦОД · Tier III · ISO 27001
              </div>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Надёжный{' '}
              <span className="hero-title-highlight">
                <span>Центр</span>
                <span className="title-underline" />
              </span>{' '}
              Обработки{' '}
              <span className="hero-title-red">Данных</span>
              <br />
              для вашего бизнеса
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Гарантируем бесперебойную работу 24/7 с SLA 99.99%. 
              Колокация, выделенные серверы, облачные решения — всё для 
              цифрового роста вашего бизнеса.
            </motion.p>

            <motion.div
              className="hero-features"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              {FEATURES.map(({ icon: Icon, text }, i) => (
                <div key={i} className="hero-feature">
                  <Icon size={16} />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <Link to="/contacts" className="btn btn-primary btn-lg hero-cta-main">
                Оставить заявку
                <UilArrowRight size={20} />
              </Link>
              <Link to="/services" className="btn btn-outline btn-lg">
                Наши услуги
              </Link>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              {[
                { val: '99.99%', label: 'Uptime SLA' },
                { val: '2400+', label: 'Серверов' },
                { val: '10 лет', label: 'На рынке' },
              ].map((s, i) => (
                <div key={i} className="hero-stat">
                  <div className="hero-stat-val">{s.val}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ rotateX: springY, rotateY: springX }}
          >
            {/* 3D Server Rack Illustration */}
            <div className="server-rack-wrapper">
              <div className="server-rack">
                <div className="rack-top" />
                <div className="rack-body">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="rack-unit" style={{ animationDelay: `${i * 0.15}s` }}>
                      <div className="rack-unit-led" style={{
                        background: i % 3 === 0 ? '#2563EB' : i % 3 === 1 ? '#2563EB' : '#06B6D4',
                        animationDelay: `${i * 0.3}s`,
                      }} />
                      <div className="rack-unit-body">
                        <div className="rack-unit-slots">
                          {Array.from({ length: 4 }).map((_, j) => (
                            <div key={j} className="rack-slot" />
                          ))}
                        </div>
                        <div className="rack-unit-ports">
                          {Array.from({ length: 8 }).map((_, j) => (
                            <div key={j} className="rack-port" style={{
                              background: Math.random() > 0.5 ? '#2563EB' : 'transparent',
                            }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rack-bottom" />
              </div>

              {/* Floating Cards */}
              <div className="floating-card floating-card--uptime">
                <div className="fc-icon">✓</div>
                <div className="fc-content">
                  <div className="fc-val">99.99%</div>
                  <div className="fc-label">Uptime гарантия</div>
                </div>
              </div>

              <div className="floating-card floating-card--speed">
                <div className="fc-icon">⚡</div>
                <div className="fc-content">
                  <div className="fc-val">400 Гбит/с</div>
                  <div className="fc-label">Пропускная способность</div>
                </div>
              </div>

              <div className="floating-card floating-card--security">
                <div className="fc-icon">🛡</div>
                <div className="fc-content">
                  <div className="fc-val">24/7</div>
                  <div className="fc-label">Мониторинг</div>
                </div>
              </div>

              {/* Glow Ring */}
              <div className="rack-glow-ring" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span>Прокрутите вниз</span>
      </motion.div>
    </section>
  );
};

export default Hero;
