import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analyticsAPI } from '../services/api';

const TrendsChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadTrends = async () => {
      try {
        const response = await analyticsAPI.getTrends();
        setData(response.data.trends || []);
      } catch (error) {
        console.error('Failed to load trends:', error);
      }
    };

    loadTrends();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip />
        <Legend />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey="total_objects" 
          stroke="#2196f3" 
          name="Total Objects"
          strokeWidth={2}
        />
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="total_cost" 
          stroke="#4caf50" 
          name="Total Cost ($)"
          strokeWidth={2}
        />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey="hot_count" 
          stroke="#f44336" 
          name="HOT Tier"
        />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey="warm_count" 
          stroke="#ff9800" 
          name="WARM Tier"
        />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey="cold_count" 
          stroke="#03a9f4" 
          name="COLD Tier"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TrendsChart;
