import React from 'react';

function Navbar() {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '1rem 2rem', 
      background: '#20232a', // Dark theme look
      color: '#61dafb', // React Blue color
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer' }}>
        KY Portfolio
      </div>
      <ul style={{ 
        display: 'flex', 
        gap: '20px', 
        listStyle: 'none',
        margin: 0,
        padding: 0
      }}>
        <li style={{ cursor: 'pointer' }}>Home</li>
        <li style={{ cursor: 'pointer' }}>About</li>
        <li style={{ cursor: 'pointer' }}>Skills</li>
        <li style={{ cursor: 'pointer' }}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;