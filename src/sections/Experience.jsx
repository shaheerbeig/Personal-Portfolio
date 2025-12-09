import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Experience.css';

const Experience = () => {
    const experiences = [
        {
            role: 'Data Engineer Intern',
            company: 'Disrupt.com',
            period: 'Oct 2025 - Present',
            description: 'Refactored and optimized high-impact SQL workloads at Disrupt, cutting query execution time from ~120 seconds to 5 seconds, reducing compute cost and improving downstream processing efficiency.',
            skills: ['Python', 'SQL', 'Bash', 'Docker', 'PostgreSQL', 'RabbitMQ'],
        },
        {
            role: 'Junior Data Analyst',
            company: 'Reckon Digital Services',
            period: 'Feb 2025 - June 2025',
            description: 'Performed customer behavior analysis with SQL and delivered actionable Excel dashboards, enabling stakeholders to improve decision-making across marketing and operations.',
            skills: ['SQL', 'Excel'],
        },
    ];

    return (
        <section id="experience" className="section experience-section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2>Work Experience</h2>
                    <p>My professional career path</p>
                </motion.div>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <h3 className="timeline-role">{exp.role}</h3>
                                    <span className="timeline-date">{exp.period}</span>
                                </div>
                                <h4 className="timeline-company">{exp.company}</h4>
                                <p className="timeline-description">{exp.description}</p>
                                <div className="timeline-skills">
                                    {exp.skills.map((skill, idx) => (
                                        <span key={idx} className="timeline-skill">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
