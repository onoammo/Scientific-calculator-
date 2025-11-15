
import React from 'react';

interface DisplayProps {
  value: string;
}

const Display: React.FC<DisplayProps> = ({ value }) => {
  const displayFontSize = value.length > 9 ? 'text-4xl' : 'text-6xl';

  return (
    <div className="bg-slate-900/50 text-white p-6 rounded-t-xl text-right">
      <div 
        className={`font-mono break-all transition-all duration-200 ${displayFontSize}`} 
        style={{ minHeight: '72px' }}
      >
        {value}
      </div>
    </div>
  );
};

export default Display;
