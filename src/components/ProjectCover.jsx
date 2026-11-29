import { ProjectImage } from './ProjectGallery';
import './ProjectCover.css';

function CoverArtwork({ image, crop, fallback }) {
  const artwork = <ProjectImage src={image?.url} className="project-cover-art" fallback={fallback} />;
  if (!crop) return artwork;

  const { x, y, width, height, sourceWidth } = crop;
  return (
    <span className="project-cover-crop" style={{
      '--cover-crop-ratio': width / height,
      '--cover-source-width': `${sourceWidth / width * 100}%`,
      '--cover-source-left': `${-x / width * 100}%`,
      '--cover-source-top': `${-y / width * 100}%`,
    }}>
      <span className="project-cover-crop-area">{artwork}</span>
    </span>
  );
}

export default function ProjectCover({ project }) {
  const cover = project.cardCover;
  const image = cover?.image ??
    (cover?.useIcon ? { url: project.iconImage } : project.images?.[cover?.imageIndex ?? 0]);
  const artwork = (
    <CoverArtwork
      image={image}
      crop={cover?.crop ?? image?.crop}
      fallback={project.icon || project.name.slice(0, 2)}
    />
  );

  return (
    <span className="project-card-preview" data-layout={cover?.layout} style={cover && {
      '--cover-base': cover.base,
      '--cover-glow': cover.glow,
      '--cover-ratio': cover.ratio,
    }}>
      {cover?.layout === 'phone' ? (
        <span className="project-cover-phone">
          <span className="project-cover-screen">{artwork}</span>
        </span>
      ) : artwork}
    </span>
  );
}
