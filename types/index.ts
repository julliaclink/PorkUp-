export type TransactionType = "income" | "expense";

export type GoalStatus = "active" | "completed" | "cancelled";

export type ChallengeStatus = "active" | "completed" | "failed";

export type XPEventType =
  | "daily_checkin"
  | "launch_transaction"
  | "csv_import"
  | "weekly_review"
  | "goal_progress_25"
  | "goal_completed"
  | "challenge_completed"
  | "streak_7_days"
  | "streak_30_days"
  | "onboarding_complete";

export type Level =
  | "Iniciante"
  | "Aprendiz"
  | "Consciente"
  | "Estrategista"
  | "Mestre";

export interface User {
  id: string;
  name: string;
  email: string;
  monthly_income: number | null;
  financial_challenge: string | null;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  description: string;
  category: string;
  date: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  is_default: boolean;
}

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  target_value: number;
  current_value: number;
  deadline: string;
  status: GoalStatus;
  created_at: string;
}

export interface UserGamification {
  user_id: string;
  xp_total: number;
  level: string;
  current_streak: number;
  longest_streak: number;
  last_checkin_date: string | null;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xp_reward: number;
  duration_days: number;
}

export interface UserChallenge {
  user_id: string;
  challenge_id: string;
  progress: number;
  status: ChallengeStatus;
  joined_at: string;
  challenge?: Challenge;
}

export interface XPEvent {
  id: string;
  user_id: string;
  event_type: XPEventType;
  xp_amount: number;
  created_at: string;
}

export interface LevelInfo {
  name: Level;
  minXP: number;
  maxXP: number;
  color: string;
  emoji: string;
}

export interface DashboardData {
  balance: number;
  totalIncome: number;
  totalExpense: number;
  recentTransactions: Transaction[];
  gamification: UserGamification | null;
  currentLevel: LevelInfo;
  xpProgress: number;
  activeChallenge: UserChallenge | null;
}
