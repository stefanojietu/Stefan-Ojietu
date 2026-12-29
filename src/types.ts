export interface RepairService {
  index: string;
  title: string;
  summary: string;
  typicalTurnaround: string;
  commonIssues: string[];
  audience: string;
  whatsappTopic: string;
}

export interface VisitStep {
  number: string;
  title: string;
  detail: string;
}

export interface SideProject {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  liveUrl: string;
}

export interface AudienceProfile {
  label: string;
  headline: string;
  description: string;
  examples: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
