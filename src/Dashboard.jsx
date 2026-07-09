import React, { useState } from 'react';
import { coursesData } from './coursesData';
import CourseCard from './CourseCard';

/**
 * Dashboard Component
 * Displays the courses catalog, featuring full-text search by course name,
 * status filters (All, Published, Draft), and the course card grid.
 */
function Dashboard({ userEmail, onLogout }) {
  const username = userEmail.split('@')[0];

  // States for search filter and status filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // 'All' | 'Published' | 'Draft'

  // Handler for clearing the search bar
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  // Filter logic based on search query and status filter
  const filteredCourses = coursesData.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || course.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="glass-card dashboard-card course-directory-card">
      {/* Dashboard Top Header */}
      <header className="dashboard-header">
        <div>
          <h1 id="dashboard-welcome-heading" className="dashboard-title">
            Course Directory
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            Logged in as: <span style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>{userEmail}</span>
          </p>
        </div>
        <button 
          id="logout-btn" 
          onClick={onLogout} 
          className="btn-secondary"
          title="Sign out of your session"
        >
          Logout
        </button>
      </header>

      {/* Search & Filter Controls Section */}
      <section className="search-filter-controls">
        {/* Search Bar Input */}
        <div className="search-bar-container">
          <svg
            className="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            id="course-search-input"
            type="text"
            placeholder="Search courses by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              onClick={handleClearSearch} 
              className="btn-clear-search" 
              title="Clear search"
              type="button"
            >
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
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>

        {/* Status Filters (All / Published / Draft) */}
        <div className="status-filters-container">
          {['All', 'Published', 'Draft'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
              id={`filter-btn-${status.toLowerCase()}`}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      {/* Courses Grid View / Conditional rendering for empty state */}
      {filteredCourses.length > 0 ? (
        <section className="courses-grid" id="courses-grid-section">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </section>
      ) : (
        <section className="no-courses-found">
          <div className="empty-icon-wrapper">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent-pink)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3>No Courses Found</h3>
          <p className="subtitle">
            We couldn't find any courses matching "{searchQuery}" under the "{statusFilter}" status filter.
          </p>
          {(searchQuery || statusFilter !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('All');
              }}
              className="btn-primary"
            >
              Reset Filters
            </button>
          )}
        </section>
      )}

      {/* Footer Content */}
      <footer style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
        Interactive demo workspace utilizing React Router, Props, stateful Hooks, dynamic iteration patterns, and conditional views.
      </footer>
    </div>
  );
}

export default Dashboard;
