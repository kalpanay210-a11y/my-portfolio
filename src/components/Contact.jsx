import React, { useState } from 'react';

function Contact() {
    // 1. State: Form ka data yaad rakhne ke liye
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    // 2. Logic: Jab user type karega toh data update hoga
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // 3. Logic: Submit hone par kya hoga
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Aapka Data:", formData);
        alert(`Thank you ${formData.name}! Your message was sent.`);
        // Form ko khali karne ke liye:
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section style={{
            padding: '80px 20px',
            backgroundColor: '#1a1a1a',
            textAlign: 'center',
            color: 'white'
        }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#61dafb' }}>Get In Touch</h2>
            <p style={{ fontSize: '1.1rem', color: '#abb2bf', marginBottom: '30px' }}>
                Fill out the form below to contact me!
            </p>

            {/* --- CONTACT FORM START --- */}
            <form onSubmit={handleSubmit} style={{
                maxWidth: '500px',
                margin: '0 auto 40px auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
            }}>
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, height: '120px', resize: 'none' }}
                    required
                ></textarea>
                
                <button type="submit" style={{
                    padding: '12px',
                    backgroundColor: '#61dafb',
                    color: '#282c34',
                    border: 'none',
                    borderRadius: '5px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}>
                    Send Message
                </button>
            </form>
            {/* --- CONTACT FORM END --- */}

            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
                <a href="mailto:your-email@gmail.com" style={linkStyle}>Email Me</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={linkStyle}>LinkedIn</a>
            </div>
        </section>
    );
}

// Styling ke liye chote objects
const inputStyle = {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #333',
    backgroundColor: '#252525',
    color: 'white',
    fontSize: '1rem'
};

const linkStyle = {
    padding: '10px 20px',
    border: '1px solid #61dafb',
    borderRadius: '5px',
    color: '#61dafb',
    textDecoration: 'none',
    fontSize: '0.9rem'
};

export default Contact;