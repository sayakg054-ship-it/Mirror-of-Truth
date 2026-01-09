
export interface Compliment {
  id: string;
  text: string;
  source: string;
  date: string;
  internalized: boolean;
  reflections: string[];
}

export interface StrengthCluster {
  name: string;
  description: string;
  associatedSnippets: string[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  MIRROR = 'MIRROR'
}
