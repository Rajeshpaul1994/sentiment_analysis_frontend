import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, BookOpen } from 'lucide-react';
import './Documentation.css';
import './Dashboard.css';

const Documentation = ({ user, onLogout }) => {
  return (
    <div className="dashboard-layout">
      <nav className="navbar">
        <div className="nav-brand">
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
          </svg>
          <Link to="/dashboard" className="brand-link">EchoScan</Link>
        </div>
        <div className="nav-actions">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          {user && user.avatar && (
            <img src={user.avatar} alt={user.name || "User"} className="nav-avatar" title={`Logged in as ${user.name}`} />
          )}
          <button onClick={onLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="main-content flex-center">
        <div className="doc-container">
          <div className="doc-header">
            <BookOpen className="doc-icon" />
            <h1>Project Documentation</h1>
          </div>
          
          <section className="doc-section">
            <h2>About EchoScan</h2>
            <p>
              EchoScan is a highly robust full-stack application designed to perform real-time sentiment analysis on Twitter data.
              By leveraging advanced natural language processing (NLTK), it classifies social media pulse continuously,
              safely shielded by secure tokens and a dynamic caching methodology to give analytics without breaking infrastructure endpoints.
            </p>
          </section>

          <section className="doc-section">
            <h2>Core Technology Stack</h2>
            <div className="tech-grid">
              <div className="tech-item">
                <h3>Frontend: React & Vite</h3>
                <p>Engineered using React and Vite for blazing fast hot module replacement and an optimized lightweight production build, styled seamlessly with Framer Motion.</p>
              </div>
              <div className="tech-item">
                <h3>Google OAuth 2.0</h3>
                <p>Security starts at the edge. The system utilizes @react-oauth/google for frontend identity handshakes mathematically verified by the backend.</p>
              </div>
              <div className="tech-item">
                <h3>Backend: Flask & FastAPI</h3>
                <p>The entire endpoint routing layer is built entirely natively, enabling heavily scalable and customizable Python controllers.</p>
              </div>
              <div className="tech-item">
                <h3>Redis Cache</h3>
                <p>Prevents redundant API calls. Stores mathematically complex query payloads directly in memory (for exactly 3 minutes) resulting in instantaneous fallback resolutions.</p>
              </div>
              <div className="tech-item">
                <h3>Rate Limiter Middleware</h3>
                <p>Implements mathematically verified token tracking to ensure users are rigorously soft-capped at 20 queries a day cleanly cutting off malicious attacks immediately with a 429 Error.</p>
              </div>
              <div className="tech-item">
                <h3>MySQL Database</h3>
                <p>Serves as the ultimate source of truth via securely mapped SQLAlchemy tables automatically syncing avatar state and recording accurate UTC rate logs.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Documentation;
