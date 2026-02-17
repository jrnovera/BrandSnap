
import '../css/Navbar.css';

export default function Navbar() {

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <a href="/" className="logo">
                    <span className="logo-icon">B</span> BrandSnap
                </a>

                <ul className="nav-links">

                    <li><a href="#features">Features</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#resources">Resources</a></li>
                </ul>

                <div className="nav-actions">
                    <a href="#login" className="btn-ghost">Log In</a>
                    <a href="#signup" className="btn-primary">Get started</a>
                </div>
            </div>
        </nav>
    )
}