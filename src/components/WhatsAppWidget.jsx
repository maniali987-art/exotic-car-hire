import React, { useState } from 'react';
import './WhatsAppWidget.css';

function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = '966574317548';
  const defaultMessage = 'Hello, I want to book transport for Makkah / Madinah.';

  const handleStartChat = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="wa-widget-wrapper">
      {/* Chat Popup Box */}
      {isOpen && (
        <div className="wa-chat-box">
          {/* Header */}
          <div className="wa-header">
            <div className="wa-profile">
              <div className="wa-avatar-wrap">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
                  alt="Customer Support" 
                  className="wa-avatar"
                />
                <span className="wa-online-dot"></span>
              </div>
              <div className="wa-info">
                <h4>Support Team</h4>
                <p>Typically replies within a min</p>
              </div>
            </div>
            <button className="wa-close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {/* Chat Body */}
          <div className="wa-body">
            <div className="wa-message-bubble">
              <span className="wa-sender">Support</span>
              <p>Hi there! 👋<br />How can I help you with your transport today?</p>
              <span className="wa-time">Just now</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="wa-footer">
            <button className="wa-start-chat-btn" onClick={handleStartChat}>
              {/* WhatsApp icon in Button */}
              <svg className="wa-btn-svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="#ffffff" d="M12.031 2c-5.511 0-9.989 4.478-9.989 9.989 0 1.758.455 3.47 1.32 4.981l-1.402 5.118 5.232-1.371c1.464.797 3.109 1.218 4.795 1.219H12c5.51 0 9.989-4.478 9.989-9.989 0-2.67-1.04-5.179-2.929-7.069C17.172 3.039 14.673 2 12.031 2zm6.39 14.122c-.272.766-1.583 1.396-2.181 1.451-.557.051-1.282.083-2.07-.174-3.136-1.018-5.263-4.143-5.421-4.351-.157-.208-1.272-1.696-1.272-3.236 0-1.54.805-2.296 1.09-2.585.285-.289.624-.361.832-.361.208 0 .416.002.597.01.187.009.439-.071.688.528.256.611.874 2.13.949 2.285.076.156.126.337.022.545-.104.208-.157.337-.312.518-.156.182-.328.406-.469.544-.157.155-.32.324-.138.636.182.311.808 1.329 1.734 2.155.933.832 1.716 1.089 2.029 1.218.312.129.495.109.681-.104.187-.213.805-.935.981-1.221.176-.286.353-.239.597-.146.244.093 1.547.728 1.812.859.266.13.442.195.507.307.065.112.065.65-.207 1.417z"/>
              </svg>
              Start Chat
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button with Animated Pulsing WhatsApp Icon */}
      <button 
        className="wa-floating-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp Chat"
      >
        <svg className="wa-main-svg" viewBox="0 0 24 24" width="34" height="34">
          <path fill="#ffffff" d="M12.031 2c-5.511 0-9.989 4.478-9.989 9.989 0 1.758.455 3.47 1.32 4.981l-1.402 5.118 5.232-1.371c1.464.797 3.109 1.218 4.795 1.219H12c5.51 0 9.989-4.478 9.989-9.989 0-2.67-1.04-5.179-2.929-7.069C17.172 3.039 14.673 2 12.031 2zm6.39 14.122c-.272.766-1.583 1.396-2.181 1.451-.557.051-1.282.083-2.07-.174-3.136-1.018-5.263-4.143-5.421-4.351-.157-.208-1.272-1.696-1.272-3.236 0-1.54.805-2.296 1.09-2.585.285-.289.624-.361.832-.361.208 0 .416.002.597.01.187.009.439-.071.688.528.256.611.874 2.13.949 2.285.076.156.126.337.022.545-.104.208-.157.337-.312.518-.156.182-.328.406-.469.544-.157.155-.32.324-.138.636.182.311.808 1.329 1.734 2.155.933.832 1.716 1.089 2.029 1.218.312.129.495.109.681-.104.187-.213.805-.935.981-1.221.176-.286.353-.239.597-.146.244.093 1.547.728 1.812.859.266.13.442.195.507.307.065.112.065.65-.207 1.417z"/>
        </svg>
      </button>
    </div>
  );
}

export default WhatsAppWidget;