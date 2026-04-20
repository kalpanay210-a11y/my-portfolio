import React from 'react';

function Contact() {
  return (
    <section style={{ 
      padding: '80px 20px', 
      backgroundColor: '#1a1a1a', 
      textAlign: 'center',
      color: 'white' 
    }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#61dafb' }}>Get In Touch</h2>
      <p style={{ fontSize: '1.2rem', color: '#abb2bf', marginBottom: '40px' }}>
        I'm currently looking for new opportunities. My inbox is always open!
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
        {/* Email Link */}
        <a href="mailto:your-email@gmail.com" style={{
          padding: '15px 30px',
          border: '2px solid #61dafb',
          borderRadius: '5px',
          color: '#61dafb',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>
          Say Hello
        </a>
        
        {/* LinkedIn ya GitHub Link */}
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{
          padding: '15px 30px',
          backgroundColor: '#61dafb',
          color: '#282c34',
          borderRadius: '5px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;