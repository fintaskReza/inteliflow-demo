import { ComprehensionLevel, LearningStyle } from '@/types';

export const comprehensionLevelColors: Record<ComprehensionLevel, string> = {
  'reteach': 'bg-red-100 text-red-800 border-red-200',
  'grade-level': 'bg-blue-100 text-blue-800 border-blue-200',
  'advanced': 'bg-green-100 text-green-800 border-green-200',
};

export const comprehensionLevelLabels: Record<ComprehensionLevel, string> = {
  'reteach': 'Needs Reteaching',
  'grade-level': 'Grade Level',
  'advanced': 'Advanced',
};

export const learningStyleColors: Record<LearningStyle, string> = {
  'visual': '#3b82f6',
  'auditory': '#8b5cf6',
  'kinesthetic': '#10b981',
  'tactile': '#f59e0b',
};

export const learningStyleLabels: Record<LearningStyle, string> = {
  'visual': 'Visual',
  'auditory': 'Auditory',
  'kinesthetic': 'Kinesthetic',
  'tactile': 'Tactile',
};

export function formatComprehensionScore(score: number): string {
  return `${score}/100`;
}

export function getComprehensionLevelFromScore(score: number): ComprehensionLevel {
  if (score < 60) return 'reteach';
  if (score < 85) return 'grade-level';
  return 'advanced';
}
