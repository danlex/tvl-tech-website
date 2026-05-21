// Testimonials.jsx — i18n
const { useState: useState_T } = React;

function Testimonials() {
  const [lang] = window.i18n.useLang();
  const t = window.i18n.t;
  const META = [
    { name: 'Andrei Mocanu', company: 'Steelpoint Manufacturing' },
    { name: 'Iulia Păcurar', company: 'Helio Logistics' },
    { name: 'Marek Strzębicki', company: 'Vault0 Custody' },
    { name: 'Sophie Renard', company: 'Atelier Vingt' },
  ];
  const quotes = META.map((m, i) => ({
    quote: t(`tm.q${i+1}.quote`),
    role: t(`tm.q${i+1}.role`),
    name: m.name,
    company: m.company,
  }));

  const [i, setI] = useState_T(0);
  const q = quotes[i];
  const next = () => setI((i + 1) % quotes.length);
  const prev = () => setI((i - 1 + quotes.length) % quotes.length);

  return (
    <section id="testimoniale" style={{
      background: '#000',
      color: '#fff',
      padding: '96px 48px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: -40, left: -40,
        width: 240, height: 240,
        backgroundImage: 'url(../../assets/pattern-grid.svg)',
        backgroundSize: '100px 100px', opacity: 0.10,
      }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div className="tvl-tm-header" style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          gap: 32, flexWrap: 'wrap', marginBottom: 40,
        }}>
          <div>
            <div style={{
              fontFamily: 'Open Sans, sans-serif', fontSize: 12, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.24em',
              color: '#FF4931', marginBottom: 16,
            }}>06 · {t('tm.kicker')}</div>
            <h2 className="tvl-section-h2" style={{
              fontFamily: "'Open Sans', sans-serif",
              fontSize: 'clamp(36px, 5vw, 64px)',
              lineHeight: 0.95,
              textTransform: 'uppercase',
              margin: 0, maxWidth: 880,
              textWrap: 'balance',
            }}>
              {t('tm.title.a')} {t('tm.title.b') ? `${t('tm.title.b')} ` : ''}<span style={{ color: '#FF4931' }}>{t('tm.title.c')}</span>
            </h2>
          </div>
        </div>

        <div className="tvl-tm-card" style={{
          background: '#FF4931',
          padding: 'clamp(32px, 4.5vw, 64px)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', top: 0, right: 0,
            width: 140, height: 140,
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.10) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.10) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
            pointerEvents: 'none',
            maskImage: 'radial-gradient(ellipse at 100% 0%, rgba(0,0,0,1), rgba(0,0,0,0) 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 100% 0%, rgba(0,0,0,1), rgba(0,0,0,0) 70%)',
          }} />

          <div style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: 96, lineHeight: 0.6,
            color: '#000', marginBottom: 16, userSelect: 'none',
          }}>"</div>

          <blockquote className="tvl-tm-quote" style={{
            fontFamily: 'Open Sans, sans-serif',
            fontSize: 'clamp(20px, 2.4vw, 32px)',
            fontWeight: 400, lineHeight: 1.4,
            color: '#fff', margin: 0, maxWidth: 1000,
            textWrap: 'balance',
            position: 'relative',
          }}>{q.quote}</blockquote>

          <div className="tvl-tm-meta" style={{
            marginTop: 32, paddingTop: 24,
            borderTop: '1px solid rgba(0,0,0,0.22)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            gap: 24, flexWrap: 'wrap',
            position: 'relative',
          }}>
            <div>
              <div style={{
                fontFamily: 'Open Sans, sans-serif', fontSize: 16,
                fontWeight: 700, color: '#fff',
              }}>{q.name}</div>
              <div style={{
                fontFamily: 'Open Sans, sans-serif', fontSize: 13,
                color: 'rgba(0,0,0,0.75)',
              }}>{q.role} · {q.company}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 14, fontWeight: 700, letterSpacing: '0.16em',
                color: '#000',
                fontVariantNumeric: 'tabular-nums',
              }}>{String(i + 1).padStart(2,'0')} / {String(quotes.length).padStart(2,'0')}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={prev} aria-label="Previous" style={navBtn}>←</button>
                <button onClick={next} aria-label="Next" style={navBtn}>→</button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
          {quotes.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} aria-label={`Testimonial ${idx + 1}`} style={{
              flex: 1, height: 2, border: 'none', cursor: 'pointer',
              padding: 0,
              background: idx === i ? '#FF4931' : 'rgba(255,255,255,0.18)',
              transition: 'background 200ms',
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}

const navBtn = {
  width: 44, height: 44,
  background: 'transparent', color: '#000',
  border: '1.5px solid #000',
  fontSize: 18, cursor: 'pointer',
  fontFamily: 'Open Sans, sans-serif',
  transition: 'background 180ms, color 180ms',
};

window.Testimonials = Testimonials;
