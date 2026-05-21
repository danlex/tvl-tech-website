// Services.jsx — Three services (AI · Blockchain · Custom Software), each with capabilities
function Services() {
  const [lang] = window.i18n.useLang();
  const t = window.i18n.t;

  const services = [
    { id: 'ai', n: '01', Glyph: GlyphAI },
    { id: 'bc', n: '02', Glyph: GlyphBC },
    { id: 'cs', n: '03', Glyph: GlyphCS },
  ].map((s) => ({
    ...s,
    title: t(`srv.${s.id}.title`),
    intro: t(`srv.${s.id}.intro`),
    capabilities: [1, 2, 3, 4, 5].map((i) => ({
      title: t(`srv.${s.id}.c${i}.title`),
      body: t(`srv.${s.id}.c${i}.body`),
    })),
  }));

  return (
    <section id="servicii" style={{
      background: '#000',
      color: '#fff',
      padding: '120px 48px',
      borderTop: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <Reveal>
          <header className="tvl-srv-header" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            alignItems: 'end',
            marginBottom: 96,
          }}>
            <div>
              <div style={{
                fontFamily: 'Open Sans, sans-serif',
                fontSize: 12, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.32em',
                color: '#FF4931',
                marginBottom: 24,
              }}>04 · {t('srv.kicker')}</div>
              <h2 className="tvl-section-h2" style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 'clamp(48px, 7vw, 96px)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.015em',
                textTransform: 'uppercase',
                margin: 0,
                textWrap: 'balance',
              }}>
                {t('srv.title.a')} {t('srv.title.b')}<span style={{ color: '#FF4931' }}>{t('srv.title.c')}</span>
              </h2>
            </div>
            <p style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 18, lineHeight: 1.6,
              color: '#C9C7C2',
              margin: 0,
              paddingBottom: 8,
              textWrap: 'pretty',
            }}>{t('srv.subtitle')}</p>
          </header>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 96 }}>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <ServiceBlock service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceBlock({ service }) {
  return (
    <div className="tvl-srv-block" style={{
      borderTop: '1px solid rgba(255,255,255,0.15)',
      paddingTop: 56,
    }}>
      <div className="tvl-srv-block-header" style={{
        display: 'grid',
        gridTemplateColumns: '140px 1fr 1.2fr',
        gap: 48,
        alignItems: 'flex-start',
        marginBottom: 56,
      }}>
        <div className="tvl-srv-num-col" style={{
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          <service.Glyph />
          <div className="tvl-srv-num" style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: 'clamp(56px, 6vw, 96px)',
            fontWeight: 700,
            lineHeight: 0.9,
            color: '#FF4931',
            letterSpacing: '-0.02em',
            fontVariantNumeric: 'tabular-nums',
            userSelect: 'none',
          }}>{service.n}</div>
        </div>
        <h3 className="tvl-srv-title" style={{
          fontFamily: "'Open Sans', sans-serif",
          fontSize: 'clamp(32px, 4vw, 56px)',
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: '-0.01em',
          textTransform: 'uppercase',
          margin: 0,
          color: '#fff',
          textWrap: 'balance',
          paddingTop: 8,
        }}>{service.title}</h3>
        <p className="tvl-srv-intro" style={{
          fontFamily: 'Open Sans, sans-serif',
          fontSize: 17, lineHeight: 1.6,
          color: '#C9C7C2',
          margin: 0,
          textWrap: 'pretty',
          paddingTop: 14,
        }}>{service.intro}</p>
      </div>

      <div className="tvl-srv-cards" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 1,
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {service.capabilities.map((c, i) => (
          <CapabilityCard key={i} {...c} />
        ))}
      </div>
    </div>
  );
}

function CapabilityCard({ title, body }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      className="tvl-srv-card"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? 'rgba(255,73,49,0.05)' : '#000',
        padding: '32px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        transition: 'background 220ms',
        minHeight: 240,
      }}
    >
      <div style={{
        width: hover ? 56 : 32,
        height: 2,
        background: hover ? '#FF4931' : 'rgba(255,255,255,0.4)',
        marginBottom: 8,
        transition: 'background 220ms, width 220ms cubic-bezier(.22,1,.36,1)',
      }} />
      <h4 style={{
        fontFamily: "'Open Sans', sans-serif",
        fontSize: 18,
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.005em',
        margin: 0,
        color: '#fff',
        textWrap: 'balance',
      }}>{title}</h4>
      <p style={{
        fontFamily: 'Open Sans, sans-serif',
        fontSize: 14, lineHeight: 1.6,
        color: '#C9C7C2',
        margin: 0,
        textWrap: 'pretty',
      }}>{body}</p>
    </div>
  );
}

function GlyphAI() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" style={{ display: 'block' }}>
      <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" fill="none">
        <line x1="14" y1="10" x2="42" y2="10" />
        <line x1="14" y1="10" x2="42" y2="28" />
        <line x1="14" y1="10" x2="42" y2="46" />
        <line x1="14" y1="28" x2="42" y2="10" />
        <line x1="14" y1="28" x2="42" y2="28" />
        <line x1="14" y1="28" x2="42" y2="46" />
        <line x1="14" y1="46" x2="42" y2="10" />
        <line x1="14" y1="46" x2="42" y2="28" />
        <line x1="14" y1="46" x2="42" y2="46" />
      </g>
      <rect x="10" y="6"  width="8" height="8" fill="rgba(255,255,255,0.85)" />
      <rect x="10" y="24" width="8" height="8" fill="rgba(255,255,255,0.85)" />
      <rect x="10" y="42" width="8" height="8" fill="rgba(255,255,255,0.85)" />
      <rect x="38" y="6"  width="8" height="8" fill="rgba(255,255,255,0.4)" />
      <rect x="38" y="24" width="8" height="8" fill="#FF4931" />
      <rect x="38" y="42" width="8" height="8" fill="rgba(255,255,255,0.4)" />
    </svg>
  );
}

function GlyphBC() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" style={{ display: 'block' }}>
      <rect x="4"  y="4"  width="14" height="14" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      <rect x="21" y="21" width="14" height="14" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      <rect x="38" y="38" width="14" height="14" fill="#FF4931" />
      <rect x="16" y="16" width="6"  height="6"  fill="rgba(255,255,255,0.55)" />
      <rect x="33" y="33" width="6"  height="6"  fill="rgba(255,255,255,0.55)" />
    </svg>
  );
}

function GlyphCS() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" style={{ display: 'block' }}>
      <rect x="4"  y="8"  width="48" height="8" fill="rgba(255,255,255,0.85)" />
      <rect x="4"  y="22" width="48" height="8" fill="rgba(255,255,255,0.45)" />
      <rect x="4"  y="36" width="48" height="8" fill="#FF4931" />
      <rect x="4"  y="48" width="32" height="2" fill="rgba(255,255,255,0.20)" />
    </svg>
  );
}

window.Services = Services;
