import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import '../styles/Education.css';

const Education = () => {
    const educationData = [
        {
            institution: 'Bengal Institute of Technology',
            period: '2022 – 2026',
            degree: 'B.Tech in Computer Science & Engineering',
            details: 'CGPA: 8.44',
            icon: <GraduationCap />
        },
        {
            institution: 'National Gems Higher Secondary School',
            period: 'Completed',
            degree: 'Higher Secondary & Secondary Education',
            details: 'ICSE: 90% | ISC: 81%',
            icon: <GraduationCap />
        }
    ];

    return (
        <section id="education" className="education-section container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-header"
            >
                <h2 className="section-title">My <span className="gradient-text">Education</span></h2>
                <div className="title-underline"></div>
            </motion.div>

            <div className="education-timeline">
                {educationData.map((edu, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                    >
                        <div className="timeline-content glass-card">
                            <div className="edu-icon">{edu.icon}</div>
                            <div className="edu-header">
                                <h3>{edu.institution}</h3>
                                <span className="edu-period"><Calendar size={14} /> {edu.period}</span>
                            </div>
                            <h4 className="edu-degree accent-text">{edu.degree}</h4>
                            <p className="edu-details">{edu.details}</p>
                        </div>
                        <div className="timeline-dot"></div>
                    </motion.div>
                ))}
                <div className="timeline-line"></div>
            </div>
        </section>
    );
};

export default Education;
