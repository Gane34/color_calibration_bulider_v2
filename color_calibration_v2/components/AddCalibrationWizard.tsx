
import React, { useState } from 'react';
import { NewCalibrationData, LightSource } from '../types';
import Step1DefineColor from './Step1DefineColor';
import Step2CaptureSwatch from './Step2CaptureSwatch';
import Step3ReviewSave from './Step3ReviewSave';

interface AddCalibrationWizardProps {
  onSave: (data: NewCalibrationData) => void;
  onCancel: () => void;
}

const AddCalibrationWizard: React.FC<AddCalibrationWizardProps> = ({ onSave, onCancel }) => {
  const [step, setStep] = useState(1);
  const [newData, setNewData] = useState<Partial<NewCalibrationData>>({
    trueColorHex: '#FFFFFF',
    trueColorName: '',
    lightSource: LightSource.DAYLIGHT,
    lightIntensity: 50
  });

  const handleStep1Next = (name: string, hex: string) => {
    setNewData(prev => ({ ...prev, trueColorName: name, trueColorHex: hex }));
    setStep(2);
  };

  const handleStep2Next = (image: string, detectedHex: string, source: LightSource, intensity: number) => {
    setNewData(prev => ({ ...prev, capturedImage: image, detectedColorHex: detectedHex, lightSource: source, lightIntensity: intensity }));
    setStep(3);
  };
  
  const handleBackToStep2 = () => {
    setNewData(prev => ({ ...prev, capturedImage: undefined, detectedColorHex: undefined }));
    setStep(2);
  }

  const handleSave = () => {
    onSave(newData as NewCalibrationData);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1DefineColor onNext={handleStep1Next} initialData={newData} onCancel={onCancel} />;
      case 2:
        return <Step2CaptureSwatch onNext={handleStep2Next} colorName={newData.trueColorName || 'swatch'} onCancel={onCancel} />;
      case 3:
        return <Step3ReviewSave data={newData as NewCalibrationData} onSave={handleSave} onRetake={handleBackToStep2} onCancel={onCancel} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
        {renderStep()}
    </div>
  );
};

export default AddCalibrationWizard;
