import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Cpu, Cloud, Settings } from 'lucide-react';
import '../styles/Skills.css';

const Skills = () => {
    const skillsData = [
        {
            category: 'Languages',
            icon: <Code2 />,
            items: ['Java', 'JavaScript']
        },
        {
            category: 'Frameworks',
            icon: <Layout />,
            items: ['ReactJS', 'NodeJS', 'Express.js']
        },
        {
            category: 'Databases',
            icon: <Database />,
            items: ['SQL', 'Pinecone']
        },
        {
            category: 'AI/GenAI',
            icon: <Cpu />,
            items: ['LangChain', 'RAG', 'Hugging Face API']
        },
        {
            category: 'Cloud',
            icon: <Cloud />,
            items: ['AWS EC2', 'S3', 'CloudFront']
        },
        {
            category: 'Tools',
            icon: <Settings />,
            items: ['VS Code', 'Vercel', 'Postman']
        }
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
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="skills-section container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-header"
            >
                <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
                <div className="title-underline"></div>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="skills-grid"
            >
                {skillsData.map((skill, index) => (
                    <motion.div
                        key={skill.category}
                        variants={itemVariants}
                        className="skill-card glass-card"
                    >
                        <div className="skill-icon-wrapper">
                            <div className="skill-category-icon">{skill.icon}</div>
                            <h3 className="skill-category-name">{skill.category}</h3>
                        </div>
                        <div className="skill-tags">
                            {skill.items.map(item => (
                                <span key={item} className="skill-tag">{item}</span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
