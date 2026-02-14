import '../css/HomePage.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import AiVideos from '../components/AiVideos';
import Faq from '../components/Faq';
import CTA from '../components/CTA';
import TheCoreProblem from '../components/TheCoreProblem';
import TrustedBySeller from '../components/TrustedBySeller';

export default function HomePage() {
    return (
        <div className="homepage">
            <Navbar />
            <Hero />
            <TheCoreProblem />
            <TrustedBySeller />
            <HowItWorks />
            <Features />
            <AiVideos />
            <Faq />
            <CTA />
            <Footer />
        </div>
    );
}
