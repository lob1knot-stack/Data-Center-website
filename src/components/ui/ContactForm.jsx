import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  UilUser, UilPhone, UilEnvelope, UilMessage, UilCheck,
  UilSpinner, UilArrowRight, UilMapMarker, UilClock,
} from './Icons';
import { SITE_INFO } from '../../data/siteData';
import './ContactForm.css';

const SERVICES_OPTIONS = [
  'Колокация серверов',
  'Выделенные серверы',
  'Облачная инфраструктура',
  'Резервное копирование',
  'Сетевые услуги',
  'Managed IT услуги',
  'Другое',
];

const ContactForm = ({ compact = false }) => {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1800));
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    }, 4000);
  };

  return (
    <section className={`contact-form-section ${compact ? 'contact-form-section--compact' : 'section'}`} id="contact-form" ref={ref}>
      <div className="contact-form-bg" />
      <div className="container">
        {!compact && (
          <div className="section-header">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
            >
              <div className="section-badge">Связаться с нами</div>
            </motion.div>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              Оставьте заявку и получите <span>бесплатную консультацию</span>
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Наши эксперты перезвонят в течение 15 минут в рабочее время.
            </motion.p>
          </div>
        )}

        <div className="contact-form-wrapper">
          {/* Left Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="contact-info-title">Свяжитесь с нами</h3>
            <p className="contact-info-text">
              Готовы обсудить ваш проект? Наша команда на связи.
            </p>

            <div className="contact-info-items">
              <div className="contact-info-item">
                <div className="ci-icon"><UilPhone size={20} /></div>
                <div>
                  <div className="ci-label">Телефон</div>
                  <a href={`tel:${SITE_INFO.phone.replace(/\s/g,'')}`} className="ci-value">{SITE_INFO.phone}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="ci-icon"><UilEnvelope size={20} /></div>
                <div>
                  <div className="ci-label">Email</div>
                  <a href={`mailto:${SITE_INFO.email}`} className="ci-value">{SITE_INFO.email}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="ci-icon"><UilMapMarker size={20} /></div>
                <div>
                  <div className="ci-label">Адрес</div>
                  <div className="ci-value">{SITE_INFO.address}</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="ci-icon"><UilClock size={20} /></div>
                <div>
                  <div className="ci-label">Режим работы</div>
                  <div className="ci-value">{SITE_INFO.workHours}</div>
                  <div className="ci-sub">{SITE_INFO.supportHours}</div>
                </div>
              </div>
            </div>

            <div className="contact-info-promise">
              {['Ответим в течение 15 минут', 'Бесплатная консультация', 'Индивидуальное предложение'].map((p, i) => (
                <div key={i} className="promise-item">
                  <UilCheck size={16} />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="form-container"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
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
                <p>Мы свяжемся с вами в ближайшее время. Спасибо!</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Ваше имя *</label>
                    <div className="input-wrapper">
                      <UilUser size={18} className="input-icon" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Иван Иванов"
                        className="form-input input-with-icon"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Телефон *</label>
                    <div className="input-wrapper">
                      <UilPhone size={18} className="input-icon" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+998 90 000-00-00"
                        className="form-input input-with-icon"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="input-wrapper">
                    <UilEnvelope size={18} className="input-icon" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@company.com"
                      className="form-input input-with-icon"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Интересующая услуга</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-input form-select"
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
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Опишите вашу задачу или вопрос..."
                      className="form-textarea input-with-icon"
                      rows={4}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg form-submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <UilSpinner size={20} className="spin" />
                      Отправляем...
                    </>
                  ) : (
                    <>
                      Отправить заявку
                      <UilArrowRight size={20} />
                    </>
                  )}
                </button>

                <p className="form-disclaimer">
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <a href="/privacy">политикой конфиденциальности</a>.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
