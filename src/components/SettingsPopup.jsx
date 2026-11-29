import useWindowAccessibility from '../hooks/useWindowAccessibility';
import { useState, useRef } from 'react';
import { themes } from '../data/themes';
import './SettingsPopup.css';
// import { holidays } from '../data/holidays'; // Festive themes functionality disabled

export default function SettingsPopup({ 
  onClose, 
  onThemeChange, 
  currentTheme
  // festiveThemesEnabled,
  // onFestiveThemesToggle,
  // onPreviewHoliday
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: window.innerWidth / 2 - 202, y: window.innerHeight / 2 - 350 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);
  const { windowProps, titleProps } = useWindowAccessibility({ windowRef, onClose, setPosition });
  

  const handleMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return;
    
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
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
        className={`settings-popup ${currentTheme?.windowAppearance || 'dark'}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Window Title Bar */}
        <div 
          className="window-titlebar"
          onMouseDown={handleMouseDown}
        >
          <div className="window-controls">
            <button type="button" aria-label={"Close " + 'Settings'} title="Close" className="control-btn close" onClick={onClose}></button>
            <button type="button" aria-label={"Minimize " + 'Settings'} title="Minimize" className="control-btn minimize" onClick={onClose}></button>
            <button type="button" disabled aria-label="Maximize Settings unavailable" className="control-btn maximize"></button>
          </div>
          <div {...titleProps} className="window-title">Settings</div>
          <div className="window-controls-spacer"></div>
        </div>

        {/* Window Content */}
        <div className="window-content">
        {/* User Profile */}
        <div className="settings-section">
          <h4>User Profile</h4>
          <div className="user-profile">
            <div className="user-avatar">
              <img src="/profilowe1.jpeg" alt="Profile" />
            </div>
            <div className="user-info">
              <div className="user-name">Konrad Plak</div>
              <div className="user-role">Admin</div>
            </div>
          </div>
        </div>

        {/* Festive Themes Toggle and Holiday Preview - DISABLED */}
        {/* 
        <div className="settings-section">
          <h4>Festive Themes</h4>
          <div className="festive-toggle">
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={festiveThemesEnabled}
                onChange={(e) => onFestiveThemesToggle(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
            <span className="toggle-label">
              Auto-switch to holiday themes
            </span>
          </div>
          <p className="festive-description">
            Automatically change wallpaper for holidays like Christmas, Halloween, Diwali, and more! 🎉
          </p>
          {isDevMode && (
            <p className="dev-mode-info">
              🔧 Developer mode active - Holiday preview available below
            </p>
          )}
        </div>

        {isDevMode && (
          <div className="settings-section">
            <h4>Preview Holiday Themes</h4>
            <div className="holiday-preview-grid">
              {holidays.map((holiday) => (
                <div
                  key={holiday.id}
                  className="holiday-preview-option"
                  style={{ background: holiday.wallpaper }}
                  onClick={() => onPreviewHoliday(holiday)}
                  title={holiday.name}
                >
                  <div className="holiday-preview-emoji">{holiday.emoji}</div>
                  <div className="holiday-preview-name">{holiday.name}</div>
                  <div className="holiday-preview-date">
                    {holiday.month}/{holiday.day}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        */}

        {/* Theme Selection */}
        <div className="settings-section">
          <h4>Themes</h4>
          <div className="wallpaper-grid">
            {themes.map((theme) => (
              <button type="button"
                key={theme.id}
                className={`wallpaper-option ${currentTheme?.id === theme.id ? 'selected' : ''}`}
                style={{ background: theme.preview, '--theme-accent': theme.colors?.accent }}
                onClick={() => onThemeChange(theme)}
                title={`${theme.name} (${theme.windowAppearance} windows)`}
                aria-label={theme.name}
                aria-pressed={currentTheme?.id === theme.id}
              >
                <span className="wallpaper-name">{theme.name}</span>
                <span className="theme-info" aria-hidden="true">{theme.windowAppearance === 'light' ? '☀️' : '🌙'}</span>
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
