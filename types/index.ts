// Core types for INTELIFLOW CORE Demo

export type ComprehensionLevel = 'reteach' | 'grade-level' | 'advanced';
export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic' | 'tactile';

export interface Lesson {
  id: string;
  title: string;
  content: string;
  uploadMethod: 'file' | 'text';
  status: 'uploaded' | 'quiz-generated' | 'analyzed';
  createdAt: Date;
}

export interface Question {
  id: string;
  text: string;
  order: number;
}

export interface Quiz {
  id: string;
  lessonId: string;
  questions: Question[];
  createdAt: Date;
}

export interface StudentAnswer {
  questionId: string;
  answer: string;
  score: number; // 0-20 (for 5 questions = 100 total)
}

export interface BehavioralSignals {
  typingSpeed: 'slow' | 'moderate' | 'fast';
  pauses: string[];
  editingPattern: 'minimal' | 'moderate' | 'extensive';
  delayOnAbstract: boolean;
  strongerOnConcrete: boolean;
}

export interface CognitivePatterns {
  preferenceType: string[];
  thinkingStyle: string[];
  recallStrength: string;
}

export interface LearningStyleIndicators {
  primaryStyle: LearningStyle[];
  supportingIndicators: string[];
}

export interface AITutorPrompt {
  level: 'nudge' | 'scaffold' | 'reteach' | 'challenge';
  title: string;
  prompts: string[];
}

export interface Analysis {
  id: string;
  lessonId: string;
  quizId: string;
  comprehensionScore: number; // 0-100
  comprehensionLevel: ComprehensionLevel;
  learningStyles: LearningStyle[];
  summary: string;
  studentAnswers: StudentAnswer[];
  behavioralSignals?: BehavioralSignals;
  cognitivePatterns?: CognitivePatterns;
  learningStyleIndicators?: LearningStyleIndicators;
  createdAt: Date;
}

export interface Assignment {
  id: string;
  lessonId: string;
  analysisId: string;
  title: string;
  instructions: string;
  learningStrategies: string[];
  ibATLSkills: string[];
  aiTutorPrompts: string[];
  createdAt: Date;
}

export interface Student {
  id: string;
  name: string;
  lessonId: string;
  comprehensionLevel: ComprehensionLevel;
  comprehensionScore: number;
  learningStyles: LearningStyle[];
  intervention: string;
  assignmentId: string;
}

export interface ClassAnalytics {
  lessonId: string;
  totalStudents: number;
  reteachCount: number;
  gradeLevelCount: number;
  advancedCount: number;
  comprehensionDistribution: {
    level: ComprehensionLevel;
    count: number;
  }[];
  learningStyleDistribution: {
    style: LearningStyle;
    percentage: number;
  }[];
  students: Student[];
  recommendation: string;
}

export interface ParentReport {
  studentId: string;
  studentName: string;
  comprehensionLevel: ComprehensionLevel;
  explanation: string;
  recommendedSupport: string;
  assignment: Assignment;
}
