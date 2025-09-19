
import React, { useState } from 'react';
import { NewCalibrationData } from '../types';
import Button from './Button';

interface Step1Props {
  onNext: (name: string, hex: string) => void;
  onCancel: () => void;
  initialData: Partial<NewCalibrationData>;
}

const Step1DefineColor: React.FC<Step1Props> = ({ onNext, onCancel, initialData }) => {
  const [name, setName] = useState(initialData.trueColorName || '');
  const [hex, setHex] = useState(initialData.trueColorHex || '#FFFFFF');

  const canProceed = name.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canProceed) {
      onNext(name, hex);
    }
  };

  return (
    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 shadow-xl">
      <h2 className="text-2xl font-bold mb-1 text-white">Step 1: Define True Color</h2>
      <p className="text-gray-400 mb-6">Select the known, true color of the swatch you are about to photograph.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-shrink-0">
                <label htmlFor="color-picker" className="block text-sm font-medium text-gray-300 mb-2">Color</label>
                <input
                    id="color-picker"
                    type="color"
                    value={hex}
                    onChange={(e) => setHex(e.target.value)}
                />
            </div>
            <div className="w-full space-y-4">
                <div>
                    <label htmlFor="color-name" className="block text-sm font-medium text-gray-300 mb-2">Color Name</label>
                    <input
                        id="color-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., 'True Red', 'Calibration White'"
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    />
                </div>
                <div>
                    <label htmlFor="color-hex" className="block text-sm font-medium text-gray-300 mb-2">Hex Value</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">#</span>
                        <input
                            id="color-hex"
                            type="text"
                            value={hex.substring(1).toUpperCase()}
                            onChange={(e) => setHex(`#${e.target.value.replace(/[^0-9a-fA-F]/g, '').substring(0, 6)}`)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-md pl-7 pr-3 py-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                        />
                    </div>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-gray-700">
          <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={!canProceed}>Next: Capture Photo</Button>
        </div>
      </form>
    </div>
  );
};

export default Step1DefineColor;
