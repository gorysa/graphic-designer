export enum ProjectCategory {
  ALL = 'All',
  BRANDING = 'Branding',
  WEB = 'Web Design',
  PRINT = 'Print',
  UIUX = 'UI/UX',
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  clientChallenge: string;
  designGoal: string;
  solution: string;
  result: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 1-100
}

export enum ConsultantStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}