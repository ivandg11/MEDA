import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import './home.css';
import medaLogo from '../meda.jpeg';

const programs = [
  {
    title: 'MEDA FSP',
    summary: 'Preparación real para aprobar tu examen.',
    items: [
      'Presentación personal',
      'Anamnesis',
      'Explicación diagnóstica y terapéutica',
      'Nota médica y presentación del caso',
      'Farmacología, vocabulario técnico y Abkürzungen',
    ],
  },
  {
    title: 'MEDA Klinik',
    summary: 'Herramientas para sobrevivir y destacar en un hospital alemán.',
    items: [
      'Material hospitalario',
      'Alemán hospitalario coloquial y técnico',
      'Documentación con nota médica',
      'Exploración física',
      'Presentación de caso y farmacología',
    ],
  },
  {
    title: 'MEDA Language',
    summary: 'Alemán médico útil para situaciones reales.',
    items: [
      'Vocabulario para anamnesis',
      'Frases para diagnóstico y tratamiento',
      'Estudios de laboratorio e imagen',
      'Frases de documentación',
      'Exploración física y presentación del caso',
    ],
  },
];

const packages = [
  {
    program: 'MEDA FSP',
    prices: [
      {
        tier: 'Básico',
        monthly: '50 euros',
        quarterly: '-',
        yearly: '550 euros',
      },
      {
        tier: 'Intermedio',
        monthly: '75 euros',
        quarterly: '175 euros',
        yearly: '825 euros',
      },
      {
        tier: 'Avanzado',
        monthly: '100 euros',
        quarterly: '250 euros',
        yearly: '1100 euros',
      },
    ],
  },
  {
    program: 'MEDA Klinik',
    prices: [
      {
        tier: 'Básico',
        monthly: '40 euros',
        quarterly: '-',
        yearly: '440 euros',
      },
      {
        tier: 'Intermedio',
        monthly: '65 euros',
        quarterly: '135 euros',
        yearly: '715 euros',
      },
      {
        tier: 'Avanzado',
        monthly: '75 euros',
        quarterly: '150 euros',
        yearly: '825 euros',
      },
    ],
  },
  {
    program: 'MEDA Language',
    prices: [
      {
        tier: 'Básico',
        monthly: '30 euros',
        quarterly: '-',
        yearly: '330 euros',
      },
      {
        tier: 'Intermedio',
        monthly: '50 euros',
        quarterly: '100 euros',
        yearly: '550 euros',
      },
      {
        tier: 'Avanzado',
        monthly: '65 euros',
        quarterly: '130 euros',
        yearly: '715 euros',
      },
    ],
  },
];

const packageIncludes = {
  Básico: [
    'Material escrito',
    'Guía estructurada por tema',
    'Certificado al concluir',
  ],
  Intermedio: [
    'Material escrito',
    'Test de práctica',
    'Material auditivo',
    'Material PDF anual incluido',
  ],
  Avanzado: [
    'Material escrito',
    'Test de práctica',
    'Material audiovisual',
    'Preparación más completa',
  ],
};

const packageNotes = {
  Básico: 'Para empezar con estructura clara.',
  Intermedio: 'La opción más equilibrada para avanzar con práctica.',
  Avanzado: 'Para una preparación más profunda y completa.',
};

