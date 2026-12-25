export type WorkCategory = 'Micro-Tasks' | 'Testing' | 'Affiliate' | 'Gig Starter';

export type DeviceType = 'Mobile' | 'Laptop' | 'Dono';

export type PayoutMethod = 'JazzCash / EasyPaisa' | 'Payoneer';

export type TimeBucket = '30 min' | '1-2 ghante' | '2+ ghante';

export type ActiveTab = 'finder' | 'daily' | 'earnings' | 'scams';

export type DailySlot = '1h' | '2h' | '3h';

export interface SetupStep {
  id: string;
  label: string;
}

export interface WorkOpportunity {
  id: string;
  name: string;
  category: WorkCategory;
  shortTagline: string;
  device: DeviceType;
  payoutMethod: PayoutMethod;
  payoutCycle: string;
  dailyMinPkr: number;
  dailyMaxPkr: number;
  timeBucket: TimeBucket;
  timeLabel: string;
  difficulty: 'Bahut Aasaan' | 'Aasaan' | 'Thodi Practice';
  officialDomain: string;
  overview: string;
  realityCheck: string;
  mobileTip: string;
  laptopTip: string;
  requirements: string[];
  setupSteps: SetupStep[];
  redFlags: string[];
}

export interface DailyTask {
  id: string;
  period: 'Subah' | 'Dopahar' | 'Shaam';
  title: string;
  duration: string;
  device: DeviceType;
  tip: string;
}

export interface RoadmapDay {
  day: number;
  title: string;
  focus: string;
  action: string;
  expectedOutcome: string;
}

export interface EarningEntry {
  id: string;
  date: string;
  workName: string;
  amount: number;
  status: 'Received' | 'Pending';
  note: string;
}

export interface ScamAlert {
  id: string;
  title: string;
  howItWorks: string;
  warningSign: string;
  safeRule: string;
}

export interface ScamQuestion {
  id: string;
  question: string;
  helper: string;
  weight: number;
}
