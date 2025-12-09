import React from 'react';
import {
    FaPython, FaDatabase, FaAws, FaDocker, FaGithub, FaGitAlt, FaJava, FaChartBar
} from 'react-icons/fa';
import {
    SiCplusplus, SiJavascript, SiApachespark, SiApachekafka, SiApacheairflow,
    SiTerraform, SiPostgresql, SiMysql, SiMongodb, SiGooglecloud,
    SiPandas, SiNumpy, SiPlotly, SiTableau, SiLooker,
    SiDbt, SiSnowflake, SiDatabricks, SiGnubash,
    SiFastapi, SiFlask, SiReact, SiRabbitmq, SiGooglebigquery, SiAmazonredshift
} from 'react-icons/si';
import { VscAzure } from "react-icons/vsc";
import { motion } from 'framer-motion';
import '../styles/Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Development Tools and Databases',
            skills: [
                { name: 'Python', icon: <FaPython className="text-blue-500" /> },
                { name: 'C++', icon: <SiCplusplus className="text-blue-700" /> },
                { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
                { name: 'SQL', icon: <FaDatabase className="text-red-500" /> }, // Generic SQL often represented by DB icon or specific dialect
                { name: 'FastAPI', icon: <SiFastapi className="text-teal-500" /> },
                { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-400" /> },
                { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },

            ]
        },
        {
            title: 'Cloud Platforms, DevOps & Version Control',
            skills: [
                { name: 'AWS', icon: <FaAws className="text-orange-500" /> },
                { name: 'Azure', icon: <VscAzure className="text-blue-600" /> },
                { name: 'Git', icon: <FaGitAlt className="text-red-500" /> },
                { name: 'GitHub', icon: <FaGithub className="text-gray-800" /> },
                { name: 'Docker', icon: <FaDocker className="text-blue-500" /> },
                { name: 'Bash', icon: <SiGnubash className="text-gray-700" /> },
            ]
        },
        {
            title: 'Data Platforms and Visualization Tools',
            skills: [
                { name: 'Databricks', icon: <SiDatabricks className="text-red-500" /> },
                { name: 'Airflow', icon: <SiApacheairflow className="text-teal-500" /> },
                // { name: 'Airbyte', icon: <SiAirbyte className="text-purple-400" /> },
                { name: 'Spark', icon: <SiApachespark className="text-orange-500" /> },
                { name: 'Kafka', icon: <SiApachekafka className="text-black" /> },
                { name: 'RabbitMQ', icon: <SiRabbitmq className="text-orange-600" /> },
                { name: 'Pandas', icon: <SiPandas className="text-blue-800" /> },
                { name: 'Power BI', icon: <FaChartBar className="text-yellow-500" /> },
            ]
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2>Technical Skills</h2>
                    <p>My technical expertise and toolset</p>
                </motion.div>

                <div className="skills-categories">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category">
                            <h3 className="category-title">{category.title}</h3>
                            <motion.div
                                className="skills-grid-new"
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {category.skills.map((skill, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="skill-item-new"
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <div className="skill-icon-new">
                                            {skill.icon}
                                        </div>
                                        <span className="skill-name-new">{skill.name}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
