import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState(null); // 'sending', 'success', 'error'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Environment variables from .env file
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            console.error('EmailJS credentials missing. Check your .env file and restart the server.');
            setStatus('error');
            return;
        }

        emailjs.sendForm(serviceId, templateId, formRef.current, {
            publicKey: publicKey,
        })
            .then(() => {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus(null), 5000);
            }, (error) => {
                console.error('EmailJS error:', error);
                setStatus('error');
                setTimeout(() => setStatus(null), 5000);
            });
    };

    return (
        <section id="contact" className="contact-section container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-header"
            >
                <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
                <div className="title-underline"></div>
            </motion.div>

            <div className="contact-container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="contact-card glass-card"
                >
                    <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="How can I help you?"
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className={`btn-primary submit-btn ${status === 'sending' ? 'loading' : ''}`}
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? 'Sending...' : (
                                <>Send Message <Send size={18} /></>
                            )}
                        </button>

                        {status === 'success' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="form-msg success">
                                <CheckCircle size={20} /> Message sent successfully!
                            </motion.div>
                        )}
                        {status === 'error' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="form-msg error">
                                <AlertCircle size={20} /> Failed to send message. Please try again.
                            </motion.div>
                        )}
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
