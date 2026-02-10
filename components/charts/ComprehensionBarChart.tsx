'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ComprehensionLevel } from '@/types';
import { comprehensionLevelLabels } from '@/lib/utils/helpers';

interface ComprehensionBarChartProps {
  data: {
    level: ComprehensionLevel;
    count: number;
  }[];
}

const COLORS = {
  'reteach': '#ef4444',
  'grade-level': '#3b82f6',
  'advanced': '#10b981',
};

export default function ComprehensionBarChart({ data }: ComprehensionBarChartProps) {
  const chartData = data.map(item => ({
    name: comprehensionLevelLabels[item.level],
    count: item.count,
    fill: COLORS[item.level],
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" radius={[8, 8, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
