import { FlowingImages, ProjectVideo } from './ProjectGallery';

function StorySections({ sections, projectName }) {
  if (!sections.length) return null;
  return (
    <>
      {sections.map(section => (
        <section key={section.heading} className="project-story-section" data-layout={section.layout}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.images?.length > 0 && <FlowingImages images={section.images} projectName={projectName} />}
          {section.videos?.length > 0 && (
            <div className="project-video-grid">
              {section.videos.map(video => (
                <ProjectVideo key={video.url} src={video.url} poster={video.poster} caption={video.caption} projectName={projectName} controls />
              ))}
            </div>
          )}
        </section>
      ))}
    </>
  );
}

export default function ProjectStory({ project, story, images }) {
  const lead = story.lead && <p className="project-lead">{story.lead}</p>;
  const openingSectionCount = story.openingSectionCount ?? 0;
  // Keep the opening phone screens together when they form a sequence.
  const firstLandscapeIndex = images.slice(0, 3).findIndex(image => !image.isVertical);
  const openingCount = story.openingImageCount ??
    (firstLandscapeIndex < 0 ? Math.min(images.length, 3) : Math.max(1, firstLandscapeIndex));
  const openingImages = images.slice(0, openingCount);
  const restImages = images.slice(openingCount);
  return (
    <div className="project-story-flow">
      {project.video?.url && <ProjectVideo src={project.video.url} poster={project.video.poster} caption={project.video.caption} projectName={project.name} />}
      <StorySections sections={story.sections.slice(0, openingSectionCount)} projectName={project.name} />
      {lead}
      <FlowingImages images={openingImages} projectName={project.name} />
      <StorySections sections={story.sections.slice(openingSectionCount)} projectName={project.name} />
      <FlowingImages images={restImages} projectName={project.name} startIndex={openingCount} />
    </div>
  );
}
