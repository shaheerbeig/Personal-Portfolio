import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2>Get In Touch</h2>
                    <p>Let's connect and build something amazing together</p>
                </motion.div>

                <div className="contact-container">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Contact Information</h3>
                        <p className="contact-desc">
                            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="icon-box"><FaEnvelope /></div>
                                <div>
                                    <h4>Email Me</h4>
                                    <p>shaheerbeig@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="icon-box"><FaMapMarkerAlt /></div>
                                <div>
                                    <h4>Location</h4>
                                    <p>Karachi, Pakistan</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://www.linkedin.com/in/shaheer-beig/" target="_blank" rel="noopener noreferrer" className="social-btn"><FaLinkedin /></a>
                            <a href="https://github.com/shaheerbeig/" target="_blank" rel="noopener noreferrer" className="social-btn"><FaGithub /></a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-box"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input type="text" id="name" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input type="email" id="email" placeholder="john@example.com" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input type="text" id="subject" placeholder="Project Inquiry" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                            </div>
                            <button type="submit" className="submit-btn">
                                Send Message <FaPaperPlane className="btn-icon" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
