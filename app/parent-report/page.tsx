'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Heart,
  Star,
  BookOpen,
  Printer,
  Mail,
} from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import {
  comprehensionLevelColors,
  comprehensionLevelLabels,
} from '@/lib/utils/helpers';
import { generateParentReport } from '@/lib/data/mockData';
import { motion } from 'framer-motion';

export default function ParentReportPage() {
  const { students, loadDemoData } = useApp();

  // Default to first student if available
  const defaultStudentId = students.length > 0 ? students[0].id : '';
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');

  // Use the selected ID or default
  const activeStudentId = selectedStudentId || defaultStudentId;

  // Compute report based on active student ID
  const report = activeStudentId ? generateParentReport(activeStudentId) : null;

  useEffect(() => {
    if (students.length === 0) {
      loadDemoData();
    }
  }, [students.length, loadDemoData]);

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = () => {
    alert('Email functionality would be implemented here');
  };

  if (!report) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600">Loading report...</p>
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getLevelIcon = () => {
    switch (report.comprehensionLevel) {
      case 'advanced':
        return <Star className="w-16 h-16 text-green-600" />;
      case 'grade-level':
        return <BookOpen className="w-16 h-16 text-blue-600" />;
      case 'reteach':
        return <Heart className="w-16 h-16 text-red-600" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header with Student Selector */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Student Learning Summary
        </h1>
        <div className="flex items-center gap-3">
          <label className="text-gray-600 font-medium">Select Student:</label>
          <Select value={activeStudentId} onValueChange={setSelectedStudentId}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {students.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* Student Name */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
          <h2 className="text-2xl font-bold text-gray-800">Report for {report.studentName}</h2>
        </Card>
      </motion.div>

      {/* Comprehension Level Display */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-8 mb-6 border-2 border-gray-200 text-center">
          <p className="text-gray-700 text-lg mb-6">
            Your child is currently learning at:
          </p>
          <div className="flex flex-col items-center gap-4">
            {getLevelIcon()}
            <Badge
              variant="outline"
              className={`${comprehensionLevelColors[report.comprehensionLevel]} text-2xl px-6 py-3 font-bold`}
            >
              {comprehensionLevelLabels[report.comprehensionLevel]}
            </Badge>
          </div>
        </Card>
      </motion.div>

      {/* What This Means */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 mb-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            What This Means
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            {report.explanation}
          </p>
        </Card>
      </motion.div>

      {/* Recommended Support */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 mb-6 border-2 border-green-200 bg-green-50">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="w-6 h-6 text-green-600" />
            Recommended Support
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            {report.recommendedSupport}
          </p>
        </Card>
      </motion.div>

      {/* Tonight's Assignment */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 mb-8 border-2 border-purple-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Star className="w-6 h-6 text-purple-600" />
            Tonight&apos;s Assignment
          </h3>
          <div className="bg-white p-5 rounded-lg border border-purple-200">
            <h4 className="font-bold text-lg text-gray-800 mb-3">
              {report.assignment.title}
            </h4>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {report.assignment.instructions}
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 print:hidden"
      >
        <Button
          size="lg"
          variant="outline"
          onClick={handlePrint}
          className="flex-1"
        >
          <Printer className="mr-2 h-5 w-5" />
          Print Report
        </Button>

        <Button
          size="lg"
          onClick={handleEmail}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <Mail className="mr-2 h-5 w-5" />
          Email to Parent
        </Button>
      </motion.div>

      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          nav,
          footer,
          button,
          .print\\:hidden {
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
