export interface DecisionMetrics {
  brandTrust: number;
  customerSatisfaction: number;
  personalization: number;
  digitalExperience: number;
  communityEngagement: number;
  servicesUsage: number;
  crossProductAdoption: number;
  emotionalConnection: number;
}

export interface CustomerPersona {
  id: string;
  name: string;
  icon: string;
  role: string;
  description: string;
  coreDevice: string;
  ecosystemProducts: string[];
  painPoints: string[];
  opportunity: string;
  defaultMetrics: DecisionMetrics;
}

export interface CrossSellRecommendation {
  product: string;
  strategyName: string;
  currentAdoption: number;
  targetAdoption: number;
  pitch: string;
  expectedClvBoost: number;
}

export interface LoyaltyPredictionResult {
  loyaltyScore: number;
  ecosystemScore: number;
  clvForecast: number;
  sentimentScore: number;
  riskLevel: "Low" | "Medium" | "High";
  keyDrivers: string[];
  crossSellRecommendations: CrossSellRecommendation[];
}

export interface StrategicRecommendation {
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  impact: "Critical" | "High" | "Medium";
  cost: "High" | "Medium" | "Low";
  roi: string;
  status: "Proposed" | "Reviewing" | "Planned" | "Implemented";
}

export interface RoadmapMilestone {
  quarter: string;
  title: string;
  focus: string;
  deliverable: string;
}

export interface ExecutiveReportResult {
  executiveSummary: string;
  topIssues: string[];
  recommendations: StrategicRecommendation[];
  timeline: RoadmapMilestone[];
  financialProjection: string;
}

export interface TopicFrequency {
  topic: string;
  frequency: number;
  sentiment: string;
}

export interface SentimentAnalysisResult {
  positiveSentiment: number;
  neutralSentiment: number;
  negativeSentiment: number;
  topicFrequencies: TopicFrequency[];
  aiSentimentInsight: string;
}
