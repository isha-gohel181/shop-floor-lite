export type Role = 'OPERATOR' | 'SUPERVISOR';

export interface User {
  email: string;
  role?: Role;
  token: string; // Mock JWT
  tenantId: string;
}

export type MachineStatus = 'RUN' | 'IDLE' | 'OFF';

export interface Machine {
  id: string;
  name: string;
  type: 'cutter' | 'roller' | 'packer';
  status: MachineStatus;
}

export interface MachineData {
  machines: Machine[];
}

export interface DowntimeReason {
  code: string;
  label: string;
  children?: DowntimeReason[];
}

export interface DowntimeEvent {
  id: string;
  machineId: string;
  machineName: string;
  startTime: string; // ISO
  endTime?: string; // ISO
  reasonCode?: string;
  reasonLabel?: string;
  photoUri?: string; // Local path
  synced: boolean;
  tenantId: string;
  createdAt: string;
}

export interface MaintenanceChecklist {
  id: string;
  machineId: string;
  status: 'DUE' | 'OVERDUE' | 'DONE';
  dueDate: string;
  completedAt?: string;
  note?: string;
  tenantId: string;
}

export interface Alert {
  id: string;
  message: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  createdAt: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  cleared: boolean;
  tenantId: string;
}
