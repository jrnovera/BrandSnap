import { useState } from 'react';
import '../css/Features.css';
import platformImage from '../assets/images/platform.png';

export default function Features() {
    const [activeTab, setActiveTab] = useState(0);

    const features = [
        {
            title: 'Background Remover',
            desc: 'Instantly isolate your product with pixel-perfect precision. No manual masking required.',
        },
        {
            title: 'Smart Lighting',
            desc: 'Relight products to match new environments perfectly, creating realistic shadows.',
        },
        {
            title: 'Multi-Platform Scaling',
            desc: 'Intelligent resizing and rearranging for 5+ different marketplace aspect ratios.',
        },
        {
            title: 'Brand Integrity',
            desc: 'Upload your brand colors, fonts, and logo assets. AI enforces guidelines automatically.',
        },
        {
            title: 'Localization Ready',
            desc: 'Generate copy in Bahasa, Thai, or Vietnamese, tailored for local shopping festivals.',
        },
        {
            title: 'Performance Data',
            desc: 'Connect your store API to see which images drive sales and learn over time.',
        },
    ];

    return (
        <section className="platform-features" id="showcase">
            <div className="container">
                <h2 className="section-title text-left">Platform Features</h2>

                <div className="features-layout">
                    <div className="features-list">
                        {features.map((feat, index) => (
                            <div
                                key={feat.title}
                                className={`feature-item ${activeTab === index ? 'active' : ''}`}
                                onClick={() => setActiveTab(index)}
                            >
                                <h3>{feat.title}</h3>
                                <p>{feat.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="features-preview">
                        <div className="preview-container">
                            <img src={platformImage} alt="Platform Preview" />
                            <div className="preview-glow" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}