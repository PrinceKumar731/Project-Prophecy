import { Customer, Transaction, Alert, Intervention } from '@/types';

// Generate realistic customer data
export const generateCustomers = (): Customer[] => {
  const customers: Customer[] = [];
  const prefixes = ['CUST', 'ACC', 'ID'];
  const trajectories: Array<'IMPROVING' | 'STABLE' | 'WORSENING'> = ['IMPROVING', 'STABLE', 'WORSENING'];
  
  for (let i = 1; i <= 250; i++) {
    const riskScore = Math.random();
    const level: 'LOW' | 'MEDIUM' | 'HIGH' = riskScore > 0.7 ? 'HIGH' : riskScore > 0.4 ? 'MEDIUM' : 'LOW';
    
    customers.push({
      customer_id: `${prefixes[i % 3]}${String(10000 + i).slice(-5)}`,
      risk_score: Number(riskScore.toFixed(2)),
      risk_level: level,
      stress_trajectory: trajectories[Math.floor(Math.random() * trajectories.length)],
      last_updated: new Date(Date.now() - Math.random() * 86400000).toISOString(),
      balance: Math.floor(Math.random() * 500000) + 50000,
      salary_delay_days: Math.floor(Math.random() * 30),
      credit_utilization: Number((Math.random() * 100).toFixed(1)),
      failed_payments: Math.floor(Math.random() * 5),
      cibil_score: Math.floor(Math.random() * 300) + 600
    });
  }
  return customers.sort((a, b) => b.risk_score - a.risk_score);
};

// Generate transaction data
export const generateTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const triggers = ['Large withdrawal', 'Unusual pattern', 'Salary delay', 'Credit spike'];
  
  for (let i = 1; i <= 50; i++) {
    transactions.push({
      transaction_id: `TXN${String(100000 + i).slice(-6)}`,
      customer_id: `CUST${String(10000 + Math.floor(Math.random() * 250)).slice(-5)}`,
      risk_factor: Number((Math.random()).toFixed(2)),
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      amount: Math.floor(Math.random() * 100000) + 1000,
      trigger: triggers[Math.floor(Math.random() * triggers.length)]
    });
  }
  return transactions.sort((a, b) => b.risk_factor - a.risk_factor);
};

// Mock data instances
export const customers = generateCustomers();
export const transactions = generateTransactions();

export const alerts: Alert[] = transactions.slice(0, 10).map(t => ({
  customer_id: t.customer_id,
  risk_score: t.risk_factor,
  trigger: t.trigger,
  timestamp: t.timestamp
}));

export const interventions: Intervention[] = customers.slice(0, 30).map((c, i) => ({
  customer_id: c.customer_id,
  risk_level: c.risk_level,
  trigger: ['Salary delay', 'Balance drop', 'Credit spike', 'Failed payment'][i % 4],
  action: ['Reminder sent', 'Restructuring offered', 'Pending contact', 'Resolved'][i % 4],
  status: (['Sent', 'Pending', 'Resolved'] as const)[i % 3],
  timestamp: new Date(Date.now() - Math.random() * 604800000).toISOString()
}));

// Chart data
export const riskDistributionData = [
  { name: 'Low Risk', value: customers.filter(c => c.risk_level === 'LOW').length, color: '#2ECC71' },
  { name: 'Medium Risk', value: customers.filter(c => c.risk_level === 'MEDIUM').length, color: '#F1C40F' },
  { name: 'High Risk', value: customers.filter(c => c.risk_level === 'HIGH').length, color: '#E74C3C' }
];

export const trendData = [
  { month: 'Jan', highRisk: 12, mediumRisk: 28, lowRisk: 60 },
  { month: 'Feb', highRisk: 15, mediumRisk: 32, lowRisk: 53 },
  { month: 'Mar', highRisk: 18, mediumRisk: 35, lowRisk: 47 },
  { month: 'Apr', highRisk: 22, mediumRisk: 38, lowRisk: 40 },
  { month: 'May', highRisk: 19, mediumRisk: 36, lowRisk: 45 },
  { month: 'Jun', highRisk: 24, mediumRisk: 41, lowRisk: 35 }
];

export const stressTimelineData = [
  { date: '2W ago', score: 0.45 },
  { date: '10D ago', score: 0.52 },
  { date: '1W ago', score: 0.61 },
  { date: '5D ago', score: 0.68 },
  { date: '3D ago', score: 0.74 },
  { date: 'Today', score: 0.82 }
];

export const geographyData = [
  { region: 'Mumbai', highRisk: 45, mediumRisk: 78, lowRisk: 123 },
  { region: 'Delhi', highRisk: 38, mediumRisk: 65, lowRisk: 98 },
  { region: 'Bangalore', highRisk: 29, mediumRisk: 54, lowRisk: 87 },
  { region: 'Chennai', highRisk: 22, mediumRisk: 42, lowRisk: 76 },
  { region: 'Kolkata', highRisk: 18, mediumRisk: 35, lowRisk: 62 }
];

export const productData = [
  { product: 'Personal Loan', risk: 0.68 },
  { product: 'Credit Card', risk: 0.72 },
  { product: 'Home Loan', risk: 0.45 },
  { product: 'Auto Loan', risk: 0.54 },
  { product: 'Business Loan', risk: 0.81 }
];

export const interventionData = [
  { month: 'Jan', success: 72, pending: 28 },
  { month: 'Feb', success: 68, pending: 32 },
  { month: 'Mar', success: 75, pending: 25 },
  { month: 'Apr', success: 71, pending: 29 },
  { month: 'May', success: 78, pending: 22 },
  { month: 'Jun', success: 82, pending: 18 }
];

export const modelPerformanceData = [
  { week: 'W1', auc: 0.84, precision: 0.82, recall: 0.79 },
  { week: 'W2', auc: 0.85, precision: 0.83, recall: 0.81 },
  { week: 'W3', auc: 0.86, precision: 0.84, recall: 0.82 },
  { week: 'W4', auc: 0.87, precision: 0.85, recall: 0.83 }
];

export const featureImportanceData = [
  { feature: 'Salary Delay', importance: 0.28 },
  { feature: 'Balance Drop', importance: 0.24 },
  { feature: 'Credit Utilization', importance: 0.19 },
  { feature: 'Failed Payments', importance: 0.16 },
  { feature: 'Transaction Pattern', importance: 0.13 }
];
