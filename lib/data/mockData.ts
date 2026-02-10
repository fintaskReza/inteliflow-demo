import {
  Lesson,
  Quiz,
  Analysis,
  Assignment,
  Student,
  ClassAnalytics,
  ComprehensionLevel,
  Question,
  StudentAnswer,
} from '@/types';

// Mock Lesson Data
export const mockLesson: Lesson = {
  id: 'lesson-1',
  title: 'American Revolution Overview',
  content: `The American Revolution was a colonial revolt that took place between 1765 and 1783. The American Patriots in the Thirteen Colonies won independence from Great Britain, becoming the United States of America.

Key Causes:
1. Economic - Taxation without representation (Stamp Act, Tea Act)
2. Political - Desire for self-governance and representation
3. Social - Growing sense of American identity separate from British

Major Events:
- Boston Tea Party (1773)
- First Continental Congress (1774)
- Battles of Lexington and Concord (1775)
- Declaration of Independence (1776)
- Battle of Yorktown (1781)
- Treaty of Paris (1783)

Key Figures:
- George Washington - Commander of Continental Army
- Thomas Jefferson - Primary author of Declaration of Independence
- Benjamin Franklin - Diplomat and founding father
- King George III - British monarch

The revolution resulted in the creation of a new nation based on Enlightenment principles of liberty, equality, and representative government.`,
  uploadMethod: 'text',
  status: 'analyzed',
  createdAt: new Date('2024-02-10'),
};

// Mock Quiz Questions
export const mockQuestions: Question[] = [
  {
    id: 'q1',
    text: 'What were the main economic causes that led colonists to seek independence from Britain?',
    order: 1,
  },
  {
    id: 'q2',
    text: 'Explain the significance of the Declaration of Independence and what principles it established.',
    order: 2,
  },
  {
    id: 'q3',
    text: 'Describe the role of George Washington in the American Revolution.',
    order: 3,
  },
  {
    id: 'q4',
    text: 'How did the American Revolution reflect Enlightenment ideas?',
    order: 4,
  },
  {
    id: 'q5',
    text: 'What was the outcome of the Battle of Yorktown and why was it significant?',
    order: 5,
  },
];

export const mockQuiz: Quiz = {
  id: 'quiz-1',
  lessonId: 'lesson-1',
  questions: mockQuestions,
  createdAt: new Date('2024-02-10'),
};

// Mock Student Answers (for the demo student)
export const mockStudentAnswers: StudentAnswer[] = [
  {
    questionId: 'q1',
    answer: 'The colonists were upset about taxes like the Stamp Act and Tea Act. They said "no taxation without representation" because they couldn\'t vote on these laws.',
    score: 16,
  },
  {
    questionId: 'q2',
    answer: 'The Declaration of Independence said America was free from Britain. It talked about rights like life, liberty and happiness. Thomas Jefferson wrote it in 1776.',
    score: 15,
  },
  {
    questionId: 'q3',
    answer: 'George Washington was the general who led the Continental Army. He was a good leader and became the first president after the war.',
    score: 16,
  },
  {
    questionId: 'q4',
    answer: 'It used ideas about freedom and government by the people. The Enlightenment was about using reason and natural rights.',
    score: 14,
  },
  {
    questionId: 'q5',
    answer: 'The Battle of Yorktown was the last big battle where the Americans won and the British surrendered. This basically ended the war.',
    score: 17,
  },
];

// Mock Analysis
export const mockAnalysis: Analysis = {
  id: 'analysis-1',
  lessonId: 'lesson-1',
  quizId: 'quiz-1',
  comprehensionScore: 78,
  comprehensionLevel: 'grade-level',
  learningStyles: ['visual', 'kinesthetic'],
  summary: 'Student shows conceptual understanding but needs reinforcement in historical reasoning. Demonstrates grasp of key events and figures but would benefit from deeper analysis of cause-and-effect relationships. Strong factual recall with room for growth in critical thinking and connecting concepts.',
  studentAnswers: mockStudentAnswers,
  createdAt: new Date('2024-02-10'),
};

// Mock Assignment
export const mockAssignment: Assignment = {
  id: 'assignment-1',
  lessonId: 'lesson-1',
  analysisId: 'analysis-1',
  title: 'Understanding Causes of the American Revolution',
  instructions: `Create a concept map showing the economic, political, and social causes of the American Revolution.

Your concept map should include:
• Visual mapping with clear connections between causes
• Written explanations for each major cause (2-3 sentences)
• At least one specific historical example for each cause
• Color coding to distinguish between economic, political, and social factors

Submit your concept map with a one-paragraph reflection explaining which cause you think was most important and why.

Time allocation: 30-45 minutes
Due: Within 24 hours`,
  learningStrategies: [
    'Concept Mapping',
    'Summarization Strategy',
    'Visual Organization',
    'Cause-and-Effect Analysis',
  ],
  ibATLSkills: [
    'Critical Thinking',
    'Communication',
    'Creative Thinking',
    'Information Literacy',
  ],
  aiTutorPrompts: [
    'Step 1: List three major causes of the revolution (economic, political, social)',
    'Step 2: For each cause, write a brief explanation in your own words',
    'Step 3: Find one specific example (like the Stamp Act) for each cause',
    'Step 4: Draw connections between causes - how did they influence each other?',
    'Step 5: Reflect on which cause you think was most important and explain why',
  ],
  createdAt: new Date('2024-02-10'),
};

