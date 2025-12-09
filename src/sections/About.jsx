import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
import DataEngineeringAnimation from '../components/DataEngineeringAnimation';
import '../styles/About.css';

const About = () => {
    const specializations = [
        "Building data warehouses using modern cloud platforms and technologies.",
        "Developing and automating data pipelines, real-time streaming & ETL processes.",
        "Data Migration (Heterogenous and Homogenous).",
        "Data infrastructure, DataOps and CI/CD automations.",
        "Data Extraction, Scraping, Cleaning, Transformation, and Modelling.",
        "Data strategy advisory & technology selection/recommendation.",
        "Data Applications with API integrations."
    ];

    return (
        <section id="about" className="section about-section">
            <div className="container about-container">
                <motion.div
                    className="about-image-wrapper"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <DataEngineeringAnimation />
                </motion.div>

                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h2 className="about-greeting">Greetings! I am Shaheer.</h2>

                    <p className="about-bio">
                        I’m a data engineer with real-world experience supporting startups and teams in building reliable data pipelines, dashboards, and analytics workflows. I’ve contributed to projects in e-commerce, SaaS, and mobile applications, focusing on SQL optimization, Delta Lake, Databricks, and BI reporting. My goal is to help teams make better decisions through clean, well-structured data.
                    </p>

                    <p className="about-approach">
                        My approach? Not just code, but understand the problem and business outcome first, then architect an
                        effective solution using the right technologies and tools.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
