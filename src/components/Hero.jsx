import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import profileImg from '../assets/me.JPG';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section container">
            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text"
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="accent-text subtitle"
                    >
                        Hello, I'm
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="main-title"
                    >
                        Abir <span className="gradient-text">Dey</span>
                    </motion.h1>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="role-title"
                    >
                        Full Stack & AI-Focused Web Developer
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="tagline"
                    >
                        Building scalable web applications with React, Node.js, and AI-powered solutions.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="hero-btns"
                    >
                        <a
                            href="https://drive.google.com/file/d/1Caz_5aNCIiidmnGBbrS7626_6w4XjUc9/view?usp=drivesdk"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                        >
                            View Resume <ExternalLink size={18} />
                        </a>
                        <a
                            href="https://drive.google.com/uc?export=download&id=1Caz_5aNCIiidmnGBbrS7626_6w4XjUc9"
                            className="btn-secondary"
                        >
                            Download CV <Download size={18} />
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="hero-image-container"
                >
                    <div className="profile-frame">
                        <img
                            src={profileImg}
                            alt="Abir Dey"
                            className="profile-img"
                        />
                        {/* Soft decorative elements */}
                        <div className="glow-circle cyan"></div>
                        <div className="glow-circle purple"></div>
                    </div>
                </motion.div>
            </div>

            {/* Background decoration */}
            <div className="hero-bg-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
            </div>
        </section>
    );
};

export default Hero;
