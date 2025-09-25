
import React from "react";
import "./login.scss";

const Login = () => {
  return (
    



<div className="main-container"> 



    <div className="background-container"></div>
    
    <div className="container">
        <div className="left-panel">
            <div className="quote-section">A WISE QUOTE</div>
            <div>
                <h1 className="main-heading">
                    Get<br/>
                    <span className="highlight">Everything</span><br/>
                    You Want
                </h1>
                <p className="description">
                    You can get everything you want if you work hard,<br/>
                    trust the process, and stick to the plan.
                </p>
            </div>
        </div>

        <div className="right-panel">
            <div className="logo">
                <div className="logo-icon"></div>
                <span className="logo-text">Cogie</span>
            </div>

            <div>
                <h2 className="welcome-title">Welcome Back</h2>
                <p className="welcome-subtitle">Enter your email and password to access your account</p>

                <form>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-input" placeholder="Enter your email"/>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div className="password-group">
                            <input type="password" className="form-input" placeholder="Enter your password"/>
                            <button type="button" className="password-toggle">👁</button>
                        </div>
                    </div>

                    <div className="form-options">
                        <label className="remember-me">
                            <input type="checkbox"/>
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="forgot-password">Forgot Password</a>
                    </div>

                    <button type="submit" className="sign-in-button">Sign In</button>
                </form>

                <button className="google-signin">
                    <svg className="google-icon" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Sign In with Google
                </button>

                <div className="signup-link">
                    Don't have an account? <a href="#">Sign Up</a>
                </div>
            </div>
        </div>
    </div>




</div>



  );
};

export default Login;




