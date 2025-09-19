
import React from 'react';

interface ColorDisplayProps {
  hex: string;
  label: string;
  showHex?: boolean;
}

const ColorDisplay: React.FC<ColorDisplayProps> = ({ hex, label, showHex = false }) => {
  return (
    <div className="text-center">
      <div
        className="w-16 h-16 md:w-20 md:h-20 rounded-lg shadow-md border-2 border-gray-600 mx-auto"
        style={{ backgroundColor: hex }}
      ></div>
      <p className="mt-2 text-sm font-semibold text-white">{label}</p>
      {showHex && <p className="text-xs text-gray-400 font-mono">{hex.toUpperCase()}</p>}
    </div>
  );
};

export default ColorDisplay;
