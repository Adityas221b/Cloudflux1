import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.98)',
          p: 2,
          borderRadius: 2,
          boxShadow: 4,
          border: '2px solid #667eea',
          animation: `${fadeIn} 0.2s ease-out`,
        }}
      >
        <Typography variant="subtitle2" fontWeight="bold" color="primary">
          {payload[0].payload.provider}
        </Typography>
        <Typography variant="body2" color="error.main">
          Current: ${payload[0].value?.toLocaleString()}
        </Typography>
        <Typography variant="body2" color="success.main">
          Optimized: ${payload[1].value?.toLocaleString()}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Savings: ${(payload[0].value - payload[1].value)?.toLocaleString()}
        </Typography>
      </Box>
    );
  }
  return null;
};

const CostBreakdownChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <Box
        sx={{
          height: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography color="text.secondary">No data available</Typography>
      </Box>
    );
  }

  const colors = ['#2196f3', '#4caf50', '#ff9800'];

  return (
    <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f44336" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#f44336" stopOpacity={0.4} />
            </linearGradient>
            <linearGradient id="optimizedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4caf50" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#4caf50" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis
            dataKey="provider"
            tick={{ fill: '#666', fontSize: 12, fontWeight: 500 }}
            axisLine={{ stroke: '#ccc' }}
          />
          <YAxis
            tick={{ fill: '#666', fontSize: 12 }}
            axisLine={{ stroke: '#ccc' }}
            label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft', style: { fill: '#666' } }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(102, 126, 234, 0.1)' }} />
          <Legend
            wrapperStyle={{ paddingTop: '20px', fontSize: '14px', fontWeight: '500' }}
            iconType="square"
          />
          <Bar
            dataKey="current_cost"
            fill="url(#currentGradient)"
            name="Current Cost"
            radius={[8, 8, 0, 0]}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(244, 67, 54, 0.3))',
                }}
              />
            ))}
          </Bar>
          <Bar
            dataKey="optimized_cost"
            fill="url(#optimizedGradient)"
            name="Optimized Cost"
            radius={[8, 8, 0, 0]}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(76, 175, 80, 0.3))',
                }}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default CostBreakdownChart;
