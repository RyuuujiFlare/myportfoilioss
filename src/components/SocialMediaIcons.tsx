import React from 'react';
import { FaPhone, FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaEnvelope } from 'react-icons/fa';

interface SocialIconProps {
  href: string;
  icon: React.ElementType; 
  color: string;
  label: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ href, icon: Icon, color, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="flex flex-col items-center justify-center p-4 rounded-lg transition-transform hover:scale-105"
    aria-label={label} 
  >
    <Icon className="w-16 h-16 mb-2" style={{ color: color }} />
    
    <span className="mt-2 text-sm text-gray-200 font-semibold text-center">
        {label}
    </span>
  </a>
);

export const SocialMediaIconsComponent: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 p-6 max-w-2xl mx-auto">
      
      <SocialIcon href="tel:+639606824331" icon={FaPhone} color="white" label="09606824331" />

      <SocialIcon href="https://www.facebook.com/share/1H7A5FahgD/" icon={FaFacebook} color="#1877F2" label="Facebook" />
      <SocialIcon href="https://www.instagram.com/numertorres?igsh=YjNtaHRqaWVhaXpk&utm_source=ig_contact_invite" icon={FaInstagram} color="url(#instagram-gradient)" label="Instagram" />
      <SocialIcon href="https://twitter.com/RyeJan123" icon={FaTwitter} color="white" label="X (Twitter)" />
      <SocialIcon href="https://www.linkedin.com/in/rye-jan" icon={FaLinkedin} color="#0A66C2" label="LinkedIn" />
      <SocialIcon href="mailto:numerjanb@gmail.com" icon={FaEnvelope} color="white" label="numerjanb@gmail.com" />
      
      <svg width="0" height="0">
        <defs>
          <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#feda75'}} />
            <stop offset="25%" style={{stopColor: '#fa7e1e'}} />
            <stop offset="50%" style={{stopColor: '#d62976'}} />
            <stop offset="75%" style={{stopColor: '#962fbf'}} />
            <stop offset="100%" style={{stopColor: '#4f5bd5'}} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default SocialMediaIconsComponent;