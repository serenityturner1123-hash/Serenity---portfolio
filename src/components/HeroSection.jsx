import React from 'react';
import { ArrowRight, Code, Globe, Mail } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section id="about" className="section hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Serenity Turner</span>
          </h1>
          <p className="hero-subtitle">
            I'm a 23-year-old Computer Science major from Huntsville, Alabama. I love building scalable software, solving complex problems, and creating clean, modern user interfaces.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
          </div>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon"><Code size={24}/></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon"><Globe size={24}/></a>
            <a href="mailto:email@example.com" className="social-icon"><Mail size={24}/></a>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="visual-block">
             <div className="shape shape-1"></div>
             <div className="shape shape-2"></div>
             <div className="shape shape-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
