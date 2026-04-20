import React from 'react';

function Hero() {
  return (
    <section style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: '#282c34',
      color: 'white',
      textAlign: 'center',
      padding: '40px' // Thodi padding badha di
    }}>
      {/* Margin Bottom se ye niche wale text ko dhakke marega */}
      <h1 style={{ 
        fontSize: '4rem', 
        marginBottom: '20px', 
        marginTop: '0' 
      }}>
        Hi, I'm <span style={{ color: '#61dafb' }}>Kalpana</span>
      </h1>
      
      {/* Isme bhi margin bottom daala hai */}
      <p style={{ 
        fontSize: '1.5rem', 
        color: '#abb2bf', 
        marginBottom: '30px',
        marginTop: '0'
      }}>
        Full Stack Developer in the making.
      </p>

      <button style={{ 
        padding: '12px 24px', 
        fontSize: '1rem', 
        backgroundColor: '#61dafb', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}>
        View My Work
      </button>
    </section>
  );
}

export default Hero;