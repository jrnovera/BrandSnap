

import '../css/Hero.css';
import heroImage from '../assets/images/hero1.png';


export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-badge">
                <span className="badge-dot" />
                New: AI Video Generation Beta
            </div>

            <h1 className="hero-title">
                Generate Marketplace-
                <br />
                Native{' '}

                <span className="text-gradient">Content in
                    <br />
                    Seconds</span>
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
                    <span className="play-icon-container">
                        <svg className="play-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </span>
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