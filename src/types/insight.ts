export interface Insight {
  id: string;
  title: string;
  body: string;
  type: 'fertility' | 'health' | 'pattern' | 'milestone';
  severity: 'info' | 'warning' | 'positive';
  date: string;
  dismissed: boolean;
}
