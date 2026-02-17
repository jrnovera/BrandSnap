import '../css/CTA.css';

export default function CTA() {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <div className="cta-card">
                    <h2>Ready to Scale Your Sales?</h2>
                    <p>
                        Join 10,000+ sellers creating better content faster. Stop waiting for
                        designers and start selling more today.
                    </p>

                    <div className="cta-buttons">
                        <a href="#start" className="btn-cta-primary">
                            Get Started for Free
                        </a>
                        <a href="#demo" className="btn-cta-outline">
                            Book a Demo
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}