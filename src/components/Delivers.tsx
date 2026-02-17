import { useState, useEffect } from 'react';
import "../css/Delivers.css";

// Import individual images
import platformImg from "../assets/images/What BrandSnap Delivers/PlatformImg.png";
import campaignImg from "../assets/images/What BrandSnap Delivers/campaign.png";

// Import carousel images
import c1 from "../assets/images/What BrandSnap Delivers/corousel/1.png";
import c2 from "../assets/images/What BrandSnap Delivers/corousel/2.png";
import c3 from "../assets/images/What BrandSnap Delivers/corousel/3.png";
import c4 from "../assets/images/What BrandSnap Delivers/corousel/4.png";
import c5 from "../assets/images/What BrandSnap Delivers/corousel/5.png";
import c6 from "../assets/images/What BrandSnap Delivers/corousel/6.png";
import c7 from "../assets/images/What BrandSnap Delivers/corousel/7.png";

const carouselImages = [c7, c6, c5, c4, c3, c2, c1]; // Reverse order as requested

export default function Delivers() {
    const [activeBlock, setActiveBlock] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Carousel logic for the 3rd block
    useEffect(() => {
        let interval: any;
        if (activeBlock === 2) {
            interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
            }, 3000); // Change image every 3 seconds
        }
        return () => clearInterval(interval);
    }, [activeBlock]);

    const blocks = [
        {
            title: "Platform-Ready in Under 60 Seconds",
            content: "No Canva. No Photoshop. No learning curve. Upload your product photo, pick a template, and get marketplace-optimized content instantly. Designed for sellers, not designers.",
            image: platformImg
        },
        {
            title: "Campaign-Ready When You Need It",
            content: "Mega Sale drops in 2 hours? Flash Sale tomorrow? Generate sale banners, promo cards, and product highlights in seconds — not days. Built for the speed of marketplace selling.",
            image: campaignImg
        },
        {
            title: "Stand Out in Every Feed",
            content: "Not another Canva template. BrandSnap templates are built specifically for what converts on Shopee, Lazada, and TikTok Shop — with your brand colors, logo, and identity applied automatically.",
            isCarousel: true
        }
    ];

    return (
        <section className="delivers-section">
            <div className="delivers-container">
                <div className="delivers-header">
                    <h2>What BrandSnap <span>Delivers</span></h2>
                    <p>Marketplace-ready branded content that drives clicks, conversions, and repeat buyers.</p>
                </div>

                <div className="delivers-orange-bar">
                    <p>Professional Visuals <span>→</span></p>
                    <p>Higher Trust <span>→</span></p>
                    <p>More Clicks <span>→</span></p>
                    <p>Better Conversion</p>
                </div>

                <div className="delivers-content">
                    <div className="delivers-text-blocks">
                        {blocks.map((block, index) => (
                            <div
                                key={index}
                                className={`delivers-block ${activeBlock === index ? 'active' : ''}`}
                                onClick={() => setActiveBlock(index)}
                            >
                                <h3>{block.title}</h3>
                                <p>{block.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="delivers-image-container">
                        {activeBlock === 2 ? (
                            <div className="delivers-carousel">
                                {carouselImages.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Slide ${idx + 1}`}
                                        className={`carousel-img ${currentSlide === idx ? 'active' : ''}`}
                                    />
                                ))}
                                <button
                                    className="carousel-arrow carousel-arrow-left"
                                    onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                                <button
                                    className="carousel-arrow carousel-arrow-right"
                                    onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                                <div className="carousel-dots">
                                    {carouselImages.map((_, idx) => (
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
                                key={activeBlock}
                                src={blocks[activeBlock].image}
                                alt={blocks[activeBlock].title}
                                className="fade-in-image"
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
