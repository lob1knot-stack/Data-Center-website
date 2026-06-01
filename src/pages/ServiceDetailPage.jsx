import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UilArrowLeft, UilCheck, UilArrowRight, UilPlus, UilMinus } from '../components/ui/Icons';
import { useState } from 'react';
import { SERVICES } from '../data/siteData';
import ContactForm from '../components/ui/ContactForm';
import './ServiceDetailPage.css';

const FAQ_BY_SERVICE = {
  colocation: [
    { q: 'Что входит в базовый пакет колокации?', a: 'Базовый пакет включает 1U пространство в стойке, 230В/1А электропитание (около 250 Вт), 1 IPv4-адрес и канал 100 Мбит/с с безлимитным трафиком.' },
    { q: 'Могу ли я установить своё оборудование самостоятельно?', a: 'Да, наши клиенты имеют доступ в серверный зал по предварительному согласованию. Также доступна услуга Remote Hands — наши инженеры выполнят установку вместо вас.' },
    { q: 'Каков минимальный срок договора?', a: 'Минимальный срок — 1 месяц. Мы предлагаем скидки при заключении договоров на 6 или 12 месяцев.' },
  ],
  dedicated: [
    { q: 'Как быстро предоставляется сервер?', a: 'Серверы из готового пула доступны в течение 4 часов. Нестандартные конфигурации — от 3 рабочих дней.' },
    { q: 'Включает ли аренда администрирование сервера?', a: 'Базовая аренда включает только «железо» с ОС. Администрирование — отдельная опция в рамках Managed IT услуг.' },
    { q: 'Что происходит при выходе из строя железа?', a: 'Мы гарантируем замену вышедших из строя компонентов в течение 4 часов в рабочее время и 8 часов в ночное время.' },
  ],
  cloud: [
    { q: 'Как происходит биллинг в облаке?', a: 'Оплата почасовая — вы платите только за то, что используете. Минимальный шаг биллинга — 1 час.' },
    { q: 'Можно ли быстро изменить конфигурацию?', a: 'Да, вертикальное масштабирование (добавление CPU/RAM) доступно без перезагрузки сервера в большинстве случаев.' },
    { q: 'Где хранятся мои данные?', a: 'Данные хранятся в наших дата-центрах в Узбекистане. Для критически важных данных доступна репликация на резервную площадку.' },
  ],
  backup: [
    { q: 'Как часто создаются резервные копии?', a: 'По умолчанию — ежедневно. Возможна настройка ежечасного резервного копирования для критических данных.' },
    { q: 'Каков срок хранения резервных копий?', a: 'Базовый план — 30 дней, расширенный — до 12 месяцев. Хранение осуществляется в геораспределённых локациях.' },
    { q: 'Как быстро можно восстановить данные?', a: 'Восстановление отдельных файлов — в течение 30 минут. Полное восстановление сервера — RTO до 15 минут.' },
  ],
  network: [
    { q: 'Что включает защита от DDoS?', a: 'Автоматическая фильтрация трафика на магистральном уровне до 1 Тбит/с. Атаки отфильтровываются без влияния на легитимный трафик.' },
    { q: 'Сколько IP-адресов включено?', a: 'Базовый пакет включает 1 IPv4 и /64 IPv6. Дополнительные IP-адреса доступны по запросу.' },
    { q: 'Возможен ли BGP-пиринг?', a: 'Да, мы предлагаем BGP-сессии с нашей AS для клиентов, имеющих собственное адресное пространство.' },
  ],
  managed: [
    { q: 'Что конкретно включает мониторинг 24/7?', a: 'Мониторинг доступности, производительности CPU/RAM/диска, сетевых интерфейсов, критических процессов и SSL-сертификатов.' },
    { q: 'Кто управляет моими серверами?', a: 'Выделенная команда сертифицированных инженеров. Каждый клиент получает персонального менеджера.' },
    { q: 'Гарантируете ли вы время реакции?', a: 'SLA на время реакции: критические инциденты — 15 минут, важные — 2 часа, обычные — 8 рабочих часов.' },
  ],
};

