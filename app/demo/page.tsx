'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Loader2, CheckCircle, Brain, Sparkles, MessageCircle, Lightbulb, GraduationCap, Zap } from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import { useRouter } from 'next/navigation';
import {
  comprehensionLevelColors,
  comprehensionLevelLabels,
  learningStyleLabels,
} from '@/lib/utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';

export default function StudentDemoPage() {
  const router = useRouter();
  const { lesson, quiz, analysis, loadDemoData } = useApp();

  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [manualShowQuiz, setManualShowQuiz] = useState(false);
  const [manualShowAnswers, setManualShowAnswers] = useState(false);
  const [manualShowAnalysis, setManualShowAnalysis] = useState(false);

  // Compute show states based on data
  const showQuiz = manualShowQuiz || !!quiz;
  const showAnswers = manualShowAnswers || !!analysis;
  const showAnalysis = manualShowAnalysis || !!analysis;

  useEffect(() => {
    // If no lesson exists, load demo data
    if (!lesson) {
      loadDemoData();
    }
  }, [lesson, loadDemoData]);

  const handleGenerateQuiz = async () => {
    setIsGeneratingQuiz(true);

    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    loadDemoData();
    setIsGeneratingQuiz(false);
    setManualShowQuiz(true);

    // Auto-scroll to quiz
    setTimeout(() => {
      document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);

    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    loadDemoData();
    setIsAnalyzing(false);
    setManualShowAnswers(true);

    // Show analysis after a delay
    setTimeout(() => {
      setManualShowAnalysis(true);
      document.getElementById('analysis-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
        <p className="text-gray-600">Loading lesson...</p>
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <Card className="p-6 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
            <Badge
              variant="outline"
              className={
                lesson.status === 'analyzed'
                  ? 'bg-green-100 text-green-800 border-green-200'
                  : 'bg-blue-100 text-blue-800 border-blue-200'
              }
            >
              {lesson.status === 'uploaded' && 'Quiz Ready'}
              {lesson.status === 'quiz-generated' && 'Ready for Analysis'}
              {lesson.status === 'analyzed' && 'Analysis Complete'}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Workflow Actions */}
      <Card className="p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Workflow Actions</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            onClick={handleGenerateQuiz}
            disabled={isGeneratingQuiz || showQuiz}
            className="bg-blue-600 hover:bg-blue-700 flex-1"
          >
            {isGeneratingQuiz ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Questions...
              </>
            ) : showQuiz ? (
              <>
                <CheckCircle className="mr-2 h-5 w-5" />
                Quiz Generated
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate 5 CORE Questions
              </>
            )}
          </Button>

          <Button
            size="lg"
            onClick={handleRunAnalysis}
            disabled={!showQuiz || isAnalyzing || showAnalysis}
            className="bg-purple-600 hover:bg-purple-700 flex-1"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing Responses...
              </>
            ) : showAnalysis ? (
              <>
                <CheckCircle className="mr-2 h-5 w-5" />
                Analysis Complete
              </>
            ) : (
              <>
                <Brain className="mr-2 h-5 w-5" />
                Run CORE Analysis
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Quiz */}
      <AnimatePresence>
        {showQuiz && quiz && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            id="quiz-section"
          >
            <Card className="p-6 mb-8 border-2 border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold">Generated Quiz</h2>
              </div>
              <div className="space-y-4">
                {quiz.questions.map((question, index) => (
                  <div key={question.id} className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-medium text-gray-800">
                      <span className="text-blue-600 font-bold">Q{index + 1}:</span>{' '}
                      {question.text}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulated Student Answers */}
      <AnimatePresence>
        {showAnswers && analysis && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 mb-8 border-2 border-purple-200">
              <h2 className="text-2xl font-bold mb-4 text-purple-900">
                Simulated Student Answers
              </h2>
              <div className="space-y-4">
                {analysis.studentAnswers.map((answer, index) => (
                  <div key={answer.questionId} className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-medium text-gray-800 mb-2">
                      <span className="text-purple-600 font-bold">Answer {index + 1}:</span>
                    </p>
                    <p className="text-gray-700">{answer.answer}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="bg-white">
                        Score: {answer.score}/20
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE Intelligence Analysis */}
      <AnimatePresence>
        {showAnalysis && analysis && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.4 }}
            id="analysis-section"
          >
            <Card className="p-6 mb-8 border-2 border-green-200 bg-gradient-to-br from-green-50 to-blue-50">
              <div className="flex items-center gap-2 mb-6">
                <Brain className="w-8 h-8 text-green-600" />
                <h2 className="text-2xl font-bold">CORE Intelligence Analysis</h2>
              </div>

              {/* Comprehension Score */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-700">Comprehension Score:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {analysis.comprehensionScore}/100
                  </span>
                </div>
                <Progress value={analysis.comprehensionScore} className="h-3" />
              </div>

              {/* Comprehension Level */}
              <div className="mb-6">
                <span className="font-semibold text-gray-700 block mb-2">
                  Comprehension Level:
                </span>
                <Badge
                  variant="outline"
                  className={`${comprehensionLevelColors[analysis.comprehensionLevel]} text-lg px-4 py-2 font-bold`}
                >
                  {comprehensionLevelLabels[analysis.comprehensionLevel]}
                </Badge>
              </div>

              {/* Learning Styles */}
              <div className="mb-6">
                <span className="font-semibold text-gray-700 block mb-2">
                  Learning Styles:
                </span>
                <div className="flex gap-2 flex-wrap">
                  {analysis.learningStyles.map((style) => (
                    <Badge
                      key={style}
                      variant="outline"
                      className="bg-purple-100 text-purple-800 border-purple-200 px-3 py-1"
                    >
                      {learningStyleLabels[style]}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Analysis Summary */}
              <div className="mb-6">
                <span className="font-semibold text-gray-700 block mb-2">
                  Analysis Summary:
                </span>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
                </div>
              </div>

              {/* Behavioral & Cognitive Signals */}
              {analysis.behavioralSignals && (
                <div className="mb-6">
                  <span className="font-semibold text-gray-700 block mb-3">
                    Behavioral & Cognitive Signals:
                  </span>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-900 mb-2 text-sm">Digital Signals</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• Typing speed: {analysis.behavioralSignals.typingSpeed}</li>
                        {analysis.behavioralSignals.pauses.map((pause, idx) => (
                          <li key={idx}>• {pause}</li>
                        ))}
                        <li>• Editing pattern: {analysis.behavioralSignals.editingPattern}</li>
                      </ul>
                    </div>
                    {analysis.cognitivePatterns && (
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <h4 className="font-semibold text-purple-900 mb-2 text-sm">Cognitive Patterns</h4>
                        <ul className="space-y-1 text-sm text-gray-700">
                          {analysis.cognitivePatterns.preferenceType.map((pref, idx) => (
                            <li key={idx}>• {pref}</li>
                          ))}
                          {analysis.cognitivePatterns.thinkingStyle.map((style, idx) => (
                            <li key={idx}>• {style}</li>
                          ))}
                          <li>• {analysis.cognitivePatterns.recallStrength}</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Learning Style Detection Indicators */}
              {analysis.learningStyleIndicators && (
                <div className="mb-6">
                  <span className="font-semibold text-gray-700 block mb-3">
                    Learning Style Detection - Supporting Indicators:
                  </span>
                  <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                    <ul className="space-y-2 text-sm text-gray-700">
                      {analysis.learningStyleIndicators.supportingIndicators.map((indicator, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">✓</span>
                          <span>{indicator}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Next Steps */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <Button
                  size="lg"
                  onClick={() => router.push('/assignment')}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  View Personalized Assignment
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Tutor Scaffolded Prompts */}
      <AnimatePresence>
        {showAnalysis && analysis && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="p-6 border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="flex items-center gap-2 mb-6">
                <MessageCircle className="w-8 h-8 text-indigo-600" />
                <h2 className="text-2xl font-bold">AI Tutor Scaffolded Support</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Multi-level support system adapts to student needs - from gentle nudges to comprehensive reteaching
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Level 1: Nudge */}
                <div className="bg-white p-5 rounded-lg border-2 border-green-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-6 h-6 text-green-600" />
                    <h3 className="font-bold text-green-900">Level 1: Nudge</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Light hints to guide thinking</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="pl-3 border-l-2 border-green-300">
                      &quot;Say it out loud: The American Revolution happened because colonists wanted ____. Now write that blank in 8 words or fewer.&quot;
                    </li>
                    <li className="pl-3 border-l-2 border-green-300">
                      &quot;Circle two words that connect the causes: taxation and representation. How are they related?&quot;
                    </li>
                  </ul>
                </div>

                {/* Level 2: Scaffold */}
                <div className="bg-white p-5 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-6 h-6 text-blue-600" />
                    <h3 className="font-bold text-blue-900">Level 2: Scaffold</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Step-by-step guidance</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="pl-3 border-l-2 border-blue-300">
                      &quot;Use this frame: The colonists were unhappy about ____, ____ and ____. This led them to ____.&quot;
                    </li>
                    <li className="pl-3 border-l-2 border-blue-300">
                      &quot;Create a two-column chart: Left = British Actions | Right = Colonial Reactions.&quot;
                    </li>
                  </ul>
                </div>

                {/* Level 3: Reteach */}
                <div className="bg-white p-5 rounded-lg border-2 border-amber-200">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-6 h-6 text-amber-600" />
                    <h3 className="font-bold text-amber-900">Level 3: Reteach</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Micro-lesson with examples</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="pl-3 border-l-2 border-amber-300">
                      &quot;The Revolution had three main causes - economic (money/taxes), political (government/representation), and social (identity/culture).&quot;
                    </li>
                    <li className="pl-3 border-l-2 border-amber-300">
                      &quot;Imagine you had to pay taxes on everything but couldn&apos;t vote on those taxes. That&apos;s what colonists experienced.&quot;
                    </li>
                  </ul>
                </div>

                {/* Level 4: Challenge */}
                <div className="bg-white p-5 rounded-lg border-2 border-purple-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-6 h-6 text-purple-600" />
                    <h3 className="font-bold text-purple-900">Level 4: Challenge</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Extension for advanced learners</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="pl-3 border-l-2 border-purple-300">
                      &quot;If the British had given colonists representation in Parliament, would the Revolution still have happened? Why or why not?&quot;
                    </li>
                    <li className="pl-3 border-l-2 border-purple-300">
                      &quot;How did economic, political, and social causes interconnect? Create a diagram showing connections.&quot;
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-indigo-100 rounded-lg border border-indigo-200">
                <p className="text-sm text-indigo-900 font-medium">
                  <strong>Tutor Guardrails:</strong> Never give full answers • Always ask for next small step • Encourage revision: &quot;Add one detail. Add one connection.&quot;
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