export default function Home() {
  return (
    <div className="meda-root">
      <nav className="meda-nav">
        <div className="meda-logo">
          <img
            src={medaLogo}
            alt="MEDA - Medical Germany Academy"
            className="meda-logo-img"
          />
        </div>
        <div className="meda-nav-links">
          <a href="#programas">Programas</a>
          <a href="#paquetes">Paquetes</a>
          <a href="#resultados">Resultados</a>
          <a href="#contacto">Contacto</a>
          <a className="meda-btn-nav" href="#contacto">
            Comenzar
          </a>
        </div>
      </nav>

      <header className="meda-hero">
        <div className="meda-hero-inner">
          <div className="meda-eyebrow">Medical Germany Academy</div>
          <h1 className="meda-h1 meda-display">
            Tu camino médico a Alemania comienza aquí
          </h1>
          <p className="meda-sub">
            Preparación para FSP, vida hospitalaria y herramientas reales para
            ejercer medicina en Alemania.
          </p>
          <div className="meda-cta-row">
            <a className="meda-btn-primary" href="#programas">
              Comenzar <ArrowRight size={17} />
            </a>
            <a className="meda-btn-outline" href="#paquetes">
              Ver paquetes
            </a>
          </div>
        </div>
        <svg
          className="meda-ekg-hero"
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 L140,45 L165,45 L180,15 L200,75 L220,45 L360,45 L385,45 L400,15 L420,75 L440,45 L580,45 L605,45 L620,15 L640,75 L660,45 L800,45 L825,45 L840,15 L860,75 L880,45 L1020,45 L1045,45 L1060,15 L1080,75 L1100,45 L1200,45"
            fill="none"
            stroke="#17957D"
            strokeWidth="2"
            opacity="0.85"
          />
        </svg>
      </header>

      <section className="meda-quote-section">
        <p className="meda-quote">
          <span className="meda-quote-mark">&ldquo;</span>Creado por médicos que
          entienden el proceso
          <span className="meda-quote-mark">&rdquo;</span>
        </p>
      </section>

      <section className="meda-programs" id="programas">
        <div className="meda-section-head">
          <div className="meda-results-eyebrow meda-mono">Cursos MEDA</div>
          <h2 className="meda-results-title meda-display">Qué ofrece MEDA</h2>
          <p>
            Formación enfocada en comunicación médica, documentación clínica y
            herramientas reales para avanzar con seguridad en Alemania.
          </p>
        </div>
        <div className="meda-program-grid">
          {programs.map((program) => (
            <article className="meda-program-card" key={program.title}>
              <div className="meda-program-topline" />
              <h3 className="meda-display">{program.title}</h3>
              <p>{program.summary}</p>
              <ul>
                {program.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="meda-certificate-note">
          Certificado de participación al concluir el curso.
        </div>
      </section>

      <section className="meda-packages" id="paquetes">
        <div className="meda-section-head">
          <div className="meda-results-eyebrow meda-mono">Precios</div>
          <h2 className="meda-results-title meda-display">Paquetes MEDA</h2>
          <p>
            Elige el programa y nivel que mejor se ajuste a tu proceso. Puedes
            iniciar la compra desde cada paquete.
          </p>
        </div>
        <div className="meda-package-stack">
          {packages.map((pack) => (
            <div className="meda-package-group" key={pack.program}>
              <div className="meda-package-group-head">
                <span className="meda-mono">Paquete</span>
                <h3 className="meda-display">{pack.program}</h3>
              </div>
              <div className="meda-plan-grid">
                {pack.prices.map((price) => {
                  const isFeatured = price.tier === 'Intermedio';
                  const mailSubject = encodeURIComponent(
                    `Quiero comprar ${pack.program} ${price.tier}`,
                  );

                  return (
                    <article
                      className={`meda-plan-card ${isFeatured ? 'featured' : ''}`}
                      key={`${pack.program}-${price.tier}`}
                    >
                      {isFeatured && (
                        <div className="meda-plan-badge meda-mono">
                          Recomendado
                        </div>
                      )}
                      <div className="meda-plan-heading">
                        <h4 className="meda-display">{price.tier}</h4>
                        <p>{packageNotes[price.tier]}</p>
                      </div>
                      <div className="meda-plan-price">
                        <span>Desde</span>
                        <strong>{price.monthly.replace(' euros', '')}</strong>
                        <small>euros / mes</small>
                      </div>
                      <a
                        className={
                          isFeatured
                            ? 'meda-plan-button primary'
                            : 'meda-plan-button'
                        }
                        href={`mailto:contacto@meda-academy.com?subject=${mailSubject}`}
                      >
                        Comprar {price.tier}
                      </a>
                      <div className="meda-plan-periods">
                        <div>
                          <span>Trimestral</span>
                          <strong>{price.quarterly}</strong>
                        </div>
                        <div>
                          <span>Anual</span>
                          <strong>{price.yearly}</strong>
                        </div>
                      </div>
                      <ul className="meda-plan-features">
                        {packageIncludes[price.tier].map((feature) => (
                          <li key={feature}>
                            <CheckCircle2 size={16} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="meda-payment-note">
          <strong>Pago anual:</strong> una sola exhibición, dos pagos con 5% de
          sobreprecio o cinco pagos con 10% de sobreprecio.
        </div>
      </section>

      <section className="meda-results" id="resultados">
        <div className="meda-results-head">
          <div className="meda-results-eyebrow meda-mono">Antes / después</div>
          <h2 className="meda-results-title meda-display">Resultados</h2>
        </div>
        <div className="meda-results-grid">
          <div className="meda-result-card before">
            <div className="meda-result-label meda-mono">Antes</div>
            <svg
              className="meda-ekg-small"
              viewBox="0 0 400 44"
              preserveAspectRatio="none"
            >
              <path
                d="M0,22 L30,22 L38,10 L46,34 L54,22 L120,22 L124,18 L128,26 L132,22 L230,22 L236,8 L242,36 L248,22 L400,22"
                fill="none"
                stroke="#E3A82B"
                strokeWidth="1.6"
                opacity="0.7"
              />
            </svg>
            <ul className="meda-result-list">
              <li>Miedo a la FSP</li>
              <li>Alemán inseguro</li>
              <li>Burocracia confusa</li>
            </ul>
          </div>
          <div className="meda-result-card after">
            <div className="meda-result-label meda-mono">Después</div>
            <svg
              className="meda-ekg-small"
              viewBox="0 0 400 44"
              preserveAspectRatio="none"
            >
              <path
                d="M0,22 L40,22 L48,6 L56,38 L64,22 L140,22 L148,6 L156,38 L164,22 L240,22 L248,6 L256,38 L264,22 L340,22 L348,6 L356,38 L364,22 L400,22"
                fill="none"
                stroke="#17957D"
                strokeWidth="2"
              />
            </svg>
            <ul className="meda-result-list">
              <li>Confianza clínica</li>
              <li>Comunicación médica real</li>
              <li>Preparación estructurada</li>
              <li>Integración hospitalaria</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="meda-final">
        <div className="meda-final-line" />
        <h2 className="meda-display">Alemania necesita médicos preparados</h2>
        <p>Y tú puedes ser uno de ellos</p>
        <a className="meda-btn-primary" href="#contacto">
          Únete a MEDA <ArrowRight size={17} />
        </a>
      </section>

      <footer className="meda-footer" id="contacto">
        <div className="meda-flag-stripe" />
        <div className="meda-footer-inner">
          <div className="meda-footer-contact">
            <Mail size={16} />
            <span>contacto@meda-academy.com</span>
          </div>
          <div className="meda-footer-copy">MEDA · Medical Germany Academy</div>
        </div>
      </footer>
    </div>
  );
}
