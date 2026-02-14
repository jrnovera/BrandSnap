import '../css/CTA.css';

export default function CTA() {
    return (
        <section className="cta-section">
            <div className="cta-card">
                <div className="cta-glow" />
                <h2>Ready to Scale Your Sales?</h2>
                <p>
                    Join 50,000+ top-rated sellers who use BrandSnap to dominate TikTok
                    Shop, Shopee, and Lazada.
                </p>
                <a href="#start" className="btn-primary btn-lg">
                    Get Started Free <span className="btn-arrow">→</span>
                </a>
                <span className="cta-note">
                    The leading AI content generator for high-growth e-commerce brands in
                    Southeast Asia.
                </span>
            </div>
        </section>
    );
}