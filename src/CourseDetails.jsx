import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from './coursesData';

/**
 * CourseDetails Component
 * Displays the complete information about a selected course.
 * Includes interactive syllabus (accordion toggle) and simulation enrollment button.
 */
function CourseDetails({ userEmail, onLogout }) {
  const { id } = useParams();
  const course = coursesData.find((c) => c.id === id);

  // State to simulate course enrollment
  const [isEnrolled, setIsEnrolled] = useState(false);
  
  // State to track which syllabus module is expanded (accordion effect)
  const [expandedModules, setExpandedModules] = useState({});

  if (!course) {
    return (
      <div className="glass-card details-error-card">
        <h2>Course Not Found</h2>
        <p className="subtitle">The course with ID "{id}" does not exist in our directory.</p>
        <Link to="/" className="btn-primary">Return to Catalog</Link>
      </div>
    );
  }

  const { title, trainer, duration, modulesCount, status, level, rating, studentsCount, gradient, description, syllabus } = course;

  // Toggle syllabus module expansion
  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleEnrollClick = () => {
    setIsEnrolled(true);
  };

  return (
    <div className="glass-card dashboard-card course-details-card">
      {/* Global Header */}
      <header className="dashboard-header">
        <div>
          <Link to="/" className="btn-back">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Back to Courses</span>
          </Link>
        </div>
        <div className="details-header-user">
          <span className="user-indicator">Welcome, <strong>{userEmail.split('@')[0]}</strong></span>
          <button 
            id="logout-btn" 
            onClick={onLogout} 
            className="btn-secondary"
            title="Sign out of your session"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Course Hero Banner */}
      <div className="course-hero-banner" style={{ background: gradient }}>
        <div className="hero-content">
          <div className="course-card-badges">
            <span className="card-badge level-badge">{level}</span>
            <span className={`card-badge status-badge ${status.toLowerCase() === 'published' ? 'status-published' : 'status-draft'}`}>
              {status}
            </span>
          </div>
          <h1 className="course-hero-title">{title}</h1>
          <p className="course-hero-trainer">Led by <span className="trainer-name">{trainer}</span></p>
        </div>
      </div>

      {/* Two-Column Grid Layout */}
      <div className="details-layout-grid">
        {/* Main Content Area (Left Column) */}
        <div className="details-main-content">
          <section className="details-section">
            <h2>Course Overview</h2>
            <p className="course-description-text">{description}</p>
          </section>

          <section className="details-section">
            <h2>Syllabus & Modules</h2>
            <p className="syllabus-instruction">Click on a module to expand/collapse details.</p>
            
            <div className="syllabus-accordion-list">
              {syllabus.map((module, index) => {
                const isExpanded = !!expandedModules[module.id];
                return (
                  <div 
                    key={module.id} 
                    className={`syllabus-module-item ${isExpanded ? 'active' : ''}`}
                    onClick={() => toggleModule(module.id)}
                    id={`module-${module.id}`}
                  >
                    <div className="module-header">
                      <span className="module-index">Module {index + 1}</span>
                      <h4 className="module-title">{module.title}</h4>
                      <span className="module-arrow-icon">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </span>
                    </div>

                    {/* Conditional Rendering of Module Details */}
                    {isExpanded && (
                      <div className="module-body">
                        <p>{module.details}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar Info Area (Right Column) */}
        <div className="details-sidebar">
          <div className="sidebar-stats-card">
            <h3>Course Metrics</h3>
            
            <div className="sidebar-stat-row">
              <span className="stat-label">Duration:</span>
              <span className="stat-value">{duration}</span>
            </div>

            <div className="sidebar-stat-row">
              <span className="stat-label">Total Modules:</span>
              <span className="stat-value">{modulesCount} Modules</span>
            </div>

            <div className="sidebar-stat-row">
              <span className="stat-label">Skill Level:</span>
              <span className="stat-value">{level}</span>
            </div>

            <div className="sidebar-stat-row">
              <span className="stat-label">Rating:</span>
              <span className="stat-value rating-val">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent-pink)" stroke="var(--accent-pink)">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                {rating} / 5.0
              </span>
            </div>

            <div className="sidebar-stat-row">
              <span className="stat-label">Status:</span>
              <span className={`badge ${status.toLowerCase() === 'published' ? 'badge-cyan' : 'badge-purple'}`}>
                {status}
              </span>
            </div>

            <div className="sidebar-stat-row">
              <span className="stat-label">Students Enrolled:</span>
              <span className="stat-value">{status === 'Draft' ? 'Coming Soon' : `${studentsCount.toLocaleString()} Students`}</span>
            </div>

            <hr className="sidebar-divider" />

            {/* Simulated Enrollment Call to Action */}
            {status === 'Draft' ? (
              <button className="btn-enroll btn-disabled" disabled>
                Draft Mode
              </button>
            ) : isEnrolled ? (
              <div className="enrollment-success-message">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Enrolled Successfully!</span>
              </div>
            ) : (
              <button onClick={handleEnrollClick} className="btn-enroll btn-primary-action">
                Enroll in Course
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
