import React from 'react';
import './HologramSection.css';

const HologramSection: React.FC = () => {
  return (
    <section className="hologram-section">
      <div className="hologram-canvas-container">
        {/* The 3D Digital Hologram is rendered globally in the background scene 
            for maximum performance and stability. 
            All UI text has been removed for a cleaner, cinematic look. */}
      </div>
    </section>
  );
};

export default HologramSection;
