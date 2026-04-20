import React from 'react';

function Skills() {
  // Ye ek array hai jisme aapke saare skills hain
  const skillsList = ["Java", "React", "JavaScript", "HTML/CSS", "Git", "SQL"];

  return (
    <section style={{ padding: '50px 20px', backgroundColor: '#282c34', color: 'white', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', color: '#61dafb' }}>My Skills</h2>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '15px', 
        flexWrap: 'wrap' 
      }}>
        {/* .map() function har skill ke liye ek naya 'box' banayega */}
        {skillsList.map((skill, index) => (
          <div key={index} style={{
            padding: '15px 30px',
            border: '2px solid #61dafb',
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            transition: '0.3s'
          }}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;