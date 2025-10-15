import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A responsive personal portfolio site built using React JS and CSS3.'
  },
  {
    title: 'Smart Home Automation',
    description: 'Embedded project for automating home appliances with ESP32.'
  }
];

const Projects = () => (
  <section className="projects">
    <h2>My Projects</h2>
    <div className="project-list">
      {projects.map((proj, i) => (
        <div key={i} className="project-card">
          <h3>{proj.title}</h3>
          <p>{proj.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
