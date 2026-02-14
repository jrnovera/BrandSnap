import { useState } from 'react';
import '../css/Faq.css';

const faqData = [
    {
        question: 'How much does it cost?',
        answer:
            'BrandSnap offers flexible pricing plans starting from a free tier. Our Pro plan starts at $29/month with unlimited image generation, and our Business plan includes AI video and team features.',
    },
    {
        question: 'What platforms do you support?',
        answer:
            'We currently support all major platforms including TikTok Shop, Shopee, Lazada, Amazon, and Instagram.',
    },
    {
        question: 'Is there a free trial?',
        answer:
            'Yes! Sign up today and get 50 free image generations to try BrandSnap risk-free. No credit card required.',
    },
];

export default function Faq() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <section className="section faq" id="pricing">
            <span className="section-label">Support</span>
            <h2 className="section-title">Frequently Asked Questions</h2>

            <div className="faq-list">
                {faqData.map((item, i) => (
                    <div
                        key={i}
                        className={`faq-item ${openFaq === i ? 'open' : ''}`}
                    >
                        <button
                            className="faq-question"
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        >
                            {item.question}
                            <span className="faq-toggle">{openFaq === i ? '−' : '+'}</span>
                        </button>
                        {openFaq === i && (
                            <div className="faq-answer">
                                <p>{item.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}