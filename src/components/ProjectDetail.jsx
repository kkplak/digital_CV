import { useRef, useLayoutEffect } from 'react';
import './ProjectDetail.css';
import { ProjectImage } from './ProjectGallery';
import ProjectStory from './ProjectStory';
import { getProjectStory } from '../data/projectStories';

// Maps a tech/tool name to a syntax-highlight-style colour tone for the code panel.
const TECH_TONES = [
  [/typescript|\bts\b/i, 'blue'],
  [/javascript|\bjs\b|json/i, 'yellow'],
  [/react|vue|angular/i, 'cyan'],
  [/vite|webpack|rollup|esbuild|pnpm|npm/i, 'purple'],
  [/html/i, 'orange'],
  [/css|sass|scss/i, 'pink'],
  [/git|jira/i, 'red'],
];
const getTechTone = (name) => TECH_TONES.find(([pattern]) => pattern.test(name))?.[1] || 'green';

function collectArtworkSources(links, images, video, windowTheme, headerSource, sections) {
  const sources = new Map();
  const addSource = (url, label, credit, usage) => {
    const key = url || credit;
    if (!key) return;
    const entry = sources.get(key) || { url, label, credit, uses: [] };
    if (!entry.credit && credit) entry.credit = credit;
    if (usage && !entry.uses.includes(usage)) entry.uses.push(usage);
    sources.set(key, entry);
  };

  links.forEach(link => addSource(link.url, link.label?.trim() || link.url));
  images.forEach((image, index) => {
    if (image.sourceUrl || image.credit) addSource(image.sourceUrl, image.sourceLabel || 'Artwork source', image.credit, `Gallery image ${index + 1}`);
  });
  for (const section of sections) {
    for (const image of section.images || []) {
      addSource(image.sourceUrl, image.sourceLabel || 'Artwork source', image.credit, section.heading);
    }
  }
  if (video?.sourceUrl || video?.credit) addSource(video.sourceUrl, video.sourceLabel || 'Video source', video.credit, 'Project video');
  if (windowTheme && headerSource) addSource(headerSource, 'Header artwork source', windowTheme.credit, 'Header artwork');
  return [...sources.values()];
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={direction === 'right' ? 'm6 3.5 4.5 4.5L6 12.5' : 'm10 3.5-4.5 4.5 4.5 4.5'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectDetail({ project, navigation, onBrowse, onNavigate, theme }) {
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  useLayoutEffect(() => {
    contentRef.current.scrollTop = 0;
    headingRef.current.focus({ preventScroll: true });
  }, [project.name]);
  const techStackItems = Array.isArray(project.techStack) ? [...new Set(project.techStack)] : [];
  const focusAreas = Array.isArray(project.focusAreas) ? project.focusAreas : [];
  const images = Array.isArray(project.images) ? project.images.filter(image => image.url) : [];
  const links = Array.isArray(project.links) ? project.links.filter(link => link.url) : [];
  const story = getProjectStory(project);
  const windowTheme = project.windowTheme;
  const headerArtwork = windowTheme?.image || (windowTheme && (images[0]?.url || project.iconImage));
  const headerSource = windowTheme?.sourceUrl || images[0]?.sourceUrl || headerArtwork;
  const usefulLinks = links.filter(link => !link.attributionOnly);
  const artworkSources = collectArtworkSources(links.filter(link => link.attributionOnly), images, project.video, windowTheme, headerSource, story.sections);
  const themeStyle = {
    ...(windowTheme && {
      '--project-brand-light': windowTheme.accent,
      '--project-brand-dark': windowTheme.accentDark || windowTheme.accent,
      '--project-header-art': headerArtwork ? `url(${JSON.stringify(headerArtwork)})` : 'none',
      '--project-header-art-position': windowTheme.position || 'center',
    }),
  };

  const getProjectType = () => {
    if (project.projectType) return project.projectType;

    const searchableText = [project.name, project.description, project.details, project.role]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    if (searchableText.includes('happy meal') || searchableText.includes("mcdonald's")) {
      return "Happy Meal McDonald's Mobile Game";
    }

    if (searchableText.includes('film') || searchableText.includes('short film')) {
      return 'Short Film Project';
    }

    if (searchableText.includes('quality assurance') || searchableText.includes('qa')) {
      return 'Game QA Project';
    }

    if (searchableText.includes('website') || searchableText.includes('web')) {
      return project.category === 'personal' ? 'Personal Website Project' : 'Company Website';
    }

    if (searchableText.includes('game') || searchableText.includes('webgl') || searchableText.includes('shader')) {
      return project.category === 'personal' ? 'Personal Game Project' : 'Interactive Game Project';
    }

    return project.category === 'personal' ? 'Personal Project' : 'Digital Project';
  };

  return (
    <div
      className={`project-detail${windowTheme ? ' has-project-theme' : ''} ${theme?.windowAppearance || 'dark'}`}
      style={themeStyle}
    >
      {navigation && (
        <nav className="project-browse-nav" aria-label="Project navigation">
          <button type="button" className="project-browse-back" onClick={onBrowse}>
            <Chevron direction="left" />
            Projects
          </button>
          <div className="project-browse-sequence">
            <span className="project-browse-position">{navigation.position} of {navigation.total}</span>
            <div className="project-browse-arrows">
              <button
                type="button"
                aria-label="Previous project"
                disabled={!navigation.previous}
                title={navigation.previous?.name}
                onClick={() => onNavigate(navigation.previous)}
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                disabled={!navigation.next}
                title={navigation.next?.name}
                onClick={() => onNavigate(navigation.next)}
              >
                <Chevron direction="right" />
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="project-detail-content" ref={contentRef}>
        <article className={`project-document project-layout-${story.layout}`}>
          <header className="project-header" style={{ '--project-icon-image': project.iconImage ? `url(${JSON.stringify(project.iconImage)})` : 'none' }}>
            <div className="project-identity">
              <div className="project-icon-large" aria-hidden="true">
                <ProjectImage key={`${project.name}-${project.iconImage}`} src={project.iconImage} alt="" loading="eager" fallback={project.icon || project.name.slice(0, 2)} />
              </div>
              <div className="project-info">
                <div className="project-file-meta">
                  <span className="project-type">{getProjectType()}</span>
                  {project.date && (
                    <>
                      <span className="project-meta-divider" aria-hidden="true" />
                      <span className="project-date">{project.date}{project.category === 'personal' && ' · Personal'}{project.status && ` (${project.status})`}</span>
                    </>
                  )}
                </div>
                <h1 className="project-title" ref={headingRef} tabIndex={-1}>{project.name}</h1>
                {project.role && <p className="project-role"><span>My role</span>{project.role.replaceAll(' / ', '\u00a0/ ')}</p>}
              </div>
            </div>
          </header>

          <div className="project-content">
            <ProjectStory key={project.name} project={project} story={story} images={images} />
            {(focusAreas.length > 0 || techStackItems.length > 0 || usefulLinks.length > 0 || artworkSources.length > 0) && <footer className="project-notes">
              {focusAreas.length > 0 && <section className="project-inspector-section project-focus-panel"><h2>Focus areas</h2><ul className="project-focus-list" role="list">{focusAreas.map((area, index) => <li key={`${area}-${index}`}>{area}</li>)}</ul></section>}
              {techStackItems.length > 0 && <section className="project-inspector-section project-tools-panel">
                <h2>Tech & tools</h2>
                <ul className="project-tool-list" role="list">{techStackItems.map(tool => <li key={tool} data-tone={getTechTone(tool)}>{tool}</li>)}</ul>
              </section>}
              {usefulLinks.length > 0 && <section className="project-inspector-section project-links-panel">
                <h2>Useful links</h2>
                <ul className="project-links" aria-label="Useful project links" role="list">
                  {usefulLinks.map(link => <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg className="project-link-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path d="M6.5 3.5H4A1.5 1.5 0 0 0 2.5 5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9 2.5h4.5V7M13 3 7.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="project-link-label">{link.label?.trim() || link.url}</span>
                      <span className="a11y-only"> (opens in a new tab)</span>
                    </a>
                  </li>)}
                </ul>
              </section>}
              {artworkSources.length > 0 && <section className="project-inspector-section project-sources-panel">
                <h2>Artwork credits</h2>
                <ul className="project-source-list" aria-label="Artwork credits and sources" role="list">
                  {artworkSources.map(source => (
                    <li key={source.url || source.credit}>
                      {source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer" className="project-source-link">
                        {source.label}
                        <span className="a11y-only"> (opens in a new tab)</span>
                      </a> : <span>{source.label}</span>}
                      {source.credit && <p className="project-source-credit">{source.credit}</p>}
                      {source.uses.length > 0 && <p className="project-source-uses">{source.uses.join(' · ')}</p>}
                    </li>
                  ))}
                </ul>
              </section>}
            </footer>}
          </div>
        </article>
      </div>
    </div>
  );
}
