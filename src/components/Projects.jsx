import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
    const projectsData = [
        {
            name: 'Falsif-AI',
            tech: 'React, BERT, Hugging Face, NewsData API',
            description: 'Fake news detection web app using BERT model for real-time news verification with approximately 70% accuracy.',
            live: 'https://falsif-ai.vercel.app/',
            github: 'https://github.com/Abir777-software-developer/FalsifAI'
        },
        {
            name: 'Path-Pilot',
            tech: 'LangChain, Pinecone, JWT, React',
            description: 'Learning roadmap platform for beginners featuring a RAG system for PDF querying and personalized learning paths.',
            live: 'https://pathpilot-frontend-n37p.onrender.com/',
            github: 'https://github.com/Abir777-software-developer/Pathpilot'
        },
        {
            name: 'Whisp-r',
            tech: 'Socket.io, Node.js, Express, React',
            description: 'Real-time chat application supporting one-to-one and group messaging with secure authentication.',
            live: 'https://whispr-frontend-tkm3.onrender.com/',
            github: 'https://github.com/Abir777-software-developer/Whispr'
        }
    ];

    return (
        <section id="projects" className="projects-section container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-header"
            >
                <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
                <div className="title-underline"></div>
            </motion.div>

            <div className="projects-grid">
                {projectsData.map((project, index) => (
                    <motion.div
                        key={project.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="project-card glass-card"
                    >
                        <div className="project-icon-box">
                            <Code size={30} className="accent-text" />
                        </div>
                        <h3 className="project-name">{project.name}</h3>
                        <span className="project-tech">{project.tech}</span>
                        <p className="project-desc">{project.description}</p>

                        <div className="project-links">
                            <a href={project.live} className="btn-primary btn-sm" target="_blank" rel="noreferrer">
                                Live Demo <ExternalLink size={16} />
                            </a>
                            <a href={project.github} className="btn-secondary btn-sm" target="_blank" rel="noreferrer">
                                GitHub <Github size={16} />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
