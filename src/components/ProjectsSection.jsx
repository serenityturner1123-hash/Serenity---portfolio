import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import './ProjectsSection.css';

const projects = [
  {
    id: 1,
    title: 'FaithConnect',
    description: 'A secure database management system designed for effectively keeping up with organized church files and administrative records.',
    tech: ['SQL', 'Database Management'],
    github: 'https://github.com',
    live: 'https://example.com'
  },
  {
    id: 2,
    title: 'VoiceBridge: Connecting Students and Administration',
    description: 'A dedicated platform designed to bridge the gap between students and administrative staff, facilitating better campus communication and feedback.',
    tech: ['HTML', 'CSS', 'UI/UX'],
    github: 'https://github.com',
    live: 'https://example.com'
  }
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Technical Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <Code size={20} /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                  <ExternalLink size={20} /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ProjectsSection;
