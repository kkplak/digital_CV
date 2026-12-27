import { ProjectImage } from './ProjectGallery';

// Small local symbols stand in for remote or full-size artwork in the list.
const symbols = {
  accessibility: (
    <>
      <circle cx="20" cy="20" r="15.3" stroke="white" strokeWidth="1.7" fill="none" />
      <circle cx="20" cy="11.5" r="3" />
      <path d="M11 15.5q9 3 18 0m-9 2V23m-4.6 7 4.6-8 4.6 8" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  film: (
    <g fill="none" stroke="white" strokeWidth="1.9">
      <rect x="6" y="9" width="28" height="22" rx="3" />
      <path d="M12 9v22M28 9v22M6 14h6m-6 6h6m-6 6h6m16-12h6m-6 6h6m-6 6h6M18 16l6 4-6 4z" strokeLinejoin="round" />
    </g>
  ),
};

export default function ProjectIcon({ project }) {
  const { symbol, background, inset, position, src } = project.listIcon ?? {};
  return (
    <span className="project-list-icon" aria-hidden="true" style={{ background }}>
      {symbols[symbol] ? (
        <svg viewBox="0 0 40 40" fill="white">{symbols[symbol]}</svg>
      ) : (
        <span className={src ? "project-thumbnail" : undefined} style={{ inset, '--icon-position': position }}>
          <ProjectImage src={src ?? project.iconImage} fallback={project.icon || project.name[0]} />
        </span>
      )}
    </span>
  );
}
