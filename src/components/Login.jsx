import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { motion } from 'framer-motion';
import './Login.css';

const Login = ({ onLogin }) => {
  const handleSuccess = async (credentialResponse) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      // Send Google token to our backend for verification
      const res = await axios.post(`${apiUrl}/auth/google`, {
        token: credentialResponse.credential
      });
      // The backend yields its own token and user
      onLogin(res.data.token, res.data.user);
    } catch (err) {
      console.error('Backend Login Verification Failed', err);
    }
  };

  const handleError = () => {
    console.error('Login Failed');
  };

  return (
    <div className="login-container">
      <div className="login-background"></div>
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="login-header">
          <motion.div 
            className="icon-container"
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="twitter-icon">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
            </svg>
          </motion.div>
          <h1>EchoScan</h1>
          <p>Real-time Twitter Sentiment Analysis</p>
        </div>
        
        <div className="login-body">
          <p className="login-instruction">Sign in to uncover insights</p>
          <div className="google-btn-wrapper">
             <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                shape="rectangular"
                theme="filled_blue"
                size="large"
             />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
