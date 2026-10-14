import React, { useState } from 'react';
import './BookingModal.css';

function BookingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Makkah to Madinah',
    vehicle: 'GMC Yukon XL',
    date: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `New Booking Request:%0A👤 Name: ${formData.name}%0A📞 Phone: ${formData.phone}%0A📍 Route: ${formData.service}%0A🚗 Vehicle: ${formData.vehicle}%0A📅 Date: ${formData.date}`;
    window.open(`https://wa.me/966574317548?text=${msg}`, '_blank');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Reserve Your Ride</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <input 
            type="text" 
            placeholder="Full Name" 
            required 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
          <input 
            type="tel" 
            placeholder="WhatsApp Number (e.g. +966...)" 
            required 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
          />
          
          <select onChange={(e) => setFormData({...formData, service: e.target.value})}>
            <option value="Jeddah Airport to Makkah">Jeddah Airport ➔ Makkah</option>
            <option value="Makkah to Madinah">Makkah ➔ Madinah</option>
            <option value="Madinah to Makkah">Madinah ➔ Makkah</option>
            <option value="Ziyarat Tour">Full Day Ziyarat Tour</option>
          </select>

          <select onChange={(e) => setFormData({...formData, vehicle: e.target.value})}>
            <option value="GMC Yukon XL">GMC Yukon XL (VIP SUV)</option>
            <option value="Toyota HiAce VIP">Toyota HiAce VIP (Family)</option>
            <option value="Toyota Camry / Sonata">Toyota Camry / Sonata</option>
            <option value="VIP Coaster / Bus">Coaster / Large Bus</option>
          </select>

          <input 
            type="date" 
            required 
            onChange={(e) => setFormData({...formData, date: e.target.value})} 
          />

          <button type="submit" className="modal-submit-btn">Confirm via WhatsApp</button>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;