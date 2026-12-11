// About.jsx — i18n
function About() {
  const [lang] = window.i18n.useLang();
  const t = window.i18n.t;
  const leaders = [
    { id: 'l1', photo: 'assets/alex-dan.jpeg' },
    { id: 'l2', photo: 'assets/vali-bica.jpeg' },
    { id: 'l3', photo: 'assets/liviu-marin.jpeg' },
  ];

  return (
    <section id="despre" style={{
      background: '#F4F2EE',
      color: '#0A0A0A',
      padding: '120px 48px',
      borderTop: '1px solid rgba(0,0,0,0.08)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Section header */}
        <header className="tvl-about-header" style={{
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
            }}>06 · {t('about.kicker')}</div>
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
              {t('about.title.a')} <span style={{ color: '#FF4931' }}>{t('about.title.b')}</span>{t('about.title.c')}
            </h2>
          </div>
          <p style={{
            fontFamily: 'Open Sans, sans-serif',
            fontSize: 18, lineHeight: 1.6,
            color: '#4A4A4A',
            margin: 0, paddingBottom: 8,
            textWrap: 'pretty',
          }}>
            {t('about.subtitle')}
          </p>
        </header>

        {/* Mission row: text + image */}
        <div className="tvl-about-row" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 64,
          alignItems: 'center',
          marginBottom: 96,
          paddingTop: 48,
          borderTop: '1px solid rgba(0,0,0,0.10)',
        }}>
          <div>
            <div style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 11, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.24em',
              color: '#FF4931',
              marginBottom: 20,
            }}>{t('about.mission.kicker')}</div>
            <h3 style={{
              fontFamily: "'Open Sans', sans-serif",
              fontSize: 'clamp(28px, 3.4vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              margin: 0, marginBottom: 24,
              textWrap: 'balance',
              color: '#0A0A0A',
            }}>{t('about.mission.headline')}</h3>
            <p style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 17, lineHeight: 1.65,
              color: '#4A4A4A',
              margin: 0,
              textWrap: 'pretty',
            }}>{t('about.mission.body')}</p>
          </div>
          <div className="tvl-about-photo" style={{
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.12)',
          }}>
            <img src="assets/team-1.jpg" alt={t('about.mission.headline')} loading="lazy" style={{
              display: 'block', width: '100%', height: '100%', objectFit: 'cover',
            }} />
          </div>
        </div>

        {/* Goal row: image + text (reversed) */}
        <div className="tvl-about-row tvl-about-row--reverse" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 64,
          alignItems: 'center',
          marginBottom: 120,
          paddingTop: 48,
          borderTop: '1px solid rgba(0,0,0,0.10)',
        }}>
          <div className="tvl-about-photo" style={{
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.12)',
            order: 1,
          }}>
            <img src="assets/team-2.jpg" alt={t('about.goal.headline')} loading="lazy" style={{
              display: 'block', width: '100%', height: '100%', objectFit: 'cover',
            }} />
          </div>
          <div style={{ order: 2 }}>
            <div style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 11, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.24em',
              color: '#FF4931',
              marginBottom: 20,
            }}>{t('about.goal.kicker')}</div>
            <h3 style={{
              fontFamily: "'Open Sans', sans-serif",
              fontSize: 'clamp(28px, 3.4vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              margin: 0, marginBottom: 24,
              textWrap: 'balance',
              color: '#0A0A0A',
            }}>{t('about.goal.headline')}</h3>
            <p style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 17, lineHeight: 1.65,
              color: '#4A4A4A',
              margin: 0,
              textWrap: 'pretty',
            }}>{t('about.goal.body')}</p>
          </div>
        </div>

        {/* Leadership team */}
        <div style={{
          paddingTop: 56,
          borderTop: '1px solid rgba(0,0,0,0.10)',
        }}>
          <div className="tvl-about-team-header" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            alignItems: 'end',
            marginBottom: 64,
          }}>
            <div>
              <div style={{
                fontFamily: 'Open Sans, sans-serif',
                fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.24em',
                color: '#FF4931',
                marginBottom: 20,
              }}>{t('about.team.kicker')}</div>
              <h3 style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.015em',
                textTransform: 'uppercase',
                margin: 0,
                textWrap: 'balance',
                color: '#0A0A0A',
              }}>
                {t('about.team.title.a')} <span style={{ color: '#FF4931' }}>{t('about.team.title.b')}</span>
              </h3>
            </div>
            <p style={{
              fontFamily: 'Open Sans, sans-serif',
              fontSize: 16, lineHeight: 1.6,
              color: '#4A4A4A',
              margin: 0, paddingBottom: 6,
              textWrap: 'pretty',
            }}>{t('about.team.subtitle')}</p>
          </div>

          <div className="tvl-about-leaders" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
          }}>
            {leaders.map((l, i) => (
              <LeaderCard
                key={l.id}
                photo={l.photo}
                name={t(`about.l${i+1}.name`)}
                role={t(`about.l${i+1}.role`)}
                bio={t(`about.l${i+1}.bio`)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LeaderCard({ photo, name, role, bio }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="tvl-about-leader"
      style={{
        display: 'flex', flexDirection: 'column',
        background: hover ? 'rgba(255,73,49,0.06)' : '#FFFDF9',
        border: '1px solid rgba(0,0,0,0.10)',
        transition: 'background 220ms, border-color 220ms, transform 320ms cubic-bezier(.2,.7,.2,1)',
        borderColor: hover ? 'rgba(255,73,49,0.4)' : 'rgba(0,0,0,0.10)',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{
        width: '100%',
        aspectRatio: '1 / 1',
        overflow: 'hidden',
        background: '#E8E5DF',
      }}>
        <img src={photo} alt={name} loading="lazy" style={{
          display: 'block', width: '100%', height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
          filter: hover ? 'none' : 'grayscale(40%)',
          transition: 'filter 320ms, transform 600ms cubic-bezier(.2,.7,.2,1)',
          transform: hover ? 'scale(1.03)' : 'scale(1)',
        }} />
      </div>
      <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{
          fontFamily: 'Open Sans, sans-serif',
          fontSize: 11, fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.24em',
          color: '#FF4931',
        }}>{role}</div>
        <h4 style={{
          fontFamily: "'Open Sans', sans-serif",
          fontSize: 24, fontWeight: 700,
          lineHeight: 1.15, letterSpacing: '-0.01em',
          margin: 0, color: '#0A0A0A',
        }}>{name}</h4>
        <p style={{
          fontFamily: 'Open Sans, sans-serif',
          fontSize: 15, lineHeight: 1.6,
          color: '#4A4A4A',
          margin: '8px 0 0',
          textWrap: 'pretty',
        }}>{bio}</p>
      </div>
    </article>
  );
}

window.About = About;
