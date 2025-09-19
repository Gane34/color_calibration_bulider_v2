
import React, { useState, useCallback } from 'react';
import { CalibrationEntry, NewCalibrationData } from './types';
import DatasetView from './components/DatasetView';
import AddCalibrationWizard from './components/AddCalibrationWizard';
import Header from './components/Header';

const App: React.FC = () => {
  const [calibrationEntries, setCalibrationEntries] = useState<CalibrationEntry[]>([]);
  const [isAddingNew, setIsAddingNew] = useState<boolean>(false);

  const handleSaveEntry = useCallback((newData: NewCalibrationData) => {
    const newEntry: CalibrationEntry = {
      id: new Date().toISOString(),
      ...newData,
    };
    setCalibrationEntries(prevEntries => [...prevEntries, newEntry]);
    setIsAddingNew(false);
  }, []);

  const handleCancel = useCallback(() => {
    setIsAddingNew(false);
  }, []);
  
  const handleStartAddNew = useCallback(() => {
    setIsAddingNew(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {isAddingNew ? (
          <AddCalibrationWizard onSave={handleSaveEntry} onCancel={handleCancel} />
        ) : (
          <DatasetView entries={calibrationEntries} onAddNew={handleStartAddNew} />
        )}
      </main>
    </div>
  );
};

export default App;
