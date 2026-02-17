
import "../css/HowItWorks.css";

export default function HowItWorks() {
    const steps = [
        {
            num: 1,
            title: 'Upload Product',
            desc: 'Drag & drop your raw product photos directly into the dashboard.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.5 19a5.5 5.5 0 0 0 .5-10.74 7 7 0 0 0-13.41 0A5.5 5.5 0 0 0 5 19Z" />
                    <path d="m12 11 3 3h-2v4h-2v-4H9Z" />
                </svg>
            ),
        },
        {
            num: 2,
            title: 'Choose Intent',
            desc: 'Select "Mega Sale", "Seasonal", or "Lifestyle" context.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3 11 18-5v12L3 14v-3z" />
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                </svg>
            ),
        },
        {
            num: 3,
            title: 'Pick Platforms',
            desc: 'Auto-size for Shopee (1:1), Stories (9:16), or Banners.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                </svg>
            ),
        },
        {
            num: 4,
            title: 'Generate',
            desc: 'Get dozens of high-CTR variations in under 30 seconds.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12 3 1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3Z" />
                    <path d="M5 3v4" />
                    <path d="M19 17v4" />
                    <path d="M3 5h4" />
                    <path d="M17 19h4" />
                </svg>
            ),
            isActive: false
        }
    ];

    return (
        <section className="section how-it-works" id="product">
            <h2 className="section-title">How BrandSnap Works</h2>
            <p className="section-subtitle">
                Go from raw photo to campaign-ready asset in four simple steps.
            </p>

            <div className="process-container">
                <div className="process-line" />
                <div className="steps-wrapper">
                    {steps.map((step) => (
                        <div key={step.num} className={`process-step ${step.isActive ? 'active' : ''}`}>
                            <div className="step-circle">
                                <div className="step-icon-inner">{step.icon}</div>
                            </div>
                            <div className="step-content">
                                <h3>{step.num}. {step.title}</h3>
                                <p>{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}