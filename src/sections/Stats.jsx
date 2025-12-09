import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import '../styles/Stats.css';

const Counter = ({ value, label, suffix = "" }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest) + suffix;
            }
        });
    }, [springValue, suffix]);

    return (
        <div className="stat-item">
            <h3 ref={ref} className="stat-number">0</h3>
            <p className="stat-label">{label}</p>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { label: 'Years Experience', value: 1, suffix: '+' },
        { label: 'Projects Completed', value: 3 },
        { label: 'Articles Written', value: 5, suffix: '' },
        { label: 'Certifications', value: 10, suffix: '+' },
    ];

    return (
        <section className="section stats-section">
            <div className="container">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <Counter
                            key={index}
                            value={stat.value}
                            label={stat.label}
                            suffix={stat.suffix}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
