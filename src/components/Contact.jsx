import React, { useState } from 'react';


function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Jeddah to Makkah',
    date: '',
    passengers: '1-4',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    
    // Form data ko WhatsApp message text mein convert karein
    const text = `*New Booking Request*%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Service:* ${formData.service}%0A` +
      `*Date:* ${formData.date}%0A` +
      `*Passengers:* ${formData.passengers}%0A` +
      `*Notes:* ${formData.message || 'None'}`;

    // Aapke footer wala Saudi number: +966 57 431 7548
    window.open(`https://wa.me/966574317548?text=${text}`, '_blank');
  };

  return (
    <section id="Contact" className="contact-section">
      <div className="contact-container">
        <div className="section-header">
          <h2>Book Your <span>Ride</span></h2>
          <p>Fill out the details below for instant confirmation via WhatsApp or Call.</p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-card">
            <h3>Quick Reservation</h3>
            
            <form onSubmit={handleWhatsAppSubmit} className="booking-form">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="e.g. Ali Ahmed" 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>WhatsApp / Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  placeholder="+966 / +92 ..." 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Select Route / Service</label>
                  <select name="service" value={formData.service} onChange={handleChange}>
                    <option value="Jeddah Airport to Makkah">Jeddah Airport to Makkah</option>
                    <option value="Makkah to Madinah VIP">Makkah to Madinah VIP</option>
                    <option value="Makkah Ziyarat Tour">Makkah Ziyarat Tour</option>
                    <option value="Madinah Ziyarat Tour">Madinah Ziyarat Tour</option>
                    <option value="Hourly / Custom Booking">Custom Transport</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Pickup Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    required 
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Passengers & Luggage</label>
                <select name="passengers" value={formData.passengers} onChange={handleChange}>
                  <option value="1-4 (Sedan)">1 to 4 Persons (Sedan)</option>
                  <option value="5-7 (GMC SUV)">5 to 7 Persons (GMC SUV)</option>
                  <option value="8-12 (Family Van)">8 to 12 Persons (Family Van)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Special Requests (Flight Number / Hotel Name)</label>
                <textarea 
                  name="message" 
                  rows="3" 
                  placeholder="Provide flight number or hotel location..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn-submit">
                Book via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;