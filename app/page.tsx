'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Upload,
  GraduationCap,
  FileText,
  BarChart3,
  Users,
  Brain,
  Target,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { loadDemoData } = useApp();
  const router = useRouter();

  const handleStartDemo = () => {
    loadDemoData();
    router.push('/demo');
  };

  const features = [
    {
      icon: Upload,
      title: 'Upload Lessons',
      description: 'Upload or paste lesson plans to begin analysis',
      href: '/upload',
    },
    {
      icon: GraduationCap,
      title: 'Student Demo',
      description: 'See quiz generation and CORE analysis in action',
      href: '/demo',
    },
    {
      icon: FileText,
      title: 'Personalized Assignments',
      description: 'AI-generated assignments tailored to learning styles',
      href: '/assignment',
    },
    {
      icon: BarChart3,
      title: 'Teacher Dashboard',
      description: 'Class analytics and intervention recommendations',
      href: '/dashboard',
    },
    {
      icon: Users,
      title: 'Parent Reports',
      description: 'Clear, actionable progress reports for families',
      href: '/parent-report',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full mb-6 text-sm font-medium">
          <Sparkles className="w-4 h-4" />
          CORE Intelligence Demo
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          INTELIFLOW CORE
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          AI-powered adaptive learning platform that analyzes comprehension, identifies learning styles,
          and creates personalized assignments for every student.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={handleStartDemo}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
          >
            Start Demo
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <Link href="/upload">
            <Button size="lg" variant="outline">
              Upload Your Lesson
            </Button>
          </Link>
        </div>
      </div>

      {/* Key Benefits */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <Card className="p-6 border-2 hover:border-blue-300 transition-colors">
          <Brain className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">CORE Analysis</h3>
          <p className="text-gray-600">
            Comprehension, Observation, Readiness, and Engagement intelligence for every student.
          </p>
        </Card>

        <Card className="p-6 border-2 hover:border-purple-300 transition-colors">
          <Target className="w-12 h-12 text-purple-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Learning Styles</h3>
          <p className="text-gray-600">
            Identifies visual, auditory, kinesthetic, and tactile learning preferences.
          </p>
        </Card>

        <Card className="p-6 border-2 hover:border-green-300 transition-colors">
          <Sparkles className="w-12 h-12 text-green-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">IB ATL Aligned</h3>
          <p className="text-gray-600">
            Assignments aligned with IB Approaches to Learning skills for 21st-century learners.
          </p>
        </Card>
      </div>

      {/* Features Grid */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Demo Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="p-6 h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <Icon className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Demo Flow */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-2">
        <h2 className="text-2xl font-bold mb-6 text-center">Demo Flow</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">
              1
            </div>
            <p className="text-sm font-medium">Upload Lesson</p>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90 md:rotate-0" />

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mb-2">
              2
            </div>
            <p className="text-sm font-medium">Generate Quiz</p>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90 md:rotate-0" />

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">
              3
            </div>
            <p className="text-sm font-medium">Run Analysis</p>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90 md:rotate-0" />

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mb-2">
              4
            </div>
            <p className="text-sm font-medium">Create Assignment</p>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90 md:rotate-0" />

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">
              5
            </div>
            <p className="text-sm font-medium">View Insights</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
