import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './DSNavigator.css';

const ALL_DATA_STRUCTURES = [
  { path: '/arrays', name: 'Array' },
  { path: '/linked-list', name: 'Linked List' },
  { path: '/stack', name: 'Stack' },
  { path: '/queue', name: 'Queue' },
  { path: '/tree', name: 'Tree' },
  { path: '/graph', name: 'Graph' },
];

export default function DSNavigator({ sections, title = 'ON THIS PAGE' }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 85; // Fixed navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="ds-navigator-card" aria-label="Data Structure Navigation">
      {/* Quick Data Structure Switcher */}
      <div className="ds-nav-ds-switcher">
        <span className="ds-nav-ds-title">SWITCH TOPIC</span>
        <div className="ds-nav-ds-chips">
          {ALL_DATA_STRUCTURES.map((ds) => {
            const isCurrent = location.pathname === ds.path;
            return (
              <Link
                key={ds.path}
                to={ds.path}
                className={`ds-nav-ds-chip ${isCurrent ? 'current' : ''}`}
              >
                {ds.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="ds-nav-divider"></div>

      {/* In-Page Navigation Header */}
      <div className="ds-nav-header">
        <span className="ds-nav-pulse-dot"></span>
        <span className="ds-nav-title">{title}</span>
      </div>

      {/* In-Page Navigation Section Links */}
      <div className="ds-nav-list">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              className={`ds-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => scrollTo(section.id)}
              type="button"
            >
              <span className="ds-nav-indicator"></span>
              <span className="ds-nav-icon">{section.icon}</span>
              <span className="ds-nav-label">{section.label}</span>
              {section.badge && (
                <span className="ds-nav-badge">{section.badge}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="ds-nav-footer">
        <button
          className="ds-nav-back-top-btn"
          onClick={scrollToTop}
          type="button"
          title="Scroll back to top"
        >
          <span className="arrow-up">↑</span> Back to Top
        </button>
      </div>
    </nav>
  );
}
