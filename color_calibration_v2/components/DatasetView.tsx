
import React from 'react';
import { CalibrationEntry } from '../types';
import Button from './Button';
import ColorDisplay from './ColorDisplay';
import { PlusIcon, DownloadIcon, ChevronRightIcon } from './Icons';

interface DatasetViewProps {
  entries: CalibrationEntry[];
  onAddNew: () => void;
}

const DatasetView: React.FC<DatasetViewProps> = ({ entries, onAddNew }) => {
  const exportDataset = () => {
    if (entries.length === 0) {
      alert("Dataset is empty. Add some entries first.");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(entries, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "calibration_dataset.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Calibration Dataset</h2>
            <p className="text-gray-400 mt-1">A collection of captured color samples.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button onClick={exportDataset} variant="secondary" className="w-1/2 md:w-auto" disabled={entries.length === 0}>
            <DownloadIcon className="w-5 h-5 mr-2" />
            Export JSON
          </Button>
          <Button onClick={onAddNew} className="w-1/2 md:w-auto">
            <PlusIcon className="w-5 h-5 mr-2" />
            Add New Sample
          </Button>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-16 px-6 bg-gray-800/50 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold text-white">Your Dataset is Empty</h3>
          <p className="text-gray-400 mt-2">Click "Add New Sample" to start building your color calibration dataset.</p>
        </div>
      ) : (
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 shadow-md">
          <ul className="divide-y divide-gray-700">
            {entries.map(entry => (
              <li key={entry.id} className="p-4 hover:bg-gray-700/50 transition-colors duration-200">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <img src={entry.capturedImage} alt="Captured Swatch" className="w-16 h-16 rounded-md object-cover border-2 border-gray-600" />
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                        <div className="col-span-2 md:col-span-1">
                            <div className="font-bold text-lg text-white">{entry.trueColorName}</div>
                            <div className="text-sm text-gray-400">{entry.lightSource} @ {entry.lightIntensity}%</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <ColorDisplay hex={entry.trueColorHex} label="True" />
                            <ChevronRightIcon className="w-6 h-6 text-gray-500" />
                            <ColorDisplay hex={entry.detectedColorHex} label="Detected" />
                        </div>
                    </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DatasetView;
