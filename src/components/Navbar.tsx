
import '../css/Navbar.css';

export default function Navbar() {

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <a href="/" className="logo">
                    <span className="logo-icon">⚡</span> BrandSnap
                </a>

                <ul className="nav-links">
                    <li><a href="#product">Product</a></li>
                    <li><a href="#showcase">Showcase</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#resources">Resources</a></li>
                </ul>

                <div className="nav-actions">
                    <a href="#login" className="btn-ghost">Log In</a>
                    <a href="#signup" className="btn-primary">Sign Up Free</a>
                </div>
            </div>
        </nav>
    )
}