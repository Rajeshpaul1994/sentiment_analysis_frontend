import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LogOut, Loader2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './Dashboard.css';

const MOCK_RESPONSE = {
  "topic": "Layoffs 2026",
  "count": 10,
  "data": [
    {
      "tweet_id": "2041153452131402036",
      "author": "Nandkishor",
      "avatar": "https://pbs.twimg.com/profile_images/1969768017837035520/hwfjmiiP_normal.jpg",
      "text": "🚨 2026 Job Market Is Brutal...",
      "sentiment": "positive",
      "score": { "neg": 0.095, "neu": 0.772, "pos": 0.133, "compound": 0.8136 }
    },
    {
      "tweet_id": "2039048791928537354",
      "author": "Ruben",
      "avatar": "https://pbs.twimg.com/profile_images/2028166352704540672/p9vRZh5r_normal.jpg",
      "text": "🚨 Oracle just announced 30,000 layoffs. The biggest single tech layoff in the last 12 months",
      "sentiment": "positive",
      "score": { "neg": 0.043, "neu": 0.896, "pos": 0.062, "compound": 0.0772 }
    },
    {
      "tweet_id": "2041394441660039244",
      "author": "Blind",
      "avatar": "https://pbs.twimg.com/profile_images/1268903143212900355/psAgT4Tr_normal.png",
      "text": "Rumour: Amazon 2026 May layoffs to come 👀👀",
      "sentiment": "positive",
      "score": { "neg": 0, "neu": 0.805, "pos": 0.195, "compound": 0.1779 }
    },
    {
      "tweet_id": "2041503529462829095",
      "author": "JNS",
      "avatar": "https://pbs.twimg.com/profile_images/2039104673060179968/Oz_Ghsgh_normal.jpg",
      "text": "🚨 TECH LAYOFFS IN 2026 🚨 Amazon: 16,000...",
      "sentiment": "negative",
      "score": { "neg": 0.118, "neu": 0.855, "pos": 0.027, "compound": -0.6808 }
    }
  ]
};

const Dashboard = ({ user, onLogout }) => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  
  // Table state enhancements
  const [expandedTweets, setExpandedTweets] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const itemsPerPage = 6;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      setExpandedTweets({});
      setCurrentPage(1);
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      // Attempt real API call
      const response = await axios.get(`${apiUrl}/tweets/sentiment`, {
        params: { topic },
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setResults(response.data);
    } catch (err) {
      if (err.response?.status === 429) {
        toast.error('daily limit over');
        setLoading(false);
        return;
      }
      console.warn("API Error, falling back to MOCK data.", err);
      // Fallback for demonstration
      setTimeout(() => {
        // Deep copy to allow modification, and override topic
        const mockData = JSON.parse(JSON.stringify(MOCK_RESPONSE));
        mockData.topic = topic;
        setResults(mockData);
        setLoading(false);
      }, 1000);
      return; 
    }
    setLoading(false);
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 'sentiment-positive';
      case 'negative': return 'sentiment-negative';
      case 'neutral': return 'sentiment-neutral';
      default: return '';
    }
  };

  // Helper arrays for rendering logic
  const sortedData = (() => {
    if (!results || !results.data) return [];
    let processed = [...results.data];
    if (sortBy === 'compound') {
      processed.sort((a, b) => (b.score?.compound || 0) - (a.score?.compound || 0));
    } else if (sortBy === 'sentiment') {
      const val = { 'positive': 3, 'neutral': 2, 'negative': 1 };
      processed.sort((a, b) => (val[b.sentiment?.toLowerCase()] || 0) - (val[a.sentiment?.toLowerCase()] || 0));
    }
    return processed;
  })();

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleExpand = (id) => {
    setExpandedTweets(prev => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="dashboard-layout">
      <nav className="navbar">
        <div className="nav-brand">
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
          </svg>
          <Link to="/dashboard" style={{textDecoration: 'none', color: 'inherit'}}><span>EchoScan</span></Link>
        </div>
        <div className="nav-actions">
          <Link to="/docs" className="nav-link" style={{color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500'}}>Docs</Link>
          {user && user.avatar && (
            <img src={user.avatar} alt={user.name || "User"} className="nav-avatar" title={`Logged in as ${user.name}`} />
          )}
          <button onClick={onLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="main-content">
        <section className="banner-section">
          <motion.div 
            className="banner-content"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>Analyze Real-time Twitter Sentiment</h1>
            <p>Enter a topic, hashtag, or keyword to instantly gauge public opinion and sentiment trends.</p>
            
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-wrapper">
                <Search className="search-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="e.g., Layoffs 2026..." 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="search-input"
                />
              </div>
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? <Loader2 className="spinner" size={20} /> : <Sparkles size={20} />}
                <span>{loading ? 'Analyzing...' : 'Analyze'}</span>
              </button>
            </form>
          </motion.div>
        </section>

        <section className="results-section">
          <AnimatePresence>
            {results && (
              <motion.div 
                className="results-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="results-header">
                  <h2>Results for <span className="highlight">"{results.topic}"</span></h2>
                  <div className="header-actions">
                    <select 
                      value={sortBy} 
                      onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }} 
                      className="sort-select"
                    >
                      <option value="">Default Order</option>
                      <option value="compound">Highest Score</option>
                      <option value="sentiment">Best Sentiment</option>
                    </select>
                    <span className="badge">Found {results.count} tweets</span>
                  </div>
                </div>

                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Tweet / Text</th>
                        <th>Sentiment</th>
                        <th>Scores (Neg/Neu/Pos/Comp)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedData.map((item, index) => (
                        <motion.tr 
                          key={item.tweet_id || index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="table-row"
                        >
                          <td className="user-cell">
                            <img src={item.avatar} alt={item.author} className="avatar" />
                            <span className="author-name">@{item.author}</span>
                          </td>
                          <td 
                            className="text-cell" 
                            onClick={() => toggleExpand(item.tweet_id || index)}
                            title="Click to read full tweet"
                          >
                            <p className={`tweet-text ${expandedTweets[item.tweet_id || index] ? 'expanded' : ''}`}>
                              {item.text}
                            </p>
                          </td>
                          <td className="sentiment-cell">
                            <span className={`sentiment-badge ${getSentimentColor(item.sentiment)}`}>
                              {item.sentiment}
                            </span>
                          </td>
                          <td className="score-cell">
                            <div className="scores">
                              <span title="Negative">N: {item.score?.neg || 0}</span>
                              <span title="Neutral">U: {item.score?.neu || 0}</span>
                              <span title="Positive">P: {item.score?.pos || 0}</span>
                              <span className="compound" title="Compound">C: {item.score?.compound || 0}</span>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="pagination-controls">
                    <button 
                      className="page-btn" 
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                    >
                      Previous
                    </button>
                    <span className="page-info">Page {currentPage} of {totalPages}</span>
                    <button 
                      className="page-btn" 
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
