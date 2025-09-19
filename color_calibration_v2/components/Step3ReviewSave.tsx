
import React from 'react';
import { NewCalibrationData } from '../types';
import Button from './Button';
import ColorDisplay from './ColorDisplay';
import { CheckIcon, ArrowLeftIcon } from './Icons';

interface Step3Props {
  data: NewCalibrationData;
  onSave: () => void;
  onRetake: () => void;
  onCancel: () => void;
}

const InfoRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="flex justify-between items-center py-3">
        <span className="text-gray-400">{label}</span>
        <span className="font-semibold text-white">{children}</span>
    </div>
);

const Step3ReviewSave: React.FC<Step3Props> = ({ data, onSave, onRetake, onCancel }) => {
  return (
    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 shadow-xl">
      <h2 className="text-2xl font-bold mb-1 text-white">Step 3: Review & Save</h2>
      <p className="text-gray-400 mb-6">Confirm the details of your calibration sample before saving.</p>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
            <img src={data.capturedImage} alt="Captured Swatch" className="w-full rounded-lg object-cover aspect-square border-2 border-gray-600" />
        </div>
        <div className="md:w-2/3">
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <InfoRow label="True Color Name">{data.trueColorName}</InfoRow>
                <div className="border-t border-gray-700"></div>
                <InfoRow label="Light Source">{data.lightSource}</InfoRow>
                <div className="border-t border-gray-700"></div>
                <InfoRow label="Light Intensity">{data.lightIntensity}%</InfoRow>
            </div>
            <div className="mt-6 flex items-center justify-around gap-4 text-center">
                <ColorDisplay hex={data.trueColorHex} label="True Color" showHex={true} />
                <div>
                    <svg className="w-8 h-8 text-gray-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
                <ColorDisplay hex={data.detectedColorHex} label="Detected Color" showHex={true} />
            </div>
        </div>
      </div>

      <div className="flex justify-between gap-4 pt-6 mt-6 border-t border-gray-700">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <div className="flex gap-4">
          <Button type="button" variant="secondary" onClick={onRetake}>
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Retake Photo
          </Button>
          <Button onClick={onSave}>
            <CheckIcon className="w-5 h-5 mr-2" />
            Save to Dataset
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Step3ReviewSave;
