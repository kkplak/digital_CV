import useWindowAccessibility from '../hooks/useWindowAccessibility';
import { useId, useLayoutEffect, useState, useRef } from 'react';
import './ProjectsWindow.css';
import { rankedProjects } from '../data/projects';
import ProjectCover from './ProjectCover';
import HighlightBadge from './HighlightBadge';
import ProjectDetail from './ProjectDetail';

const workCollections = [
  { id: 'engineering', label: 'Engineering', matches: project => project.portfolioCategories?.includes('engineering') },
  { id: 'design', label: 'Design', matches: project => project.portfolioCategories?.includes('design') },
  { id: 'ai', label: 'Agentic Work', matches: project => project.portfolioCategories?.includes('ai') },
];

const collections = [
  { id: 'all', label: 'All' },
  ...workCollections,
  {
    id: 'other',
    label: 'Other Work',
    matches: project => !workCollections.some(collection => collection.matches(project)),
  },
];

function ProjectCard({ project, onClick }) {
  const titleId = useId();
  const metadataId = useId();
  const isPersonal = project.category === 'personal';
  return (
    <button
      type="button"
      className="project-card"
      aria-labelledby={titleId}
      aria-describedby={metadataId}
      onClick={onClick}
    >
      <ProjectCover project={project} />
      <span className="project-card-copy">
        <span className="project-card-title" id={titleId}>
          {project.name}
          {project.highlight && <HighlightBadge />}
        </span>
        <span className="project-card-meta" id={metadataId}>
          <span className="project-card-scope" data-scope={isPersonal ? 'personal' : 'professional'}>
            {isPersonal ? 'Personal' : 'Professional'}
          </span>
          {project.date && <span> · {project.date}</span>}
        </span>
      </span>
    </button>
  );
}

export default function ProjectsWindow({
  onClose, onMinimize, onMaximize, isMaximized, onProjectClick,
  project, navigation, onBrowse, onNavigate, theme,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 64 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [activeCollection, setActiveCollection] = useState('all');
  const windowRef = useRef(null);
  const resultsRef = useRef(null);
  const activeFilterRef = useRef(null);
  const browsePosition = useRef(null);
  const wasViewingProject = useRef(false);
  const resultsId = useId();
  const { windowProps, titleProps } = useWindowAccessibility({
    windowRef, onClose: project ? onBrowse : onClose, isMaximized, setPosition,
  });

  useLayoutEffect(() => {
    if (!project && wasViewingProject.current) {
      const position = browsePosition.current;
      if (position) {
        resultsRef.current.scrollTop = position.scrollTop;
        position.card.focus({ preventScroll: true });
      } else {
        activeFilterRef.current?.focus({ preventScroll: true });
      }
      browsePosition.current = null;
    }
    wasViewingProject.current = Boolean(project);
  }, [project]);

  const collection = collections.find(item => item.id === activeCollection) ?? collections[0];
  const visibleProjects = collection.matches ? rankedProjects.filter(collection.matches) : rankedProjects;

  const openProject = (event, item) => {
    browsePosition.current = { card: event.currentTarget, scrollTop: resultsRef.current.scrollTop };
    onProjectClick(item, visibleProjects);
  };

  const handleMouseDown = (e) => {
    if (isMaximized || e.target.closest('.window-controls')) return;
    
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isMaximized) return;
    
    setPosition({
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <>
      {isDragging && (
        <div 
          className="drag-overlay"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        />
      )}
      <div 
        ref={windowRef}
        {...windowProps}
        className={`projects-window ${isMaximized ? 'maximized' : ''} ${theme?.windowAppearance || 'dark'}`}
        style={!isMaximized ? {
          left: `clamp(0px, ${position.x}px, calc(100vw - var(--projects-width) - 12px))`,
          top: `${position.y}px`
        } : {}}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Window Title Bar */}
        <div 
          className="window-titlebar"
          onMouseDown={handleMouseDown}
        >
          <div className="window-controls">
            <button type="button" aria-label={"Close " + 'Projects'} title="Close" className="control-btn close" onClick={onClose}></button>
            <button type="button" aria-label={"Minimize " + 'Projects'} title="Minimize" className="control-btn minimize" onClick={onMinimize}></button>
            <button type="button" aria-label={(isMaximized ? "Restore size of " : "Maximize ") + 'Projects'} title={isMaximized ? "Restore size" : "Maximize"} className="control-btn maximize" onClick={onMaximize}></button>
          </div>
          <div {...titleProps} className="window-title">
            Projects{project && <span className="a11y-only"> — {project.name}</span>}
          </div>
          <div className="window-controls-spacer"></div>
        </div>

        <div className="window-content projects-list" hidden={Boolean(project)}>
          <div className="projects-toolbar">
            <div className="projects-filters" role="group" aria-label="Project collections">
              {collections.map(item => (
                <button
                  key={item.id}
                  ref={item.id === collection.id ? activeFilterRef : null}
                  type="button"
                  aria-pressed={item.id === collection.id}
                  aria-controls={resultsId}
                  onClick={() => {
                    setActiveCollection(item.id);
                    resultsRef.current.scrollTop = 0;
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <section className="projects-section" ref={resultsRef} id={resultsId} aria-label="Project results">
            <p className="projects-result-count" role="status">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
            </p>
            <div className="projects-grid">
              {visibleProjects.map(item => (
                <ProjectCard
                  key={item.name}
                  project={item}
                  onClick={event => openProject(event, item)}
                />
              ))}
            </div>
          </section>
        </div>
        {project && <ProjectDetail
          project={project}
          navigation={navigation}
          onBrowse={onBrowse}
          onNavigate={onNavigate}
          theme={theme}
        />}
      </div>
    </>
  );
}
