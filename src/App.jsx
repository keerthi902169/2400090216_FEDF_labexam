import React from "react";
import "./App.css";

function App() {
  return (
    <>
      <header>
        <h1>N.Keerthi</h1>
        <p>🌟 Student at KL University | Aspiring Web Developer</p>
      </header>

      <main>
        <section className="intro">
          <h2>About Me</h2>
          <p>
            Hello! I’m Keerthi, a Computer Science & Information technology student passionate about web
            development, AI, and creative design. I love building interactive
            websites and exploring new technologies.
          </p>
        </section>

        <section className="projects">
          <h2>My Projects</h2>
          <div className="project-grid">
            <div className="project-card">
              <h3>🌐 People’s Voice</h3>
              <p>
                A platform connecting citizens and politicians, promoting
                transparent communication and public participation.
              </p>
            </div>

            <div className="project-card">
              <h3>💻 Portfolio Website</h3>
              <p>
                My personal portfolio built with React, featuring responsive
                design and smooth animations.
              </p>
            </div>

            <div className="project-card">
              <h3>🤖 AI Chat Assistant</h3>
              <p>
                A simple chatbot that provides college information using
                JavaScript and API integration.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2025 N.keerthi| KL University</p>
      </footer>
    </>
  );
}

export default App;
