
import '../css/Footer.css';

export default function Footer() {
    return (
        <footer className="footer" id="resources">
            <div className="footer-inner">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="logo-icon">B</span> BrandSnap
                    </div>
                    <p>Empowering Southeast Asian e-commerce sellers with AI-driven content tools.</p>
                    <div className="footer-socials">
                        <a href="#" aria-label="Facebook"><span>f</span></a>
                        <a href="#" aria-label="YouTube"><span>▶</span></a>
                        <a href="#" aria-label="Twitter"><span>@</span></a>
                    </div>
                </div>

                <div className="footer-columns">
                    <div className="footer-col">
                        <h4>Product</h4>
                        <ul>
                            <li><a href="#">Features</a></li>
                            <li><a href="#">Pricing</a></li>
                            <li>
                                <a href="#">Video Gen <span className="badge-beta">BETA</span></a>
                            </li>
                            <li><a href="#">Roadmap</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <ul>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Seller Center</a></li>
                            <li><a href="#">Case Studies</a></li>
                            <li><a href="#">Help Desk</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">Partners</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© 2023 SmartPAL Technologies Inc. All rights reserved.</span>
                <div className="footer-legal">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}