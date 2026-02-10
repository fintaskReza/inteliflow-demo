'use client';

import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart3,
  Users,
  TrendingUp,
  Download,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import {
  comprehensionLevelColors,
  comprehensionLevelLabels,
  learningStyleLabels,
} from '@/lib/utils/helpers';
import ComprehensionBarChart from '@/components/charts/ComprehensionBarChart';
import LearningStylePieChart from '@/components/charts/LearningStylePieChart';
import { motion } from 'framer-motion';

export default function TeacherDashboardPage() {
  const { classAnalytics, loadDemoData } = useApp();

  // Compute sorted students directly from classAnalytics
  const sortedStudents = classAnalytics?.students || [];

  useEffect(() => {
    if (!classAnalytics) {
      loadDemoData();
    }
  }, [classAnalytics, loadDemoData]);

  const handleExport = () => {
    alert('Export to CSV functionality would be implemented here');
  };

  if (!classAnalytics) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Teacher Dashboard
          </h1>
        </div>
        <p className="text-gray-600 text-lg">Class Readiness & Intervention Planning</p>
      </motion.div>

      {/* Class Snapshot Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-3 gap-6 mb-8"
      >
        <Card className="p-6 border-2 border-red-200 bg-red-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-800 mb-1">Reteach Students</p>
              <p className="text-4xl font-bold text-red-600">{classAnalytics.reteachCount}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-red-400" />
          </div>
        </Card>

        <Card className="p-6 border-2 border-blue-200 bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800 mb-1">Grade Level Students</p>
              <p className="text-4xl font-bold text-blue-600">{classAnalytics.gradeLevelCount}</p>
            </div>
            <Users className="w-12 h-12 text-blue-400" />
          </div>
        </Card>

        <Card className="p-6 border-2 border-green-200 bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800 mb-1">Advanced Students</p>
              <p className="text-4xl font-bold text-green-600">{classAnalytics.advancedCount}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-400" />
          </div>
        </Card>
      </motion.div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Comprehension Distribution */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 border-2 border-blue-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Comprehension Distribution
            </h2>
            <ComprehensionBarChart data={classAnalytics.comprehensionDistribution} />
          </Card>
        </motion.div>

        {/* Learning Style Distribution */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 border-2 border-purple-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Learning Style Distribution
            </h2>
            <LearningStylePieChart data={classAnalytics.learningStyleDistribution} />
          </Card>
        </motion.div>
      </div>

      {/* Student Breakdown Table */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 mb-8 border-2 border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Student Breakdown</h2>
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Learning Style</TableHead>
                  <TableHead>Intervention</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.comprehensionScore}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={comprehensionLevelColors[student.comprehensionLevel]}
                      >
                        {comprehensionLevelLabels[student.comprehensionLevel]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {student.learningStyles.map((style) => (
                          <Badge
                            key={style}
                            variant="outline"
                            className="bg-purple-100 text-purple-800 border-purple-200 text-xs"
                          >
                            {learningStyleLabels[style]}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {student.intervention}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </motion.div>

      {/* CORE Instruction Recommendation */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-7 h-7 text-amber-600" />
            <h2 className="text-xl font-bold text-gray-800">
              CORE Instruction Recommendation
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {classAnalytics.recommendation}
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
