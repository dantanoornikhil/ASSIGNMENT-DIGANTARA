export interface Job {
  id: string;
  name: string;
  interval: string;
  lastRun: Date | null;
  nextRun: Date;
  details: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
