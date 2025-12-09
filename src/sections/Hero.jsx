import React, { useCallback } from 'react';
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaGithub, FaChevronDown } from 'react-icons/fa';
import { ReactTyped } from "react-typed";
import { motion } from 'framer-motion';
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import '../styles/Hero.css';

const Hero = () => {
    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    return (
        <section id="hero" className="d-flex flex-column justify-content-center align-items-center">
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={{
                    background: {
                        color: {
                            value: "#f8f9fa",
                        },
                    },
                    fpsLimit: 120,
                    interactivity: {
                        events: {
                            onClick: {
                                enable: true,
                                mode: "push",
                            },
                            onHover: {
                                enable: true,
                                mode: "repulse",
                            },
                            resize: true,
                        },
                        modes: {
                            push: {
                                quantity: 4,
                            },
                            repulse: {
                                distance: 150,
                                duration: 0.4,
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: "#3b82f6",
                        },
                        links: {
                            color: "#3b82f6",
                            distance: 150,
                            enable: true,
                            opacity: 0.4,
                            width: 1,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: false,
                            speed: 1.5,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                area: 800,
                            },
                            value: 100, // Increased density
                        },
                        opacity: {
                            value: 0.5,
                        },
                        shape: {
                            type: "circle",
                        },
                        size: {
                            value: { min: 1, max: 4 },
                        },
                    },
                    detectRetina: true,
                    fullScreen: { enable: false },
                }}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 0
                }}
            />

            <motion.div
                className="hero-container"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="hero-content-glass">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Shaheer Beig
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        I'm <span className="typed">
                            <ReactTyped
                                strings={[
                                    "Data Engineer",
                                    "Python Developer",
                                ]}
                                typeSpeed={50}
                                backSpeed={30}
                                loop
                            />
                        </span>
                    </motion.p>

                    <motion.div
                        className="social-links"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                    >
                        <a href="https://www.linkedin.com/in/shaheer-beig/" className="linkedin"><FaLinkedin /></a>
                        <a href="https://github.com/shaheerbeig" className="github"><FaGithub /></a>
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                className="scroll-down"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1.5, duration: 1.5, repeat: Infinity }}
            >
                <a href="#about">
                    <FaChevronDown />
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;
