import React, { useState } from 'react';
import './Page.css';

function Page() {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropLocation: '',
    date: '2026-10-14',
    time: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "966574317548";

    const message = `*--- LUXURY RIDE BOOKING REQUEST ---*
📍 *Pick-up Location:* ${formData.pickupLocation || 'Not specified'}
🏁 *Drop-off Location:* ${formData.dropLocation || 'Not specified'}
📅 *Date:* ${formData.date}
⏰ *Time:* ${formData.time || 'Not specified'}

Please confirm availability and share vehicle options.`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="booking-page-container">
      <div className="booking-grid">

        {/* LEFT COLUMN: Booking Form Card */}
        <div className="form-card">
          <h2 className="form-title">Make your trip</h2>

          <form onSubmit={handleBookingSubmit} className="booking-form">
            <div>
              <label className="form-label">PICK-UP LOCATION</label>
              <select
                name="pickupLocation"
                required
                value={formData.pickupLocation}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">Select Your Pick-up...</option>
                <option value="Jeddah Airport (JED)">Jeddah Airport (JED)</option>
                <option value="Madinah Airport (MED)">Madinah Airport (MED)</option>
                <option value="Makkah Hotel">Makkah Hotel</option>
                <option value="Madinah Hotel">Madinah Hotel</option>
                <option value="Haram Makkah">Haram Makkah</option>
                <option value="Masjid an-Nabawi">Masjid an-Nabawi</option>
              </select>
            </div>

            <div>
              <label className="form-label">DROP-OFF LOCATION</label>
              <select
                name="dropLocation"
                required
                value={formData.dropLocation}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">Select Your Drop-off...</option>
                <option value="Makkah Hotel">Makkah Hotel</option>
                <option value="Madinah Hotel">Madinah Hotel</option>
                <option value="Jeddah Airport (JED)">Jeddah Airport (JED)</option>
                <option value="Madinah Airport (MED)">Madinah Airport (MED)</option>
                <option value="Ziyarat Makkah">Ziyarat Makkah</option>
                <option value="Ziyarat Madinah">Ziyarat Madinah</option>
              </select>
            </div>

            <div className="form-row">
              <div>
                <label className="form-label">PICK-UP DATE</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">PICK-UP TIME</label>
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Book A Car Now 💬
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Better Way to Book Your Holy Ride */}
        <div className="info-section">
          <h2 className="info-heading">
            Better Way to Book <br />
            <span className="highlight-text">Your Holy Ride</span>
          </h2>

          <div className="steps-grid">
            <div>
              <div className="step-circle">📍</div>
              <h4 className="step-label">Choose Your Pickup Location</h4>
            </div>

            <div>
              <div className="step-circle">🤝</div>
              <h4 className="step-label">Select the Best Deal</h4>
            </div>

            <div>
              <div className="step-circle">🚘</div>
              <h4 className="step-label">Reserve Your Ride</h4>
            </div>
          </div>

          <button
            type="button"
            className="action-btn"
            onClick={() => {
              const el = document.querySelector('select[name="pickupLocation"]');
              if (el) el.focus();
            }}
          >
            Book Your Holy Ride
          </button>
        </div>

      </div>
    </div>
  );
}

export default Page;