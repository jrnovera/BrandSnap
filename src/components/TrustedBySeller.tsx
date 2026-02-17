import '../css/TrustedBySeller.css';

export default function TrustedBySeller() {
    return (
        <div className="hero-trust-wrapper">
            <p className="hero-trust">Trusted by sellers on leading platforms</p>

            <div className="trust-logos">
                <div className="trust-item shopee">
                    <span className="trust-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6 2L2 6V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6l-4-4H6z M8 10a4 4 0 0 0 8 0" />
                        </svg>
                    </span>
                    <span className="trust-name">Shopee</span>
                </div>
                <div className="trust-item lazada">
                    <span className="trust-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L1 12h3v9h6v-6h4v6h6v-9h3L12 2z" />
                        </svg>
                    </span>
                    <span className="trust-name">Lazada</span>
                </div>
                <div className="trust-item tiktok">
                    <span className="trust-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12.525.023l-.35-.023c-.15 0-.15.026-.15.207v16.14c0 2.227-1.464 4.01-3.235 4.01-1.772 0-3.235-1.783-3.235-4.01s1.463-4.01 3.235-4.01c.219 0 .43.029.63.085v-2.12c-.206-.026-.415-.043-.63-.043-2.946 0-5.335 2.825-5.335 6.088s2.389 6.088 5.335 6.088c2.946 0 5.335-2.825 5.335-6.088V6.26c1.238.905 2.73 1.442 4.346 1.442v-2.12c-2.454 0-4.444-1.928-4.444-4.305v-.206z" />
                        </svg>
                    </span>
                    <span className="trust-name">TikTok Shop</span>
                </div>
                <div className="trust-item facebook">
                    <span className="trust-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                    </span>
                    <span className="trust-name">Facebook</span>
                </div>
                <div className="trust-item instagram">
                    <span className="trust-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.337 2.62 6.759 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.44-.645 1.44-1.44s-.645-1.44-1.44-1.44z" />
                        </svg>
                    </span>
                    <span className="trust-name">Instagram</span>
                </div>
            </div>
        </div>
    )
}