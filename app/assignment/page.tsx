'use client';

import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Lightbulb,
  Target,
  MessageSquare,
  Printer,
  Share2,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AssignmentPage() {
  const router = useRouter();
  const { assignment, loadDemoData } = useApp();

  useEffect(() => {
    if (!assignment) {
      loadDemoData();
    }
  }, [assignment, loadDemoData]);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    alert('Share functionality would be implemented here (email, LMS integration, etc.)');
  };

  if (!assignment) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600">Loading assignment...</p>
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Personalized CORE Assignment
          </h1>
        </div>
        <p className="text-gray-600 text-lg">
          Tailored to learning style and comprehension level
        </p>
      </motion.div>

      {/* Assignment Title */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 mb-6 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
          <h2 className="text-2xl font-bold text-gray-800">{assignment.title}</h2>
        </Card>
      </motion.div>

      {/* Student Instructions */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6 mb-6 border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-800">Student Instructions</h3>
          </div>
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {assignment.instructions}
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Learning Strategies Used */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 mb-6 border-2 border-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-800">Learning Strategies Used</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {assignment.learningStrategies.map((strategy, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-purple-100 text-purple-800 border-purple-200 px-4 py-2 text-sm"
              >
                {strategy}
              </Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* IB ATL Skills */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 mb-6 border-2 border-orange-200">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-6 h-6 text-orange-600" />
            <h3 className="text-xl font-bold text-gray-800">IB ATL Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {assignment.ibATLSkills.map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-orange-100 text-orange-800 border-orange-200 px-4 py-2 text-sm"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* AI Tutor Support Prompts */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 mb-8 border-2 border-green-200 bg-green-50">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-bold text-gray-800">AI Tutor Support Prompts</h3>
          </div>
          <div className="space-y-3">
            {assignment.aiTutorPrompts.map((prompt, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-white p-4 rounded-lg border border-green-200"
              >
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-gray-700 pt-1">{prompt.replace(/^Step \d+: /, '')}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <Button
          size="lg"
          variant="outline"
          onClick={handlePrint}
          className="flex-1"
        >
          <Printer className="mr-2 h-5 w-5" />
          Print Assignment
        </Button>

        <Button
          size="lg"
          variant="outline"
          onClick={handleShare}
          className="flex-1"
        >
          <Share2 className="mr-2 h-5 w-5" />
          Share with Student
        </Button>

        <Button
          size="lg"
          onClick={() => router.push('/dashboard')}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          View Class Dashboard
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </motion.div>

      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          nav,
          footer,
          button {
            display: none !important;
          }
          .container {
            max-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
