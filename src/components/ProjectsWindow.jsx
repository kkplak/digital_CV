import { useId, useLayoutEffect, useRef, useState } from 'react';
import useWindowAccessibility from '../hooks/useWindowAccessibility';
import { rankedProjects } from '../data/projects';
import ProjectIcon from './ProjectIcon';
import HighlightBadge from './HighlightBadge';
import ProjectDetail from './ProjectDetail';
import './ProjectsWindow.css';

const folders = [
  { id: 'robotics', label: 'Robotics' },
  { id: 'software', label: 'Software' },
  { id: 'design', label: 'Design' },
  { id: 'ai', label: 'Agentic Work' },
  { id: 'other', label: 'Other Work' },
];
const filters = [{ id: 'all', label: 'All' }, ...folders];

function primaryFolder(project) {
  return project.portfolioCategories?.[0] ?? 'other';
}

function getFolders(filter) {
  const all = filter === 'all';
  return folders.filter(folder => all || folder.id === filter).map(folder => ({
    ...folder,
    projects: rankedProjects.filter(item =>
      primaryFolder(item) === folder.id || (!all && item.portfolioCategories?.includes(folder.id))
    ),
  }));
}

function ProjectRow({ project, onOpen }) {
  const titleId = useId();
  const roleId = useId();
  const stackId = useId();
  const yearId = useId();
  const stack = project.listStack ?? (project.techStack ?? project.focusAreas ?? []).slice(0, 3);
  const compactCount = project.techStack ? 3 : 2;
  const years = project.date?.match(/\b\d{4}\b/g) ?? [];

  return (
    <li>
      <button
        type="button"
        className="project-row"
        aria-labelledby={titleId}
        aria-describedby={[roleId, stackId, yearId].join(' ')}
        onClick={event => onOpen(event, project)}
      >
        <ProjectIcon project={project} />
        <span className="project-row-title" id={titleId}>
          {project.name}
          {project.highlight && <HighlightBadge />}
        </span>
        <span className="project-row-role" id={roleId}>{project.role?.replaceAll(' / ', '\u00a0/ ')}</span>
        <span className="project-row-stack" id={stackId}>
          {stack.slice(0, compactCount).join(' · ')}
          {stack.length > compactCount && <span> · {stack.slice(compactCount).join(' · ')}</span>}
        </span>
        <span className="project-row-year" id={yearId} title={project.date}>
          {years.length > 1 && <span>{years[0]}–</span>}{years.at(-1) ?? project.date}
          {project.status && <small className="project-row-status"> ({project.status})</small>}
        </span>
      </button>
    </li>
  );
}

function ProjectFolder({ folder, expanded, onToggle, onOpen }) {
  const headingId = useId();
  const listId = useId();
  return (
    <section className="project-folder" aria-labelledby={headingId}>
      <h2>
        <button
          className="project-folder-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={onToggle}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="m4 2 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="project-folder-icon" aria-hidden="true" />
          <span id={headingId}>{folder.label}</span>
          <span className="project-folder-count">{folder.projects.length}<span className="a11y-only"> projects</span></span>
        </button>
      </h2>
      <ul role="list" id={listId} hidden={!expanded}>
        {expanded && folder.projects.map(item => (
          <ProjectRow key={item.name} project={item} onOpen={onOpen} />
        ))}
      </ul>
    </section>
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
  const [collapsed, setCollapsed] = useState([]);
  const windowRef = useRef(null);
  const resultsRef = useRef(null);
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
        position.row.focus({ preventScroll: true });
      } else {
        resultsRef.current.focus({ preventScroll: true });
      }
      browsePosition.current = null;
    }
    wasViewingProject.current = Boolean(project);
  }, [project]);

  const groups = getFolders(activeCollection);
  const projectCount = groups.reduce((count, group) => count + group.projects.length, 0);

  const toggleFolder = (id) => {
    setCollapsed(ids => ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]);
  };

  const selectCollection = (id) => {
    setActiveCollection(id);
    setCollapsed([]);
    resultsRef.current.scrollTop = 0;
  };

  const openProject = (event, item) => {
    browsePosition.current = { row: event.currentTarget, scrollTop: resultsRef.current.scrollTop };
    const order = groups.flatMap(group => collapsed.includes(group.id) ? [] : group.projects);
    onProjectClick(item, order);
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
              {filters.map(item => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === activeCollection}
                  aria-controls={resultsId}
                  onClick={() => selectCollection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <select
              className="projects-picker"
              aria-label="Project collection"
              aria-controls={resultsId}
              value={activeCollection}
              onChange={event => selectCollection(event.target.value)}
            >
              {filters.map(item => (
                <option key={item.id} value={item.id}>
                  {item.id === 'all' ? 'All categories' : item.label}
                </option>
              ))}
            </select>
            <p className="projects-result-count" role="status">
              {projectCount} {projectCount === 1 ? 'project' : 'projects'}
            </p>
          </div>

          <section className="projects-section" tabIndex={-1} ref={resultsRef} id={resultsId} aria-label="Project results">
            <div className="projects-columns" aria-hidden="true">
              <span>Project</span>
              <span>Tech &amp; tools</span>
              <span>Year</span>
            </div>
            {groups.map(group => (
              <ProjectFolder
                key={group.id}
                folder={group}
                expanded={!collapsed.includes(group.id)}
                onToggle={() => toggleFolder(group.id)}
                onOpen={openProject}
              />
            ))}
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
