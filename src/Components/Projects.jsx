import React from 'react';

function Projects() {
  // Projects ki list (Array of Objects)
  const myProjects = [
    { title: "Portfolio Website", desc: "Built with React and Vite", link: "#" },
    { title: "Java Console App", desc: "A simple management system", link: "#" },
    { title: "E-commerce UI", desc: "Frontend design using HTML/CSS", link: "#" }
  ];

  return (
    <section style={{ padding: '60px 20px', backgroundColor: '#282c34', color: 'white' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px', color: '#61dafb' }}>
        My Projects
      </h2>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        flexWrap: 'wrap' 
      }}>
        {myProjects.map((project, index) => (
          <div key={index} style={{
            background: '#1a1a1a',
            padding: '20px',
            borderRadius: '15px',
            width: '280px',
            border: '1px solid #444',
            textAlign: 'left'
          }}>
            <h3 style={{ color: '#61dafb', marginTop: '0' }}>{project.title}</h3>
            <p style={{ color: '#abb2bf' }}>{project.desc}</p>
            <a href={project.link} style={{ 
              color: '#61dafb', 
              textDecoration: 'none', 
              fontWeight: 'bold',
              fontSize: '0.9rem' 
            }}>
              View Details →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;