// Mock Students (10-15 students for class dashboard)
export const mockStudents: Student[] = [
  {
    id: 's1',
    name: 'Lucas Martinez',
    lessonId: 'lesson-1',
    comprehensionLevel: 'reteach',
    comprehensionScore: 52,
    learningStyles: ['visual', 'kinesthetic'],
    intervention: 'Small group instruction with visual aids',
    assignmentId: 'assignment-1',
  },
  {
    id: 's2',
    name: 'Maria Chen',
    lessonId: 'lesson-1',
    comprehensionLevel: 'advanced',
    comprehensionScore: 94,
    learningStyles: ['auditory', 'visual'],
    intervention: 'Extension work: Research project on Revolutionary War perspectives',
    assignmentId: 'assignment-1',
  },
  {
    id: 's3',
    name: 'Carlos Rodriguez',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 78,
    learningStyles: ['kinesthetic', 'tactile'],
    intervention: 'Guided practice with hands-on activities',
    assignmentId: 'assignment-1',
  },
  {
    id: 's4',
    name: 'Sarah Johnson',
    lessonId: 'lesson-1',
    comprehensionLevel: 'reteach',
    comprehensionScore: 48,
    learningStyles: ['visual'],
    intervention: 'One-on-one tutoring with timeline creation',
    assignmentId: 'assignment-1',
  },
  {
    id: 's5',
    name: 'Ahmed Hassan',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 82,
    learningStyles: ['auditory'],
    intervention: 'Peer discussion groups',
    assignmentId: 'assignment-1',
  },
  {
    id: 's6',
    name: 'Emily Parker',
    lessonId: 'lesson-1',
    comprehensionLevel: 'advanced',
    comprehensionScore: 91,
    learningStyles: ['visual', 'auditory'],
    intervention: 'Independent research on Declaration of Independence',
    assignmentId: 'assignment-1',
  },
  {
    id: 's7',
    name: 'Jamal Williams',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 75,
    learningStyles: ['kinesthetic'],
    intervention: 'Role-play activities',
    assignmentId: 'assignment-1',
  },
  {
    id: 's8',
    name: 'Sofia Gonzalez',
    lessonId: 'lesson-1',
    comprehensionLevel: 'reteach',
    comprehensionScore: 55,
    learningStyles: ['tactile', 'visual'],
    intervention: 'Manipulative-based learning with maps',
    assignmentId: 'assignment-1',
  },
  {
    id: 's9',
    name: 'David Kim',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 80,
    learningStyles: ['visual'],
    intervention: 'Standard practice with visual organizers',
    assignmentId: 'assignment-1',
  },
  {
    id: 's10',
    name: 'Isabella Lopez',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 77,
    learningStyles: ['auditory', 'kinesthetic'],
    intervention: 'Audio resources and movement-based review',
    assignmentId: 'assignment-1',
  },
  {
    id: 's11',
    name: 'Ryan Thompson',
    lessonId: 'lesson-1',
    comprehensionLevel: 'reteach',
    comprehensionScore: 45,
    learningStyles: ['kinesthetic'],
    intervention: 'Hands-on activities with timeline building',
    assignmentId: 'assignment-1',
  },
  {
    id: 's12',
    name: 'Aisha Patel',
    lessonId: 'lesson-1',
    comprehensionLevel: 'grade-level',
    comprehensionScore: 83,
    learningStyles: ['visual', 'auditory'],
    intervention: 'Multimedia resources and discussion',
    assignmentId: 'assignment-1',
  },
];

// Mock Class Analytics
export const mockClassAnalytics: ClassAnalytics = {
  lessonId: 'lesson-1',
  totalStudents: 12,
  reteachCount: 4,
  gradeLevelCount: 6,
  advancedCount: 2,
  comprehensionDistribution: [
    { level: 'reteach', count: 4 },
    { level: 'grade-level', count: 6 },
    { level: 'advanced', count: 2 },
  ],
  learningStyleDistribution: [
    { style: 'visual', percentage: 42 },
    { style: 'auditory', percentage: 25 },
    { style: 'kinesthetic', percentage: 25 },
    { style: 'tactile', percentage: 8 },
  ],
  students: mockStudents,
  recommendation: '40% of students need reteaching using visual mapping and guided discussion. Focus on cause-and-effect relationships. Grade-level students should complete concept mapping with peer collaboration. Advanced students should complete extended RAFT writing activity analyzing multiple perspectives of the Revolution.',
};

// Helper function to generate a parent report for a specific student
export const generateParentReport = (studentId: string) => {
  const student = mockStudents.find(s => s.id === studentId);
  if (!student) return null;

  const explanations: Record<ComprehensionLevel, string> = {
    'reteach': 'Your child is working on understanding the key concepts from this lesson. With additional support and practice, they will build a stronger foundation in this topic.',
    'grade-level': 'Your child understands the key ideas and is performing at the expected level for this lesson. Continued practice will help strengthen their understanding.',
    'advanced': 'Your child demonstrates excellent understanding and is ready for more challenging work. They grasp not only the facts but can analyze and make connections between concepts.',
  };

  const supports: Record<ComprehensionLevel, string> = {
    'reteach': 'Review the lesson materials together, focusing on the main ideas. Use visual aids like timelines or concept maps. Ask your child to explain concepts in their own words.',
    'grade-level': 'Complete the assigned concept map and review lesson vocabulary together. Discuss how different events are connected. Encourage your child to ask questions about anything unclear.',
    'advanced': 'Encourage your child to explore topics beyond the basic assignment. Discuss different perspectives on historical events. Support independent research on related topics of interest.',
  };

  return {
    studentId: student.id,
    studentName: student.name,
    comprehensionLevel: student.comprehensionLevel,
    explanation: explanations[student.comprehensionLevel],
    recommendedSupport: supports[student.comprehensionLevel],
    assignment: mockAssignment,
  };
};
