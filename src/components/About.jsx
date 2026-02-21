import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import profileImg from '../assets/me.JPG';
import '../styles/About.css';

const About = () => {
    const contactInfo = [
        { icon: <MapPin className="accent-text" />, label: 'Location', value: 'Kolkata, West Bengal' },
        { icon: <Mail className="accent-text" />, label: 'Email', value: 'deyrup32@gmail.com' },
        { icon: <Phone className="accent-text" />, label: 'Phone', value: '+91 9330841593' },
    ];

    return (
        <section id="about" className="about-section container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-header"
            >
                <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
                <div className="title-underline"></div>
            </motion.div>

            <div className="about-content">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="about-image-wrapper"
                >
                    <img src={profileImg} alt="Abir Dey" className="about-profile-img glass-card" />
                </motion.div>

                <div className="about-info">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="about-text glass-card"
                    >
                        <p>
                            I am a passionate Full Stack Developer with a strong focus on building modern web applications
                            and AI-powered solutions. With decent foundation in React, Node.js, and Generative AI technologies,
                            I strive to create scalable and user-centric digital experiences.
                        </p>
                        <p>
                            Currenting pursuing B.Tech in Computer Science, I bridge the gap between complex backend
                            infrastructures and intuitive frontend interfaces.
                        </p>
                    </motion.div>

                    <div className="contact-grid">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={info.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="contact-item glass-card"
                            >
                                <div className="contact-icon">{info.icon}</div>
                                <div className="contact-details">
                                    <span className="contact-label">{info.label}</span>
                                    <span className="contact-value">{info.value}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
