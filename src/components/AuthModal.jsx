import React from 'react';
import { X } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-dialog" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="demo-title">
        <div className="modal-header">
          <h2 id="demo-title">Explore a sample household</h2>
          <button className="close-modal" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="modal-body">
          <p>Real accounts, OTPs, passwords and identity verification are disabled. The sample profile contains fictional data and is held in browser memory only.</p>
          <p>Do not enter actual citizen information or upload real documents.</p>
          <button className="btn btn-primary" onClick={() => { onLoginSuccess(); onClose(); }}>Open fictional demo profile</button>
        </div>
      </div>
    </div>
  );
}
