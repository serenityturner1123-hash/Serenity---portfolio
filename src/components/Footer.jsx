import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ padding: '2rem 0', textAlign: 'center', backgroundColor: 'var(--bg-color)', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)' }}>
      <p style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px' }}>
        Built with <Heart size={16} color="var(--accent-color)" /> by a CS Student
      </p>
      <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>© {new Date().getFullYear()} CS Portfolio. All rights reserved.</p>
    </footer>
  );
};
export default Footer;