const TECH_SPECS = {
  colocation: [
    { label: 'Питание на стойку', value: 'до 20 кВт' },
    { label: 'Резервирование питания', value: '2N (двойное)' },
    { label: 'Охлаждение', value: 'Прецизионные кондиционеры' },
    { label: 'Пожаротушение', value: 'NOVEC 1230' },
    { label: 'Физическая защита', value: 'Biometric + CCTV 24/7' },
    { label: 'Стандарт', value: 'Tier III (Uptime Institute)' },
  ],
  dedicated: [
    { label: 'Процессоры', value: 'Intel Xeon / AMD EPYC' },
    { label: 'Оперативная память', value: 'DDR4 ECC от 32 ГБ' },
    { label: 'Хранилище', value: 'NVMe SSD / SAS HDD / SSD SATA' },
    { label: 'Сетевые карты', value: '1/10/25/100 Гбит/с' },
    { label: 'IPMI/iDRAC', value: 'Включено' },
    { label: 'ОС', value: 'Linux, Windows Server' },
  ],
  cloud: [
    { label: 'Гипервизор', value: 'VMware vSphere / KVM' },
    { label: 'CPU', value: 'vCPU (Xeon Scalable)' },
    { label: 'RAM', value: 'от 1 до 512 ГБ' },
    { label: 'Хранилище', value: 'Ceph (NVMe-Tier)' },
    { label: 'Сеть', value: 'SDN (VXLAN/VLAN)' },
    { label: 'Панель управления', value: 'Портал самообслуживания' },
  ],
  backup: [
    { label: 'Тип бэкапа', value: 'Full / Incremental / Differential' },
    { label: 'Дедупликация', value: 'Да, до 80% экономии' },
    { label: 'Шифрование', value: 'AES-256' },
    { label: 'Репликация', value: 'Геораспределённая' },
    { label: 'Протоколы', value: 'Veeam, rsync, bacula' },
    { label: 'RTO', value: 'до 15 минут' },
  ],
  network: [
    { label: 'Общая ёмкость', value: '400 Гбит/с' },
    { label: 'Операторы', value: '5 независимых провайдеров' },
    { label: 'Протокол маршрутизации', value: 'BGP4' },
    { label: 'Anti-DDoS', value: 'до 1 Тбит/с' },
    { label: 'IPv4/IPv6', value: 'Dual stack' },
    { label: 'Latency (local)', value: '< 1 мс' },
  ],
  managed: [
    { label: 'SLA на реакцию', value: '15 мин (P1), 2 ч (P2)' },
    { label: 'Мониторинг', value: 'Zabbix + Grafana' },
    { label: 'Ticketing', value: '24/7 ITSM-система' },
    { label: 'Патч-менеджмент', value: 'Ежемесячно' },
    { label: 'Отчётность', value: 'Ежемесячные SLA-отчёты' },
    { label: 'Сертификации', value: 'ITIL v4' },
  ],
};

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`} onClick={() => setOpen(!open)}>
      <div className="faq-question">
        <span>{q}</span>
        {open ? <UilMinus size={20} /> : <UilPlus size={20} />}
      </div>
      {open && (
        <motion.div
          className="faq-answer"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
        >
          {a}
        </motion.div>
      )}
    </div>
  );
};

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const service = SERVICES.find((s) => s.id === serviceId);

  if (!service) return <Navigate to="/services" replace />;

  const faqs = FAQ_BY_SERVICE[serviceId] || [];
  const techSpecs = TECH_SPECS[serviceId] || [];
  const idx = SERVICES.indexOf(service);
  const nextService = SERVICES[(idx + 1) % SERVICES.length];

  return (
    <div className="service-detail-page page-wrapper">
      {/* Page Hero */}
      <div className="sd-hero">
        <div className="sd-hero-bg" style={{ background: `radial-gradient(ellipse at 70% 50%, ${service.color}18, transparent 60%)` }} />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/services" className="sd-back">
              <UilArrowLeft size={18} /> Все услуги
            </Link>
            <div className="sd-hero-inner">
              <div>
                {service.popular && (
                  <div className="section-badge" style={{ marginBottom: '16px' }}>Популярная услуга</div>
                )}
                <h1 className="sd-title">{service.title}</h1>
                <p className="sd-subtitle">{service.description}</p>
                <div className="sd-price-row">
                  <div className="sd-price">{service.price}</div>
                  <Link to="/contacts" className="btn btn-primary btn-lg">
                    Оставить заявку <UilArrowRight size={20} />
                  </Link>
                  <Link to="/contacts" className="btn btn-outline btn-lg">
                    Рассчитать стоимость
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <div className="sd-content">
          {/* Main */}
          <div className="sd-main">
            {/* Features */}
            <section className="sd-section">
              <h2 className="sd-section-title">Что включено в услугу</h2>
              <div className="sd-features-grid">
                {service.features.map((f, i) => (
                  <div key={i} className="sd-feature">
                    <UilCheck size={20} className="sd-check" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Specs */}
            {techSpecs.length > 0 && (
              <section className="sd-section">
                <h2 className="sd-section-title">Технические характеристики</h2>
                <div className="sd-specs-table">
                  {techSpecs.map((s, i) => (
                    <div key={i} className="sd-spec-row">
                      <div className="sd-spec-label">{s.label}</div>
                      <div className="sd-spec-value">{s.value}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ */}
            {faqs.length > 0 && (
              <section className="sd-section">
                <h2 className="sd-section-title">Часто задаваемые вопросы</h2>
                <div className="sd-faqs">
                  {faqs.map((faq, i) => (
                    <FAQItem key={i} q={faq.q} a={faq.a} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="sd-sidebar">
            {/* Quick CTA */}
            <div className="sd-cta-card">
              <h3 className="sd-cta-title">Готовы начать?</h3>
              <p className="sd-cta-desc">Оставьте заявку и получите персональное предложение в течение 1 часа.</p>
              <Link to="/contacts" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Оставить заявку
                <UilArrowRight size={18} />
              </Link>
              <Link to="/contacts" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>
                Заказать звонок
              </Link>
              <div className="sd-cta-note">
                ✓ Ответим в течение 15 минут<br />
                ✓ Бесплатная консультация<br />
                ✓ Без скрытых платежей
              </div>
            </div>

            {/* Next Service */}
            <div className="sd-next-service">
              <div className="sd-ns-label">Также может быть интересно:</div>
              <Link to={`/services/${nextService.id}`} className="sd-ns-card">
                <div className="sd-ns-title">{nextService.title}</div>
                <div className="sd-ns-price">{nextService.price}</div>
                <UilArrowRight size={18} style={{ color: 'var(--red)', flexShrink: 0 }} />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <ContactForm compact />
    </div>
  );
};

export default ServiceDetailPage;
