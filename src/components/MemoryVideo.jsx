import { useEffect, useRef, useState } from 'react';

function PlayIcon() {
  return <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>;
}

function PauseIcon() {
  return <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>;
}

export default function MemoryVideo({ media }) {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!video.hasAttribute('src')) video.src = media.url;
      observer.disconnect();
    });

    observer.observe(video);
    return () => observer.disconnect();
  }, [media.url]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (video.paused) {
      if (!video.hasAttribute('src')) video.src = media.url;
      video.play().catch(() => setPaused(true));
    } else {
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="memory-video"
        aria-label={media.caption}
        onPause={() => setPaused(true)}
        onPlay={() => setPaused(false)}
      />
      <button
        type="button"
        className={`memory-toggle ${paused ? 'is-paused' : ''}`}
        aria-label={`${paused ? 'Play' : 'Pause'} video: ${media.caption}`}
        onClick={togglePlayback}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </>
  );
}
