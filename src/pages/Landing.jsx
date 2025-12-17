import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
    return (
        <div className="landing-page">
            <section className="hero-section">
                <div className="container hero-content animate-fade-in">
                    <h1 className="hero-title">
                        <span className="text-gradient">Ultimate Performance</span> <br />
                        For Your Battle Station
                    </h1>
                    <p className="hero-subtitle">
                        Premium components for gamers, creators, and professionals.
                        Build your dream machine with the latest tech.
                    </p>
                    <div className="hero-actions">
                        <Link to="/catalog" className="btn btn-primary btn-lg">Shop Now</Link>
                        <Link to="/register" className="btn btn-secondary btn-lg">Join Club</Link>
                    </div>
                </div>
            </section>

            <section className="features-section container">
                <div className="feature-card">
                    <div className="feature-icon">🚀</div>
                    <h3>Top Tier Speed</h3>
                    <p>Latest gen processors and GPUs.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🛡️</div>
                    <h3>Secure & Safe</h3>
                    <p>Verified parts with full warranty.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">⚡</div>
                    <h3>Fast Delivery</h3>
                    <p>Same day shipping on orders before 2PM.</p>
                </div>
            </section>
        </div>
    );
};

export default Landing;
