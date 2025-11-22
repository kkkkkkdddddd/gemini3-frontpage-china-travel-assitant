export interface ItineraryItem {
  day: number;
  location: string;
  activity: string;
  costEstimate: number; // In RMB
  description: string;
}

export interface TravelPlan {
  title: string;
  items: ItineraryItem[];
  totalBudget: number;
  summary: string;
}

export enum AppView {
  HOME = 'HOME',
  PLANNER = 'PLANNER',
  EDITOR = 'EDITOR',
  PIXEL_ART = 'PIXEL_ART',
  KNOWLEDGE_GRAPH = 'KNOWLEDGE_GRAPH',
}

export interface Message {
  role: 'user' | 'model' | 'system';
  text: string;
  plan?: TravelPlan;
}