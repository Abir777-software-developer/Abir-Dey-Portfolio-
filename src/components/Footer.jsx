import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-logo">
                    <span className="gradient-text">Abir</span>Dey
                </div>
                <p className="copyright">© 2026 Abir Dey. All rights reserved.</p>
                <div className="footer-socials">
                    <a href="https://github.com/Abir777-software-developer" target="_blank" rel="noreferrer"><Github size={20} /></a>
                    <a href="https://www.linkedin.com/in/abirdey2004" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                    <a href="mailto:deyrup32@gmail.com"><Mail size={20} /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
