import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import '../styles/Projects.css';

import projectEcommerce from '../assets/project-ecommerce.png';
import projectReddit from '../assets/project-reddit.png';

const Projects = () => {
    const projects = [
        {
            title: 'Medallion Ecommerce Store Pipeline',
            description: "A scalable ecommerce data platform built using Databricks and Delta Lake. Implements a structured Medallion Architecture—Bronze for raw ingestion, Silver for cleaning and normalization, and Gold for star-schema modelling with fact and dimension tables. The processed data feeds an interactive Databricks SQL dashboard that delivers insights on sales, customers, revenue, and product metrics for business decision-making.",
            tags: ['Databricks', 'Python', 'Sql'],
            links: { github: 'https://github.com/shaheerbeig/Commerce-Medallion-Warehouse.git' },
            image: projectEcommerce
        },
        {
            title: 'Reddit ETL Pipeline For Semantic Analysis',
            description: 'A production-ready Reddit ETL system leveraging Airflow for orchestration and PostgreSQL for storage. Uses a structured Medallion Architecture—Raw for API dumps, Bronze for cleaned tabular formats, and Silver for refined analytical datasets. Fully Dockerized, the pipeline automates extraction using PRAW, applies transformations in Python, and delivers reliable, query-optimized data for analytics and reporting.',
            tags: ['Python', 'Airflow', 'Docker', 'PostgreSQL', 'Reddit Api'],
            links: { github: 'https://github.com/shaheerbeig/reddit-etl-project.git' },
            image: projectReddit
        },
        // {
        //     title: 'Data Warehouse Migration',
        //     description: 'Successfully migrated 5TB+ of mission-critical data from a legacy Oracle database to Snowflake. Orchestrated complex ETL workflows using Airflow and dbt, resulting in a 40% reduction in query times and improved data governance.',
        //     tags: ['Snowflake', 'dbt', 'Airflow', 'SQL'],
        //     links: { github: '#' },
        //     image: 'https://via.placeholder.com/800x500/0f172a/06b6d4?text=DW+Migration'
        // },
        // {
        //     title: 'Social Media Sentiment Analysis',
        //     description: 'An end-to-end analytics platform that processes Twitter data to gauge brand sentiment in real-time. Features interactive Tableau dashboards that provide actionable insights for marketing teams.',
        //     tags: ['NLP', 'Python', 'Tableau', 'Twitter API'],
        //     links: { github: '#', demo: '#' },
        //     image: 'https://via.placeholder.com/800x500/0f172a/10b981?text=Sentiment+Analysis'
        // },
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2>Featured Projects</h2>
                    <p>Showcasing my data engineering journey</p>
                </motion.div>

                <div className="projects-list">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="project-image-container">
                                <motion.div
                                    className="project-image-inner"
                                    whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <img src={project.image} alt={project.title} />
                                    <div className="project-overlay"></div>
                                </motion.div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="project-tag">{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.links.github} className="project-link" title="View Code" target="_blank" rel="noopener noreferrer">
                                        <FaGithub /> Code
                                    </a>
                                    {project.links.demo && (
                                        <a href={project.links.demo} className="project-link" title="Live Demo" target="_blank" rel="noopener noreferrer">
                                            <FaExternalLinkAlt /> Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
