import { useState } from 'react';
import '../css/TheCoreProblem.css';
import theCoreProblemImg from '../assets/images/thecoreproblemImg.png';

export default function TheCoreProblem() {
    const [activeIndex, setActiveIndex] = useState(0);

    const problems = [
        {
            title: 'No Design Skills',
            desc: '80% never used design software. Learning curves are too steep for busy sellers who need results immediately.',
        },
        {
            title: 'No Time',
            desc: '24-72hr campaign windows are too tight for manual work. Speed is critical for sales during mega-sale days.',
        },
        {
            title: 'Generic Solutions',
            desc: 'Canva templates feel generic, and freelancers are too slow. Your brand needs to stand out in a crowded feed.',
        },
    ];

    return (
        <section className="core-problem">
            <div className="container">
                <h2 className="section-title">
                    The Core <span className="highlight">Problem</span>
                </h2>
                <p className="section-subtitle">
                    80% of SEA's 40M sellers compete without professional branding.
                </p>

                <div className="result-chain">
                    <span className="result-label">Result:</span>
                    <span className="chain-item">Low trust</span>
                    <span className="arrow">→</span>
                    <span className="chain-item">Fewer clicks</span>
                    <span className="arrow">→</span>
                    <span className="chain-item">Poor conversion</span>
                    <span className="arrow">→</span>
                    <span className="chain-item">Wasted effort</span>
                </div>

                <div className="problem-layout">
                    <div className="problems-list">
                        {problems.map((problem, index) => (
                            <div
                                key={problem.title}
                                className={`problem-item ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                <h3>{problem.title}</h3>
                                <p>{problem.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="problem-visual">
                        <div className="browser-mockup">
                            <div className="browser-header">
                                <div className="browser-dots">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                            </div>
                            <div className="browser-content">
                                <img src={theCoreProblemImg} alt="Product Comparison" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
