

import '../css/Hero.css';
import heroImage from '../assets/images/hero.png';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-badge">
                <span className="badge-dot" />
                AI-Powered Content Engine
            </div>

            <h1 className="hero-title">
                Generate <span className="text-gradient">Marketplace-Native</span>{' '}
                Content in Seconds
            </h1>

            <p className="hero-subtitle">
                The AI tool built specifically for E-commerce sellers. Create
                high-converting visuals for Shopee, Lazada, and TikTok Shop instantly.
            </p>

            <div className="hero-cta">
                <a href="#start" className="btn-primary btn-lg">
                    Get Started Free
                    <span className="btn-arrow">→</span>
                </a>
                <a href="#demo" className="btn-outline btn-lg">
                    Join Video Waitlist
                </a>
            </div>

            {/* Hero visual mockup */}
            <div className="hero-visual">
                <img src={heroImage} alt="" />
            </div>


        </section>
    )
}