import React from 'react';

export default function Onboarding({ onComplete }) {
  return (
    <section className="view-section animate-fade-in">
      <div className="glass-card" style={{ maxWidth: 640, margin: '2rem auto', padding: '2rem' }}>
        <h2>Welfare passport demo</h2>
        <p>Actual registration and identity verification are disabled. Open a pre-filled, fictional sample to explore the family dashboard.</p>
        <p>No personal information, Aadhaar, bank details, OTPs or passwords are collected.</p>
        <button className="btn btn-primary" onClick={() => onComplete()}>Explore fictional household</button>
      </div>
    </section>
  );
}
