'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Upload as UploadIcon, FileText, Loader2 } from 'lucide-react';
import { useApp } from '@/lib/stores/AppContext';
import { Lesson } from '@/types';

export default function UploadLessonPage() {
  const router = useRouter();
  const { setLesson } = useApp();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      // Simulate file reading
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setContent(text);
        if (!title) {
          setTitle(file.name.replace(/\.[^/.]+$/, ''));
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert('Please provide both a title and lesson content.');
      return;
    }

    setIsLoading(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      uploadMethod: fileName ? 'file' : 'text',
      status: 'uploaded',
      createdAt: new Date(),
    };

    setLesson(newLesson);
    setIsLoading(false);

    // Redirect to demo page
    router.push('/demo');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Upload Lesson
        </h1>
        <p className="text-gray-600 text-lg">
          Upload or paste a lesson plan to generate CORE insights
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Lesson Title */}
        <Card className="p-6">
          <label className="block mb-2 font-semibold text-gray-700">
            Lesson Title
          </label>
          <Input
            type="text"
            placeholder="e.g., American Revolution Overview"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg"
            disabled={isLoading}
          />
        </Card>

        {/* File Upload */}
        <Card className="p-6">
          <label className="block mb-4 font-semibold text-gray-700">
            Upload Lesson File
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".txt,.doc,.docx"
              onChange={handleFileUpload}
              disabled={isLoading}
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              {fileName ? (
                <>
                  <FileText className="w-16 h-16 text-blue-600 mb-4" />
                  <p className="text-blue-600 font-medium">{fileName}</p>
                  <p className="text-sm text-gray-500 mt-2">Click to change file</p>
                </>
              ) : (
                <>
                  <UploadIcon className="w-16 h-16 text-gray-400 mb-4" />
                  <p className="text-gray-600 font-medium mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500">
                    TXT, DOC, or DOCX files
                  </p>
                </>
              )}
            </label>
          </div>
        </Card>

        {/* Text Input (Backup) */}
        <Card className="p-6">
          <label className="block mb-4 font-semibold text-gray-700">
            Paste Lesson Text
            <span className="text-sm font-normal text-gray-500 ml-2">
              (Backup Option)
            </span>
          </label>
          <Textarea
            placeholder="Paste your lesson content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className="text-base"
            disabled={isLoading}
          />
          <p className="text-sm text-gray-500 mt-2">
            {content.length} characters
          </p>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button
            type="submit"
            size="lg"
            disabled={isLoading || !title.trim() || !content.trim()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              'Submit Lesson'
            )}
          </Button>
        </div>
      </form>

      {/* Quick Demo Button */}
      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-3">Want to see the demo first?</p>
        <Button
          variant="outline"
          onClick={() => router.push('/')}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
