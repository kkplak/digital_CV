import useWindowAccessibility from '../hooks/useWindowAccessibility';
import { useState, useRef } from 'react';
import './CVNewWindow.css';
import cv from '../data/cvNew';

export default function CVNewWindow({ onClose, onMinimize, onMaximize, isMaximized, theme }) {
  const fileName = cv.name + ' · CV';
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 80, y: 60 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);
  const { windowProps, titleProps } = useWindowAccessibility({ windowRef, onClose, isMaximized, setPosition });

  const handleMouseDown = (e) => {
    if (isMaximized || e.target.closest('button')) return;
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isMaximized) return;
    setPosition({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <>
      {isDragging && (
        <div
          className="cvnew-drag-overlay"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        />
      )}
      <div
        ref={windowRef}
        {...windowProps}
        className={`cvnew-window resume-window ${isMaximized ? 'maximized' : ''} ${theme?.windowAppearance || 'dark'}`}
        style={!isMaximized ? { left: `clamp(0px, ${position.x}px, 100vw - var(--resume-width))`, top: `${position.y}px` } : {}}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Title Bar */}
        <div className="cvnew-titlebar" onMouseDown={handleMouseDown}>
          <div className="window-controls">
            <button type="button" aria-label={"Close " + fileName} title="Close" className="control-btn close" onClick={onClose}></button>
            <button type="button" aria-label={"Minimize " + fileName} title="Minimize" className="control-btn minimize" onClick={onMinimize}></button>
            <button type="button" aria-label={(isMaximized ? "Restore size of " : "Maximize ") + fileName} title={isMaximized ? "Restore size" : "Maximize"} className="control-btn maximize" onClick={onMaximize}></button>
          </div>
          <div {...titleProps} className="cvnew-window-title">{fileName}</div>
          <button type="button" className="resume-print" onClick={() => window.print()} aria-label="Print or save CV as PDF" title="Print or save CV as PDF">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h2" />
            </svg>
            <span>Print / PDF</span>
          </button>
        </div>

        <div className="cvnew-content">
          <article className="cvnew-document">
            <header className="cvnew-header">
              <h1>{cv.name}</h1>
              <p className="cvnew-title-line">{cv.title}</p>
              {cv.summary.map(paragraph => (
                <p className="cvnew-summary" key={paragraph}>{paragraph}</p>
              ))}
              <div className="cvnew-contact">
                <span>{cv.contact.location}</span>
                <span>{cv.contact.nationality} citizen · Swiss permit {cv.contact.permit}</span>
                <a href={cv.contact.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
                <a href={cv.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </header>

            <section>
              <h2>Experience</h2>
              {cv.experience_items.map(job => (
                <div className="cvnew-exp-item" key={job.companyFull}>
                  <div className="cvnew-row">
                    <h3>{job.title} <span>· {job.companyFull}</span></h3>
                    <span className="cvnew-period">{job.period}</span>
                  </div>
                  <ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              ))}
            </section>

            <section>
              <h2>Skills</h2>
              <dl className="cvnew-skills">
                {cv.skills.map(skill => (
                  <div key={skill.category}>
                    <dt>{skill.category}</dt>
                    <dd>{skill.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2>Education & training</h2>
              {cv.education.map(edu => (
                <div className="cvnew-row" key={edu.degree}>
                  <p><strong>{edu.degree}</strong> · {edu.institution}</p>
                  <span className="cvnew-period">{edu.period}</span>
                </div>
              ))}
            </section>

            <section>
              <h2>Languages</h2>
              <p>{cv.languages.map(({ language, level }) => `${language} (${level})`).join(' · ')}</p>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
