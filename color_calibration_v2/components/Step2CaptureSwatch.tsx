import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LightSource } from '../types';
import { LIGHT_SOURCES } from '../constants';
import Button from './Button';
import { CameraIcon, AlertTriangleIcon } from './Icons';

interface Step2Props {
  onNext: (image: string, detectedHex: string, source: LightSource, intensity: number) => void;
  onCancel: () => void;
  colorName: string;
}

const Step2CaptureSwatch: React.FC<Step2Props> = ({ onNext, onCancel, colorName }) => {
  const [lightSource, setLightSource] = useState<LightSource>(LightSource.DAYLIGHT);
  const [lightIntensity, setLightIntensity] = useState<number>(50);
  const [error, setError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera API is not supported by your browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play()
                .then(() => {
                    setIsCameraReady(true);
                })
                .catch(e => {
                    console.error("Video play failed:", e);
                    setError("Could not start camera preview. Autoplay may be disabled by your browser.");
                    setIsCameraReady(false);
                });
        }
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsCameraReady(false);
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setError("Camera permission was denied. Please allow access in your browser settings.");
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          setError("No suitable camera found. Please ensure one is connected and enabled.");
        } else {
          setError("Could not access camera. It might be in use by another application.");
        }
      } else {
        setError("Could not access camera. Please check permissions and ensure no other app is using it.");
      }
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);
  
  const toHex = (c: number) => c.toString(16).padStart(2, '0');

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    
    const width = video.videoWidth;
    const height = video.videoHeight;
    canvas.width = width;
    canvas.height = height;

    context.drawImage(video, 0, 0, width, height);
    
    const imageDataUrl = canvas.toDataURL('image/jpeg');
    
    const pixelData = context.getImageData(width / 2, height / 2, 1, 1).data;
    const detectedHex = `#${toHex(pixelData[0])}${toHex(pixelData[1])}${toHex(pixelData[2])}`;
    
    onNext(imageDataUrl, detectedHex, lightSource, lightIntensity);
  };

  return (
    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 shadow-xl">
      <h2 className="text-2xl font-bold mb-1 text-white">Step 2: Capture Photo of Swatch</h2>
      <p className="text-gray-400 mb-6">Point your camera at the '{colorName}' swatch. Align it within the target area.</p>

      <div className="space-y-6">
        <div className="relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden border-2 border-gray-700 flex items-center justify-center">
            <video ref={videoRef} muted autoPlay playsInline className="w-full h-full object-cover"></video>
            {!isCameraReady && !error && <div className="text-gray-400">Starting camera...</div>}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 border-4 border-dashed border-cyan-400/70 rounded-full"></div>
                <div className="absolute w-2 h-2 bg-cyan-400 rounded-full"></div>
            </div>
             {error && (
                <div className="absolute inset-0 bg-gray-900/80 flex flex-col items-center justify-center p-4 text-center">
                    <AlertTriangleIcon className="w-12 h-12 text-red-500 mb-4" />
                    <p className="text-red-400">{error}</p>
                </div>
            )}
        </div>
        
        <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="light-source" className="block text-sm font-medium text-gray-300 mb-2">Light Source</label>
                <select id="light-source" value={lightSource} onChange={(e) => setLightSource(e.target.value as LightSource)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500">
                    {LIGHT_SOURCES.map(source => <option key={source} value={source}>{source}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="light-intensity" className="block text-sm font-medium text-gray-300 mb-2">Light Intensity ({lightIntensity}%)</label>
                <input id="light-intensity" type="range" min="0" max="100" value={lightIntensity} onChange={(e) => setLightIntensity(Number(e.target.value))}
                    className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"/>
            </div>
        </div>

        <div className="flex justify-between items-center gap-4 pt-4 border-t border-gray-700">
            <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
            <Button onClick={handleCapture} disabled={!isCameraReady} className="w-48 justify-center">
                <CameraIcon className="w-5 h-5 mr-2" />
                Capture
            </Button>
        </div>
      </div>
    </div>
  );
};

export default Step2CaptureSwatch;