export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Farmer' | 'Consultant' | 'Admin' | 'Researcher';
  avatarUrl: string;
};

export type Farm = {
  id: string;
  name: string;
  area_ha: number;
  crop_type: string;
  soil_type: string;
  location: {
    lat: number;
    lng: number;
  };
};

export type Device = {
  id: string;
  farm_id: string;
  type: 'Moisture Sensor' | 'Temperature Sensor' | 'EC Sensor' | 'pH Sensor' | 'Water Meter' | 'Pump' | 'Valve';
  status: 'online' | 'offline' | 'error';
  last_seen: string;
};

export type SensorReading = {
  id: string;
  timestamp: Date;
  value: number;
  unit: string;
};

export type Recommendation = {
  id: string;
  date: string;
  irrigation_volume_l: number;
  fertilizer_dose_kg: number;
  confidence: number;
  reason: string;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
};
