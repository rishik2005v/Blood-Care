import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert(data.message || 'Message sent!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      alert('Error sending message.');
    }
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p>Have questions? We're here to help.</p>

      <div className="contact-cards">
        <div className="card">
          <h4>Phone</h4>
          <p>+91 9177670003</p>
        </div>
        <div className="card">
          <h4>Email</h4>
          <p>Kitss@lifeshare.com</p>
        </div>
        <div className="card">
          <h4>Address</h4>
          <p>Kitss Blood Donation<br />Karimnagar District,505468</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;