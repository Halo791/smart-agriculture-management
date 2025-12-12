import type { User, Farm, Device, Recommendation, Notification, SensorReading } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'John Farmer',
  email: 'john.farmer@example.com',
  role: 'Farmer',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

export const mockFarms: Farm[] = [
  {
    id: 'farm-1',
    name: 'Green Valley',
    area_ha: 50,
    crop_type: 'Corn',
    soil_type: 'Loam',
    location: { lat: 34.0522, lng: -118.2437 },
  },
  {
    id: 'farm-2',
    name: 'Sunny Meadows',
    area_ha: 120,
    crop_type: 'Wheat',
    soil_type: 'Clay',
    location: { lat: 36.7783, lng: -119.4179 },
  },
  {
    id: 'farm-3',
    name: 'Hillside Orchard',
    area_ha: 25,
    crop_type: 'Apples',
    soil_type: 'Sandy Loam',
    location: { lat: 47.6062, lng: -122.3321 },
  },
];

export const mockDevices: Device[] = [
  { id: 'dev-1', farm_id: 'farm-1', type: 'Pump', status: 'online', last_seen: '2024-05-21T10:00:00Z' },
  { id: 'dev-2', farm_id: 'farm-1', type: 'Moisture Sensor', status: 'online', last_seen: '2024-05-21T10:00:00Z' },
  { id: 'dev-3', farm_id: 'farm-2', type: 'Valve', status: 'offline', last_seen: '2024-05-20T18:30:00Z' },
  { id: 'dev-4', farm_id: 'farm-3', type: 'EC Sensor', status: 'error', last_seen: '2024-05-21T09:45:00Z' },
  { id: 'dev-5', farm_id: 'farm-2', type: 'Pump', status: 'online', last_seen: '2024-05-21T10:00:00Z' },
];

export const mockUsers: User[] = [
    mockUser,
    { id: 'user-2', name: 'Dr. Agronomist', email: 'consult@agri.com', role: 'Consultant', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' },
    { id: 'user-3', name: 'Admin Operator', email: 'admin@agri.com', role: 'Admin', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704f' },
    { id: 'user-4', name: 'Researcher', email: 'research@agri.com', role: 'Researcher', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704g' },
]

export const mockRecommendations: Recommendation[] = [
  { id: 'rec-1', date: '2024-05-21', irrigation_volume_l: 500, fertilizer_dose_kg: 20, confidence: 0.87, reason: 'Low soil moisture detected.' },
  { id: 'rec-2', date: '2024-05-20', irrigation_volume_l: 450, fertilizer_dose_kg: 0, confidence: 0.92, reason: 'High temperature forecast.' },
  { id: 'rec-3', date: '2024-05-19', irrigation_volume_l: 0, fertilizer_dose_kg: 25, confidence: 0.75, reason: 'Nutrient levels are low.' },
];

export const mockNotifications: Notification[] = [
  { id: 'notif-1', title: 'Low Moisture Alert', description: 'Moisture level at Green Valley is below 20%.', date: '2024-05-21T08:00:00Z', read: false },
  { id: 'notif-2', title: 'Device Offline', description: 'Pump at Sunny Meadows has been offline for 2 hours.', date: '2024-05-21T07:30:00Z', read: false },
  { id: 'notif-3', title: 'Recommendation Applied', description: 'Irrigation schedule for Hillside Orchard has been applied.', date: '2024-05-20T09:00:00Z', read: true },
];

export const mockSensorData = {
    moisture: { value: 25, unit: '%' },
    temperature: { value: 22, unit: '°C' },
    ec: { value: 1.5, unit: 'dS/m' },
    ph: { value: 6.8, unit: '' },
};

export const mockHistoricalData: SensorReading[] = Array.from({ length: 30 }, (_, i) => ({
  id: `hs-${i}`,
  timestamp: new Date(new Date().setDate(new Date().getDate() - 30 + i)),
  value: 20 + Math.random() * 15 + (i / 5),
  unit: '%',
}));
