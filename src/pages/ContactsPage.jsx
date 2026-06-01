import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  UilPhone, UilEnvelope, UilMapMarker, UilClock,
  UilArrowRight, UilCheck, UilSpinner, UilMessage,
  UilUser, UilPlus, UilMinus,
} from '../components/ui/Icons';
import { SITE_INFO, FAQ_ITEMS } from '../data/siteData';
import './ContactsPage.css';

const SERVICES_OPTIONS = [
  'Колокация серверов',
  'Выделенные серверы',
  'Облачная инфраструктура',
  'Резервное копирование',
  'Сетевые услуги',
  'Managed IT услуги',
  'Другое / Консультация',
];

const MANAGERS = [
  {
    name: 'Дилшод Юсупов',
    role: 'Менеджер по продажам',
    area: 'Колокация, выделенные серверы',
    phone: '+998 71 200-00-03',
    email: 'd.yusupov@datacore.uz',
    avatar: '👨‍💼',
  },
  {
    name: 'Мадина Каримова',
    role: 'Технический консультант',
    area: 'Облако, сетевые решения',
    phone: '+998 71 200-00-04',
    email: 'm.karimova@datacore.uz',
    avatar: '👩‍💻',
  },
  {
    name: 'Санжар Рашидов',
    role: 'Enterprise-менеджер',
    area: 'Крупные проекты, Managed IT',
    phone: '+998 71 200-00-05',
    email: 's.rashidov@datacore.uz',
    avatar: '👨‍💻',
  },
];

