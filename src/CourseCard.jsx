import React from 'react';
import { Link } from 'react-router-dom';

/**
 * CourseCard Component
 * Renders a single course item with status, name, trainer, duration, modules count.
 * Links to the course details page.
 */
function CourseCard({ course }) {
  const { id, title, trainer, duration, modulesCount, status, level, rating, gradient } = course;

  return (
    <Link to={`/course/${id}`} className="course-card-wrapper" id={`course-card-${id}`}>
      <div className="course-card">
        {/* Course Card Banner Image representation using a premium CSS gradient */}
        <div className="course-card-banner" style={{ background: gradient }}>
          <div className="course-card-badges">
            <span className="card-badge level-badge">{level}</span>
            <span className={`card-badge status-badge ${status.toLowerCase() === 'published' ? 'status-published' : 'status-draft'}`}>
              {status}
            </span>
          </div>
          {/* Subtle decorative code orb icon for premium feel */}
          <div className="banner-icon-container">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="banner-icon"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        {/* Course Card Details */}
        <div className="course-card-content">
          <div className="course-card-meta-top">
            <span className="course-rating">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent-pink)" stroke="var(--accent-pink)">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              {rating}
            </span>
          </div>

          <h3 className="course-card-title">{title}</h3>
          
          <div className="course-card-trainer">
            <span className="label">Trainer:</span> <span className="value">{trainer}</span>
          </div>

          <hr className="course-card-divider" />

          <div className="course-card-stats">
            <div className="stat-item" title="Course Duration">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>{duration}</span>
            </div>
            
            <div className="stat-item" title="Modules Count">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
              <span>{modulesCount} Modules</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default CourseCard;
