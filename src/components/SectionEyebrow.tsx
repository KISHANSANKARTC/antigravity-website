import React from 'react';
import './SectionEyebrow.css';

interface SectionEyebrowProps {
  text: string;
  large?: boolean;
}

const SectionEyebrow: React.FC<SectionEyebrowProps> = ({ text, large }) => {
  return (
    <div className={`section-eyebrow ${large ? 'eyebrow-large' : ''}`}>
      <div className="eyebrow-logo-simple">
        <img src="/assets/footer.jpg" alt="Marc Ellis" />
      </div>


      <span className="eyebrow-text text-mono">{text}</span>
    </div>
  );
};

export default SectionEyebrow;
