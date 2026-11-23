export type ActiveView = 'home' | 'farm-management' | 'privacy' | 'contact';

export interface ContactTicket {
  id: string;
  name: string;
  email: string;
  category: 'bug_report' | 'feature_request' | 'design_inquiry' | 'general_support';
  urgency: 'low' | 'normal' | 'high' | 'critical';
  app: string;
  message: string;
  createdAt: string;
  status: 'received' | 'in_review' | 'resolved';
}

export interface FieldPlot {
  id: string;
  name: string;
  crop: string;
  acres: number;
  healthIndex: number; // 0 - 100 NDVI
  soilMoisture: number; // %
  stage: 'Seeding' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Ready for Harvest';
  lastInspected: string;
  irrigationStatus: 'Optimal' | 'Scheduled' | 'Deficit Alert';
}

export interface LivestockGroup {
  id: string;
  tagRange: string;
  breed: string;
  headCount: number;
  currentPasture: string;
  healthStatus: 'Excellent' | 'Monitoring' | 'Vaccine Due';
  avgWeightLbs: number;
  feedEfficiency: string;
}

export interface FarmEquipment {
  id: string;
  name: string;
  model: string;
  status: 'Active in Field' | 'Standby' | 'Maintenance Due';
  fuelLevel: number; // %
  engineHours: number;
  telemetry: 'Connected' | 'Offline Sync';
  nextServiceHours: number;
}
