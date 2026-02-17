export interface Customer {
  customer_id: string;
  risk_score: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  stress_trajectory: 'IMPROVING' | 'STABLE' | 'WORSENING';
  last_updated: string;
  balance: number;
  salary_delay_days: number;
  credit_utilization: number;
  failed_payments: number;
  cibil_score: number;
}

export interface Transaction {
  transaction_id: string;
  customer_id: string;
  risk_factor: number;
  timestamp: string;
  amount: number;
  trigger: string;
}

export interface Alert {
  customer_id: string;
  risk_score: number;
  trigger: string;
  timestamp: string;
}

export interface Intervention {
  customer_id: string;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  trigger: string;
  action: string;
  status: 'Sent' | 'Pending' | 'Resolved';
  timestamp: string;
}

export interface ModelMetrics {
  auc: number;
  last_retrained: string;
  data_drift: 'LOW' | 'MEDIUM' | 'HIGH';
  latency_ms: number;
}

export interface ChartDataPoint {
  [key: string]: string | number;
}

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type TrajectoryType = 'IMPROVING' | 'STABLE' | 'WORSENING';
export type StatusType = 'Sent' | 'Pending' | 'Resolved';