const FAQAccordion = ({ item }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`} onClick={() => setOpen(!open)}>
      <div className="faq-question">
        <span>{item.question}</span>
        {open ? <UilMinus size={20} /> : <UilPlus size={20} />}
      </div>
      {open && (
        <motion.div
          className="faq-answer"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
        >
          {item.answer}
        </motion.div>
      )}
    </div>
  );
};

const ContactsPage = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', message: '',
  });
  const [status, setStatus] = useState('idle');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    }, 5000);
  };

  return (
    <div className="contacts-page page-wrapper" ref={ref}>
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
            <div className="section-badge">Контакты</div>
            <h1 className="page-hero-title">
              Свяжитесь с <span>нами</span>
            </h1>
            <p className="page-hero-subtitle">
              Наша команда готова ответить на все вопросы и помочь выбрать 
              оптимальное решение для вашего бизнеса.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        {/* Top Contact Cards */}
        <motion.div
          className="contact-cards-row"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {[
            {
              icon: <UilPhone size={28} />,
              title: 'Позвоните нам',
              value: SITE_INFO.phone,
              sub: SITE_INFO.workHours,
              href: `tel:${SITE_INFO.phone.replace(/\s/g, '')}`,
              color: 'red',
            },
            {
              icon: <UilEnvelope size={28} />,
              title: 'Напишите нам',
              value: SITE_INFO.email,
              sub: 'Ответим в течение 2 часов',
              href: `mailto:${SITE_INFO.email}`,
              color: 'navy',
            },
            {
              icon: <UilMapMarker size={28} />,
              title: 'Приедьте к нам',
              value: SITE_INFO.address,
              sub: SITE_INFO.address2,
              href: 'https://maps.google.com',
              color: 'red',
            },
            {
              icon: <UilClock size={28} />,
              title: 'Время работы',
              value: 'Пн–Пт: 09:00–18:00',
              sub: '24/7 техническая поддержка',
              href: null,
              color: 'navy',
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              className={`contact-top-card ${card.color === 'red' ? 'ctc--red' : 'ctc--navy'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
            >
              <div className={`ctc-icon ${card.color === 'red' ? 'icon-box-red' : 'icon-box-navy'} icon-box`}>
                {card.icon}
              </div>
              <div className="ctc-body">
                <div className="ctc-title">{card.title}</div>
                {card.href ? (
                  <a href={card.href} className="ctc-value" target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {card.value}
                  </a>
                ) : (
                  <div className="ctc-value">{card.value}</div>
                )}
                <div className="ctc-sub">{card.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Form + Map */}
        <div className="contacts-main">
          {/* Form */}
          <motion.div
            className="contacts-form-wrap"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="contacts-form-title">Оставить заявку</h2>
            <p className="contacts-form-subtitle">
              Опишите вашу задачу — мы свяжемся в течение 15 минут в рабочее время.
            </p>

            {status === 'success' ? (
              <div className="form-success">
                <motion.div
                  className="success-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <UilCheck size={40} />
                </motion.div>
                <h3>Заявка отправлена!</h3>
                <p>Мы свяжемся с вами в ближайшее время. Спасибо за обращение!</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Ваше имя *</label>
                    <div className="input-wrapper">
                      <UilUser size={18} className="input-icon" />
                      <input
                        type="text" name="name" value={formData.name}
                        onChange={handleChange} placeholder="Иван Иванов"
                        className="form-input input-with-icon" required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Телефон *</label>
                    <div className="input-wrapper">
                      <UilPhone size={18} className="input-icon" />
                      <input
                        type="tel" name="phone" value={formData.phone}
                        onChange={handleChange} placeholder="+998 90 000-00-00"
                        className="form-input input-with-icon" required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="input-wrapper">
                    <UilEnvelope size={18} className="input-icon" />
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="your@company.com"
                      className="form-input input-with-icon"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Интересующая услуга</label>
                  <select
                    name="service" value={formData.service}
                    onChange={handleChange} className="form-input form-select"
                  >
                    <option value="">Выберите услугу...</option>
                    {SERVICES_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Описание задачи</label>
                  <div className="input-wrapper">
                    <UilMessage size={18} className="input-icon input-icon--textarea" />
                    <textarea
                      name="message" value={formData.message}
                      onChange={handleChange}
                      placeholder="Опишите вашу задачу подробнее..."
                      className="form-textarea input-with-icon" rows={5}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-lg form-submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <><UilSpinner size={20} className="spin" /> Отправляем...</>
                  ) : (
                    <>Отправить заявку <UilArrowRight size={20} /></>
                  )}
                </button>
                <p className="form-disclaimer">
                  Нажимая, вы соглашаетесь с <a href="/privacy">политикой конфиденциальности</a>.
                </p>
              </form>
            )}
          </motion.div>

          {/* Map Placeholder + Info */}
          <motion.div
            className="contacts-right"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Map */}
            <div className="contacts-map">
              <div className="map-placeholder">
                <div className="map-pin">
                  <UilMapMarker size={40} />
                </div>
                <div className="map-address-card">
                  <div className="map-ac-name">DataCore</div>
                  <div className="map-ac-addr">{SITE_INFO.address}</div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: '12px' }}
                  >
                    Открыть в картах
                    <UilArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Requisites */}
            <div className="contacts-requisites card">
              <h3 className="req-title">Реквизиты компании</h3>
              <div className="req-grid">
                {[
                  { label: 'Полное наименование', value: 'ООО "DataCore Technologies"' },
                  { label: 'ИНН', value: '123456789' },
                  { label: 'ОКПО', value: '12345678' },
                  { label: 'Р/счёт', value: '20208000000123456789' },
                  { label: 'Банк', value: 'АО "Узпромстройбанк"' },
                  { label: 'МФО', value: '00870' },
                ].map((r, i) => (
                  <div key={i} className="req-row">
                    <div className="req-label">{r.label}</div>
                    <div className="req-value">{r.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Managers */}
        <section className="managers-section">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '32px' }}>
            Наши менеджеры
          </h2>
          <div className="managers-grid">
            {MANAGERS.map((m, i) => (
              <motion.div
                key={i}
                className="manager-card card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mc-avatar">{m.avatar}</div>
                <div className="mc-info">
                  <div className="mc-name">{m.name}</div>
                  <div className="mc-role">{m.role}</div>
                  <div className="mc-area">{m.area}</div>
                </div>
                <div className="mc-contacts">
                  <a href={`tel:${m.phone.replace(/\s/g, '')}`} className="mc-link">
                    <UilPhone size={15} /> {m.phone}
                  </a>
                  <a href={`mailto:${m.email}`} className="mc-link">
                    <UilEnvelope size={15} /> {m.email}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="contacts-faq">
          <div className="section-header" style={{ textAlign: 'left' }}>
            <div className="section-badge" style={{ margin: '0 0 16px' }}>FAQ</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Часто задаваемые <span>вопросы</span>
            </h2>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item) => (
              <FAQAccordion key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactsPage;
