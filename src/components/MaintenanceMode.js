import React from 'react';
import { AlertTriangle } from 'lucide-react';

const MaintenanceMode = ({ message }) => {
  return (
    <div className="maintenance-mode-container">
      <div className="maintenance-mode-content">
        <div className="maintenance-icon">
          <AlertTriangle size={48} />
        </div>
        <h1>Under Maintenance</h1>
        <p>{message || 'Site is under maintenance. Please check back later.'}</p>
      </div>
    </div>
  );
};

export default MaintenanceMode;