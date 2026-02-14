import '../css/AiVideos.css';
import livePreviewImage from '../assets/images/livepreview.png';

export default function AiVideos() {
    return (
        <section className="ai-video">
            <div className="ai-video-layout">
                <div className="ai-video-content">
                    <span className="coming-soon-label">COMING Q4 2023</span>
                    <h2 className="ai-video-title">
                        AI Video Generation<br />
                        for TikTok & Reels
                    </h2>
                    <p className="ai-video-description">
                        Stop spending hours in editing software. Turn static product photos
                        into engaging, high-retention short videos automatically.
                    </p>

                    <div className="ai-features-list">
                        <div className="ai-feature-item">
                            <span className="check-icon">✓</span>
                            <span className="feature-text">
                                <strong>Auto-Animate:</strong> Subtle motion for static products.
                            </span>
                        </div>
                        <div className="ai-feature-item">
                            <span className="check-icon">✓</span>
                            <span className="feature-text">
                                <strong>Smart Text:</strong> Dynamic captions synced to trending audio.
                            </span>
                        </div>
                        <div className="ai-feature-item">
                            <span className="check-icon">✓</span>
                            <span className="feature-text">
                                <strong>Platform Perfect:</strong> Native 9:16 vertical exports.
                            </span>
                        </div>
                    </div>

                    <button className="waitlist-btn">Join the Waitlist</button>
                </div>

                <div className="ai-video-preview">
                    <div className="phone-mockup">
                        <div className="live-badge">
                            <span className="live-dot"></span>
                            LIVE PREVIEW
                        </div>
                        <img src={livePreviewImage} alt="Live Preview" />
                    </div>
                </div>
            </div>
        </section>
    );
}