import '../css/TrustedBySeller.css';

export default function TrustedBySeller() {
    return (
        <div className="hero-trust-wrapper">
            <p className="hero-trust">Trusted by sellers on leading platforms</p>

            <div className="trust-logos">
                <div className="trust-item shopee">
                    <span className="trust-icon">🛍️</span>
                    <span className="trust-name">Shopee</span>
                </div>
                <div className="trust-item lazada">
                    <span className="trust-icon">🏠</span>
                    <span className="trust-name">Lazada</span>
                </div>
                <div className="trust-item tiktok">
                    <span className="trust-icon">🎵</span>
                    <span className="trust-name">TikTok Shop</span>
                </div>
                <div className="trust-item facebook">
                    <span className="trust-icon">🔵</span>
                    <span className="trust-name">Facebook</span>
                </div>
                <div className="trust-item instagram">
                    <span className="trust-icon">📸</span>
                    <span className="trust-name">Instagram</span>
                </div>
            </div>
        </div>
    )
}