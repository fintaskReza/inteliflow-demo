'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Lesson,
  Quiz,
  Analysis,
  Assignment,
  Student,
  ClassAnalytics,
} from '@/types';
import {
  mockLesson,
  mockQuiz,
  mockAnalysis,
  mockAssignment,
  mockStudents,
  mockClassAnalytics,
} from '@/lib/data/mockData';

interface AppContextType {
  lesson: Lesson | null;
  quiz: Quiz | null;
  analysis: Analysis | null;
  assignment: Assignment | null;
  students: Student[];
  classAnalytics: ClassAnalytics | null;
  setLesson: (lesson: Lesson) => void;
  setQuiz: (quiz: Quiz) => void;
  setAnalysis: (analysis: Analysis) => void;
  setAssignment: (assignment: Assignment) => void;
  resetDemo: () => void;
  loadDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [students] = useState<Student[]>(mockStudents);
  const [classAnalytics, setClassAnalytics] = useState<ClassAnalytics | null>(null);

  const loadDemoData = () => {
    setLesson(mockLesson);
    setQuiz(mockQuiz);
    setAnalysis(mockAnalysis);
    setAssignment(mockAssignment);
    setClassAnalytics(mockClassAnalytics);
  };

  const resetDemo = () => {
    setLesson(null);
    setQuiz(null);
    setAnalysis(null);
    setAssignment(null);
    setClassAnalytics(null);
  };

  return (
    <AppContext.Provider
      value={{
        lesson,
        quiz,
        analysis,
        assignment,
        students,
        classAnalytics,
        setLesson,
        setQuiz,
        setAnalysis,
        setAssignment,
        resetDemo,
        loadDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
