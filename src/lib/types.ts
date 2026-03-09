export interface LifeType {
  code: string;
  name: string;
  emoji: string;
  description: string;
  recommendedLineId: string;
  recommendedLineName: string;
  recommendedLineColor: string;
  recommendedStations: string[];
  lifestyleTags: string[];
  pixelArtAssetKey: string;
}

export interface QuizQuestion {
  id: number;
  axis: "activity" | "social" | "selfdev" | "food";
  emoji: string;
  text: string;
  optionA: { label: string; value: 0 };
  optionB: { label: string; value: 1 };
}

export interface QuizAnswers {
  [questionId: number]: 0 | 1;
}

export type AxisScore = {
  activity: number;
  social: number;
  selfdev: number;
  food: number;
};

export interface Job {
  id: string;
  company: string;
  position: string;
  distanceFromStation: string;
  logoUrl?: string;
}

export interface SimulationStop {
  station: {
    id: string;
    name: string;
    lifestyleTags: string[];
  };
  lifestyleScene: string;
  lifestyleEmoji: string;
  lifestyleDescription: string;
  featuredJobs: Job[];
}

export interface TestResult {
  sessionId: string;
  answers: QuizAnswers;
  resultType: LifeType;
  createdAt: string;
}
