
export enum LightSource {
  DAYLIGHT = 'Daylight',
  WARM_INCANDESCENT = 'Warm Incandescent',
  COOL_WHITE_LED = 'Cool White LED',
  FLUORESCENT = 'Fluorescent',
  OTHER = 'Other',
}

export interface CalibrationEntry {
  id: string;
  trueColorName: string;
  trueColorHex: string;
  capturedImage: string; // base64 data URL
  detectedColorHex: string;
  lightSource: LightSource;
  lightIntensity: number; // e.g., from 1 to 100
}

export interface NewCalibrationData {
    trueColorName: string;
    trueColorHex: string;
    capturedImage: string;
    detectedColorHex: string;
    lightSource: LightSource;
    lightIntensity: number;
}
