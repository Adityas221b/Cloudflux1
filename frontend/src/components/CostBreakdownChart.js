import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CostBreakdownChart = ({ data }) => {
  const costByTier = data?.cost_by_tier || {};
  
  const chartData = [
    { 
      tier: 'HOT', 
      current: costByTier.hot?.current_cost || 0,
      optimized: costByTier.hot?.optimized_cost || 0,
    },
    { 
      tier: 'WARM', 
      current: costByTier.warm?.current_cost || 0,
      optimized: costByTier.warm?.optimized_cost || 0,
    },
    { 
      tier: 'COLD', 
      current: costByTier.cold?.current_cost || 0,
      optimized: costByTier.cold?.optimized_cost || 0,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="tier" />
        <YAxis />
        <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
        <Legend />
        <Bar dataKey="current" fill="#f44336" name="Current Cost" />
        <Bar dataKey="optimized" fill="#4caf50" name="Optimized Cost" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CostBreakdownChart;
