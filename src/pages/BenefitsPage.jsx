import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { CERTIFICATIONS } from '../data/siteData';
import { UilCheckCircle } from '../components/ui/Icons';
import ContactForm from '../components/ui/ContactForm';
import './BenefitsPage.css';

const DETAILED_BENEFITS = [
  {
    category: 'Надёжность',
    color: '#3B82F6',
    items: [
      { title: 'Четырёхкратное резервирование', desc: 'Все критические системы (питание, охлаждение, сеть) резервированы по схеме 2N, обеспечивая работу при отказе любого компонента.' },
      { title: 'Бесперебойное электроснабжение', desc: 'ИБП с автономностью 30 минут + дизель-генераторы с запасом топлива на 72 часа. Автоматический перевод нагрузки за <20 мс.' },
      { title: 'SLA 99.99%', desc: 'Юридически закреплённый уровень доступности. При нарушении SLA — компенсации согласно договору.' },
    ],
    stats: [{ v: 99.99, s: '%', l: 'Uptime' }, { v: 72, s: 'ч', l: 'Запас топлива' }, { v: 20, s: ' мс', l: 'Переключение' }],
  },
  {
    category: 'Безопасность',
    color: '#06B6D4',
    items: [
      { title: 'Многоуровневый физический доступ', desc: 'Периметральная охрана → видеонаблюдение → биометрия → СКУД (система контроля доступа). 4 зоны с разными уровнями доступа.' },
      { title: 'Кибербезопасность', desc: 'Защита от DDoS до 1 Тбит/с, WAF, IDS/IPS, мониторинг безопасности 24/7, сканирование уязвимостей еженедельно.' },
      { title: 'Соответствие стандартам', desc: 'ISO 27001, PCI DSS Level 1, SOC 2 Type II. Ежегодный независимый аудит безопасности.' },
    ],
    stats: [{ v: 1000, s: ' Гбит/с', l: 'Anti-DDoS' }, { v: 4, s: '', l: 'Зоны доступа' }, { v: 90, s: ' дн', l: 'Хранение видео' }],
  },
  {
    category: 'Производительность',
    color: '#9333EA',
    items: [
      { title: 'Высокоскоростная сеть', desc: 'Магистральная ёмкость 400 Гбит/с. Подключение к 5 независимым операторам BGP. Задержка внутри сети < 1 мс.' },
      { title: 'Оборудование топового уровня', desc: 'Серверы HP ProLiant, Dell PowerEdge, Supermicro последних поколений. Коммутаторы Cisco Nexus / Arista для ядра сети.' },
      { title: 'NVMe First подход', desc: 'Системы хранения на базе NVMe SSD с IOPS до 1 млн. Латентность хранилища < 100 мкс.' },
    ],
    stats: [{ v: 400, s: ' Гбит', l: 'Пропускная способность' }, { v: 1, s: ' мс', l: 'Латентность' }, { v: 1000000, s: '', l: 'IOPS хранилища' }],
  },
  {
    category: 'Энергоэффективность',
    color: '#A855F7',
    items: [
      { title: 'PUE < 1.4', desc: 'Коэффициент эффективности использования энергии ниже 1.4 — среди лучших показателей в СНГ.' },
      { title: 'Умное охлаждение', desc: 'Прецизионные кондиционеры с автоматической регулировкой на основе AI. Горячий/холодный коридор для оптимизации воздухопотока.' },
      { title: 'Экологичность', desc: '20% потребляемой электроэнергии — из возобновляемых источников. Программа утилизации оборудования.' },
    ],
    stats: [{ v: 1.4, s: '', l: 'PUE (макс.)' }, { v: 20, s: '%', l: 'Зелёная энергия' }, { v: 18, s: '°C', l: 'Температура в зале' }],
  },
];

const BenefitsPage = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <div className="benefits-page page-wrapper" ref={ref}>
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
            <div className="section-badge">Наши преимущества</div>
            <h1 className="page-hero-title">
              Почему DataCore — лучший выбор для <span>вашего бизнеса</span>
            </h1>
            <p className="page-hero-subtitle">
              Факты, цифры и сертификаты, подтверждающие нашу надёжность. 
              Не просто слова — измеримые результаты.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        {/* Detailed Benefits */}
        {DETAILED_BENEFITS.map((category, ci) => (
          <motion.section
            key={category.category}
            className="benefit-category"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.15 }}
          >
            <div className="bc-header">
              <div className="bc-category-badge" style={{ background: `${category.color}20`, color: category.color, borderColor: `${category.color}30` }}>
                {category.category}
              </div>
              <h2 className="bc-title">{category.category}</h2>
              <div className="bc-stats">
                {category.stats.map((s, i) => (
                  <div key={i} className="bc-stat">
                    <div className="bc-stat-val" style={{ color: category.color }}>
                      {inView ? (
                        <CountUp end={s.v} duration={2} decimals={s.v % 1 !== 0 ? 2 : 0} suffix={s.s} />
                      ) : '0'}
                    </div>
                    <div className="bc-stat-label">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bc-items">
              {category.items.map((item, i) => (
                <div key={i} className="bc-item card">
                  <div className="bc-item-header">
                    <UilCheckCircle size={22} style={{ color: category.color, flexShrink: 0 }} />
                    <h3 className="bc-item-title">{item.title}</h3>
                  </div>
                  <p className="bc-item-desc">{item.desc}</p>
                  <div className="bc-item-line" style={{ background: `linear-gradient(90deg, ${category.color}, transparent)` }} />
                </div>
              ))}
            </div>
          </motion.section>
        ))}

        {/* Certifications */}
        <motion.section
          className="certifications-section"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '32px' }}>
            Сертификаты и стандарты
          </h2>
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="cert-card card">
                <div className="cert-icon">✓</div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-desc">{cert.description}</div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <ContactForm compact />
    </div>
  );
};

export default BenefitsPage;
