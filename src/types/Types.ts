export type Budget = {
  id: string;
  userId: string;
  name: string;
  limit: number;
  month: string;
};

export type SavingGoal = {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  color?: string;
  monthlyContribution?: number;
};
