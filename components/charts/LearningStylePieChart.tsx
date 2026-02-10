'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { LearningStyle } from '@/types';
import { learningStyleLabels, learningStyleColors } from '@/lib/utils/helpers';

interface LearningStylePieChartProps {
  data: {
    style: LearningStyle;
    percentage: number;
  }[];
}

export default function LearningStylePieChart({ data }: LearningStylePieChartProps) {
  const chartData = data.map(item => ({
    name: learningStyleLabels[item.style],
    value: item.percentage,
    fill: learningStyleColors[item.style],
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `${value}%`} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
