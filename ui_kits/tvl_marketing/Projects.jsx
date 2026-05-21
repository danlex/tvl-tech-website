// Projects.jsx — i18n
const PROJECT_META = [
  {
    id: 'p1',
    illustration: 'assets/proj-funding.svg',
    previewImage: 'assets/proj-funding-preview.png',
    galleryImage: 'assets/proj-funding-full.png',
    stack: ['LLM', 'OCR', 'Vector DB', 'Chatbot'],
  },
  {
    id: 'p2',
    illustration: 'assets/proj-brainactive.svg',
    previewImage: 'assets/proj-brainactive-preview.png',
    galleryImage: 'assets/proj-brainactive-full.png',
    stack: ['Next.js', 'Node.js', 'Azure OpenAI', 'Function Calling'],
  },
  { id: 'p3', illustration: 'assets/proj-license-cloud.svg', stack: ['Cloud Native', 'Microservices', 'Multi-tenant'] },
  { id: 'p4', illustration: 'assets/proj-ebsi.svg', stack: ['Blockchain', 'Smart Contracts', 'Decentralized Identity', 'EU'] },
  { id: 'p5', illustration: 'assets/proj-data-lake.svg', stack: ['Gemini 2.5', 'LangChain', 'LangGraph', 'Google Cloud', 'Data Lake'] },
];

function ProjectGalleryModal({ project, onClose }) {
  const t = window.i18n.t;

  React.useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="tvl-proj-modal" onClick={onClose} role="presentation">
      <div
        className="tvl-proj-modal__body"
        role="dialog"
        aria-modal="true"
        aria-label={t(`pr.${project.id}.title`)}
        onClick={(event) => event.stopPropagation()}>
        <div className="tvl-proj-modal__header">
          <div>
            <div className="tvl-proj-modal__kicker">{t(`pr.${project.id}.sector`)}</div>
            <div className="tvl-proj-modal__title">{t(`pr.${project.id}.title`)}</div>
          </div>

          <button
            type="button"
            className="tvl-proj-modal__close"
            onClick={onClose}
            aria-label={t('pr.preview.close')}>
            ×
          </button>
        </div>

        <div className="tvl-proj-modal__frame">
          <img
            className="tvl-proj-modal__image"
            src={project.galleryImage}
            alt={t(`pr.${project.id}.title`)}
          />
        </div>
      </div>
    </div>
  );
}

function ProjectPreview({ project, hover, onOpen }) {
  const t = window.i18n.t;

  if (!project.previewImage) {
    return (
      <div className={`tvl-proj-static-illus${hover ? ' is-hovered' : ''}`}>
        <img
          src={project.illustration}
          alt=""
          width={320}
          height={228}
          className="tvl-proj-static-illus__image"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="tvl-proj-preview-button"
      onClick={() => onOpen(project)}
      aria-label={`${t('pr.preview.open')}: ${t(`pr.${project.id}.title`)}`}>
      <span className={`tvl-proj-browser${hover ? ' is-hovered' : ''}`}>
        <span className="tvl-proj-browser__topbar">
          <span className="tvl-proj-browser__dots">
            <span className="tvl-proj-browser__dot tvl-proj-browser__dot--red" />
            <span className="tvl-proj-browser__dot tvl-proj-browser__dot--yellow" />
            <span className="tvl-proj-browser__dot tvl-proj-browser__dot--green" />
          </span>
          <span className="tvl-proj-browser__address" />
        </span>
        <span className="tvl-proj-browser__screen">
          <img src={project.previewImage} alt="" loading="lazy" className="tvl-proj-browser__image tvl-proj-browser__image--blur" />
          <img src={project.previewImage} alt="" loading="lazy" className="tvl-proj-browser__image" />
        </span>
      </span>
    </button>
  );
}

function ProjectRow({ project, index, total, onOpenPreview }) {
  const [hover, setHover] = React.useState(false);
  const t = window.i18n.t;

  return (
    <article
      className={`tvl-proj-row${hover ? ' is-hovered' : ''}${index === total - 1 ? ' is-last' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>
      <div className="tvl-proj-illus-wrap">
        <ProjectPreview project={project} hover={hover} onOpen={onOpenPreview} />
        <div className={`tvl-proj-index${hover ? ' is-hovered' : ''}`}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      <div className="tvl-proj-copy">
        <div className="tvl-proj-sector">{t(`pr.${project.id}.sector`)}</div>
        <h3 className="tvl-proj-title">{t(`pr.${project.id}.title`)}</h3>
        <div className="tvl-proj-stack">
          {project.stack.map((item) => (
            <span key={item} className="tvl-proj-pill">{item}</span>
          ))}
        </div>
      </div>

      <div className="tvl-proj-details">
        <div>
          <div className="tvl-proj-label">{t('pr.problema')}</div>
          <p className="tvl-proj-problem">{t(`pr.${project.id}.problem`)}</p>
        </div>
        <div>
          <div className="tvl-proj-label tvl-proj-label--accent">{t('pr.solutia')}</div>
          <p className="tvl-proj-solution">{t(`pr.${project.id}.solution`)}</p>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  window.i18n.useLang();
  const t = window.i18n.t;
  const [activeProject, setActiveProject] = React.useState(null);

  return (
    <section id="proiecte" className="tvl-projects">
      <div className="tvl-projects__inner">
        <header className="tvl-proj-header">
          <div>
            <div className="tvl-projects__kicker">05 · {t('pr.kicker')}</div>
            <h2 className="tvl-section-h2 tvl-projects__title">
              {t('pr.title.a')}<br />
              <span className="tvl-projects__title-accent">{t('pr.title.b')}</span>
            </h2>
          </div>
          <p className="tvl-projects__subtitle">
            {t('pr.subtitle')}
          </p>
        </header>

        <div>
          {PROJECT_META.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <ProjectRow
                project={project}
                index={index}
                total={PROJECT_META.length}
                onOpenPreview={setActiveProject}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectGalleryModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

window.Projects = Projects;
