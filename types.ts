
export interface AISoftware {
  id: string;
  name: string;
  category: 'LLM' | 'Vision' | 'Agentic' | 'Developer' | 'Creative';
  description: string;
  price: number;
  developer: string;
  image: string;
  tags: string[];
  version: string;
}

export enum AppView {
  LANDING = 'LANDING',
  MARKETPLACE = 'MARKETPLACE',
  COMMUNITY = 'COMMUNITY',
  DASHBOARD = 'DASHBOARD',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL'
}

export interface User {
  isSubscribed: boolean;
  username: string;
  role: 'buyer' | 'seller';
}
