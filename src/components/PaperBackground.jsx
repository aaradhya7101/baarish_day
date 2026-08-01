import React from 'react';

export const PaperBackground = ({ children, className = '' }) => {
  return (
    <div className={`min-h-screen relative overflow-hidden bg-paper-100 ${className}`}>
      {/* Decorative SVG Coffee Stains */}
      <div className="absolute top-12 left-[-40px] opacity-25 pointer-events-none select-none">
        <svg width="220" height="220" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="80" stroke="#705843" strokeWidth="8" strokeDasharray="15 5 35 5 5 10" />
          <circle cx="102" cy="98" r="72" stroke="#705843" strokeWidth="3" opacity="0.5" />
        </svg>
      </div>

      <div className="absolute bottom-16 right-[-50px] opacity-20 pointer-events-none select-none">
        <svg width="300" height="300" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="85" stroke="#3D2F24" strokeWidth="12" strokeDasharray="40 10 20 8" />
          <circle cx="95" cy="105" r="70" stroke="#3D2F24" strokeWidth="4" opacity="0.6" />
        </svg>
      </div>

      {/* Grid Lines Subtle Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `linear-gradient(to right, #EAE1CB 1px, transparent 1px),
                            linear-gradient(to bottom, #EAE1CB 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};