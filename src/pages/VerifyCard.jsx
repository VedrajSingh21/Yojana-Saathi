import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function VerifyCard({ onLogin }) {
  return (
    <div className="view-section">
      <div className="glass-card" style={{ maxWidth: 600, margin: '3rem auto', padding: '2rem', textAlign: 'center' }}>
        <ShieldAlert size={48} aria-hidden="true" />
        <h2>Identity verification unavailable</h2>
        <p>This is an unofficial prototype, not an identity service. No citizen ID is looked up, transmitted or verified.</p>
        <button className="btn btn-primary" onClick={onLogin}>Explore the fictional demo</button>
      </div>
    </div>
  );
}
