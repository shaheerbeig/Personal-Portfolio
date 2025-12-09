import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import alphaLogo from '../assets/alpha-logo.png';
import fastLogo from '../assets/fast-logo.png';
import procomLogo from '../assets/procom-logo.png';
import '../styles/Education.css';

const Education = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const activities = [
        {
            id: 1,
            title: "Bachelors in Computer Science",
            subtitle: "FAST NUCES, Karachi (2022 - 2026)",
            description: "Pursuing a comprehensive degree in Computer Science, focusing on software engineering, data structures, and algorithms.",
            logos: [fastLogo]
        },
        {
            id: 2,
            title: "A Levels",
            subtitle: "Alpha College (2020 - 2022)",
            description: "Completed A Levels with a focus on Pre-Engineering subjects with 3A's",
            logos: [alphaLogo]
        },
        {
            id: 3,
            title: "Procom",
            subtitle: "Activity / Competition",
            description: "Participated in Procom, a leading tech competition and got 6th position in Speed Debugging",
            logos: [procomLogo]
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % activities.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [activities.length]);

    const handleDotClick = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section id="education" className="section education-section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2>EDUCATION & ACTIVITIES</h2>
                    <div className="title-underline"></div>
                </motion.div>

                <div className="slider-container">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            className="slide-content"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="logos-container">
                                {activities[currentIndex].logos.map((logo, index) => (
                                    <img key={index} src={logo} alt="Activity Logo" className="activity-logo" />
                                ))}
                            </div>

                            <h3 className="activity-title">{activities[currentIndex].title}</h3>
                            <h4 className="activity-subtitle">{activities[currentIndex].subtitle}</h4>

                            <div className="activity-description-wrapper">
                                <FaQuoteLeft className="quote-icon left" />
                                <p className="activity-description">{activities[currentIndex].description}</p>
                                <FaQuoteRight className="quote-icon right" />
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="slider-dots">
                        {activities.map((_, index) => (
                            <button
                                key={index}
                                className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => handleDotClick(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
