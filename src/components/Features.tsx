import { useState, useEffect } from 'react';
import '../css/Features.css';

// Import images
import brandImg from '../assets/images/brandIntegrity.png';
import localizationImg from '../assets/images/localization.png';
import platformImg from '../assets/images/platform.png';
import performanceImg from '../assets/images/performance.png';

// Import carousel images
import mc1 from '../assets/images/carousel/multiscaling-corousel-1.png';
import mc2 from '../assets/images/carousel/multiscaling-corousel-2.png';
import mc3 from '../assets/images/carousel/multiscaling-corousel-3.png';
import mc4 from '../assets/images/carousel/multiscaling-corousel-4.png';
import mc5 from '../assets/images/carousel/multiscaling-corousel-5.png';

const multiScalingCarousel = [mc1, mc2, mc3, mc4, mc5];

export default function Features() {
    const [activeTab, setActiveTab] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Carousel logic for Multi-Platform Scaling (index 2)
    useEffect(() => {
        let interval: any;
        if (activeTab === 2) {
            interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % multiScalingCarousel.length);
            }, 3000);
        } else {
            setCurrentSlide(0);
        }
        return () => clearInterval(interval);
    }, [activeTab]);

    const features = [
        {
            title: 'Brand Integrity',
            desc: 'Upload your brand colors, fonts, and logo assets. AI enforces guidelines automatically.',
            image: brandImg
        },
        {
            title: 'Background Remover',
            desc: 'Instantly isolate your product with pixel-perfect precision. No manual masking required.',
            image: platformImg
        },
        {
            title: 'Multi-Platform Scaling',
            desc: 'Intelligent resizing and rearranging for 5+ different marketplace aspect ratios.',
            isCarousel: true
        },
        {
            title: 'Localization Ready',
            desc: 'Generate copy in Bahasa, Thai, or Vietnamese, tailored for local shopping festivals.',
            image: localizationImg
        },
        {
            title: 'Performance Data',
            desc: 'Collect anonymized data on top colors, fonts, and layouts by category, price, region, and platform.',
            image: performanceImg
        },
    ];

    return (
        <section className="platform-features" id="features">
            <div className="features-container">
                <div className="features-layout">

                    <div className="features-left">
                        <h2 className="features-main-title">
                            Platform <span>Features</span>
                        </h2>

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
                    </div>

                    <div className="features-right">
                        <div className="mac-window-frame">
                            <div className="window-header">
                                <div className="window-dots">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                                <div className="feature-tag">FEATURE PREVIEW</div>
                            </div>
                            <div className="preview-image-wrapper">
                                {features[activeTab].isCarousel ? (
                                    <div className="features-carousel">
                                        {multiScalingCarousel.map((img, idx) => (
                                            <img
                                                key={idx}
                                                src={img}
                                                alt={`Slide ${idx + 1}`}
                                                className={`carousel-img ${currentSlide === idx ? 'active' : ''}`}
                                            />
                                        ))}
                                        <div className="carousel-dots">
                                            {multiScalingCarousel.map((_, idx) => (
                                                <span
                                                    key={idx}
                                                    className={`dot ${currentSlide === idx ? 'active' : ''}`}
                                                    onClick={() => setCurrentSlide(idx)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <img
                                        key={activeTab}
                                        src={features[activeTab].image}
                                        alt={features[activeTab].title}
                                        className="fade-in"
                                    />
                                )}
                            </div>
                        </div>
                        <div className="preview-background-glow"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}