import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
`;

const COLORS = {
  HOT: '#f44336',
  WARM: '#ff9800',
  COLD: '#2196f3',
  ARCHIVE: '#9e9e9e',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.98)',
          p: 2,
          borderRadius: 2,
          boxShadow: 4,
          border: `2px solid ${COLORS[payload[0].name] || '#ccc'}`,
          animation: `${fadeIn} 0.2s ease-out`,
        }}
      >
        <Typography variant="subtitle2" fontWeight="bold" color={COLORS[payload[0].name]}>
          {payload[0].name} Tier
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Objects: {payload[0].value.toLocaleString()}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {((payload[0].value / payload[0].payload.total) * 100).toFixed(1)}% of total
        </Typography>
      </Box>
    );
  }
  return null;
};

const TierDistributionChart = ({ data }) => {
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

  const total = data.reduce((sum, item) => sum + item.count, 0);
  const chartData = data.map((item) => ({
    name: item.tier,
    value: item.count,
    total: total,
  }));

  return (
    <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            innerRadius={40}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[entry.name] || '#cccccc'}
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '14px',
              fontWeight: '500',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default TierDistributionChart;
