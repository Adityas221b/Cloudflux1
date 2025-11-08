import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  CircularProgress,
  Chip,
  Button,
  Fade,
  Zoom,
  Alert,
} from '@mui/material';
import {
  Storage,
  TrendingUp,
  AttachMoney,
  Speed,
  Refresh,
  Info,
  CloudDownload,
} from '@mui/icons-material';
import { keyframes } from '@mui/system';
import TierDistributionChart from './EnhancedTierChart';
import CostBreakdownChart from './EnhancedCostChart';
import TrendsChart from './TrendsChart';
import { dataAPI, analyticsAPI } from '../services/api';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const MetricCard = ({ title, value, icon, color, subtitle, trend, loading, delay = 0 }) => (
  <Zoom in={true} style={{ transitionDelay: `${delay}ms` }}>
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `2px solid ${color}30`,
        transition: 'all 0.3s',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: `0 12px 24px ${color}30`,
          borderColor: color,
        },
      }}
    >
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            animation: `${shimmer} 2s infinite`,
            backgroundSize: '1000px 100%',
          }}
        />
      )}
      <CardContent sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box
            sx={{
              bgcolor: color,
              borderRadius: 2,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 12px ${color}40`,
            }}
          >
            {icon}
          </Box>
          {trend && (
            <Chip
              label={trend}
              size="small"
              color={trend.includes('+') ? 'success' : 'error'}
              sx={{ fontWeight: 'bold' }}
            />
          )}
        </Box>
        <Typography variant="body2" color="text.secondary" gutterBottom fontWeight={500}>
          {title}
        </Typography>
        <Typography
          variant="h3"
          fontWeight="bold"
          color={color}
          sx={{ mb: 1, animation: loading ? 'none' : `${pulse} 2s ease-in-out` }}
        >
          {loading ? <CircularProgress size={32} /> : value}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  </Zoom>
);

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overview, setOverview] = useState(null);
  const [costs, setCosts] = useState(null);
  const [performance, setPerformance] = useState(null);
  const [tierDistribution, setTierDistribution] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [overviewRes, costsRes, perfRes, tierRes] = await Promise.all([
        analyticsAPI.getOverview(),
        analyticsAPI.getCosts(),
        analyticsAPI.getPerformance(),
        dataAPI.getTierDistribution(),
      ]);

      setOverview(overviewRes.data);
      setCosts(costsRes.data);
      setPerformance(perfRes.data);
      setTierDistribution(tierRes.data);
      setLastUpdate(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const stats = {
    totalObjects: overview?.total_objects || 0,
    monthlySavings: costs?.potential_monthly_savings || 0,
    avgLatency: performance?.avg_classification_time_ms || 0,
    costEfficiency: costs ? Math.round((costs.potential_monthly_savings / costs.current_monthly_cost) * 100) : 0,
  };

  const tierData = tierDistribution?.tiers || [];
  const costData = costs?.breakdown_by_provider || [];
  const trendsData = performance?.trends || [];

  const handleDownloadReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      summary: {
        totalObjects: stats.totalObjects,
        monthlySavings: `$${stats.monthlySavings}`,
        avgLatency: `${stats.avgLatency}ms`,
        costEfficiency: `${stats.costEfficiency}%`,
      },
      costs: {
        current: costs?.current_monthly_cost || 0,
        optimized: costs?.optimized_monthly_cost || 0,
        savings: costs?.potential_monthly_savings || 0,
      },
      tierDistribution: tierData,
      cloudProviders: costData,
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cloudflux-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Fade in={true} timeout={800}>
          <Box mb={4} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography
                variant="h3"
                fontWeight="bold"
                gutterBottom
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Cloud Analytics Dashboard
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Real-time insights into your multi-cloud infrastructure • Last updated: {lastUpdate.toLocaleTimeString()}
              </Typography>
            </Box>
            <Box display="flex" gap={2}>
              <Tooltip title="Download Report">
                <IconButton
                  onClick={handleDownloadReport}
                  color="primary"
                  sx={{
                    bgcolor: 'primary.light',
                    '&:hover': { bgcolor: 'primary.main', color: 'white' },
                  }}
                >
                  <CloudDownload />
                </IconButton>
              </Tooltip>
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadData}
                  disabled={loading}
                  color="primary"
                  sx={{
                    bgcolor: 'primary.light',
                    '&:hover': { bgcolor: 'primary.main', color: 'white' },
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : <Refresh />}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Fade>

        {/* Error Alert */}
        {error && (
          <Fade in={true}>
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          </Fade>
        )}

        {/* Metrics Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Total Data Objects"
              value={stats.totalObjects?.toLocaleString() || '0'}
              icon={<Storage sx={{ color: 'white', fontSize: 32 }} />}
              color="#2196f3"
              subtitle="Across all clouds"
              trend="+12%"
              loading={loading}
              delay={0}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Monthly Savings"
              value={`$${stats.monthlySavings?.toLocaleString() || '0'}`}
              icon={<AttachMoney sx={{ color: 'white', fontSize: 32 }} />}
              color="#4caf50"
              subtitle="Cost optimization"
              trend="+24%"
              loading={loading}
              delay={100}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Avg Classification Time"
              value={`${stats.avgLatency || '0'}ms`}
              icon={<Speed sx={{ color: 'white', fontSize: 32 }} />}
              color="#ff9800"
              subtitle="Real-time processing"
              trend="-8%"
              loading={loading}
              delay={200}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Cost Efficiency"
              value={`${stats.costEfficiency || '0'}%`}
              icon={<TrendingUp sx={{ color: 'white', fontSize: 32 }} />}
              color="#9c27b0"
              subtitle="Tier optimization"
              trend="+18%"
              loading={loading}
              delay={300}
            />
          </Grid>
        </Grid>

        {/* Charts */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Fade in={true} timeout={1000}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  transition: 'all 0.3s',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Storage Tier Distribution
                  </Typography>
                  <Tooltip title="Data classification by access patterns">
                    <IconButton size="small">
                      <Info />
                    </IconButton>
                  </Tooltip>
                </Box>
                <TierDistributionChart data={tierData} />
              </Paper>
            </Fade>
          </Grid>

          <Grid item xs={12} md={8}>
            <Fade in={true} timeout={1200}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  transition: 'all 0.3s',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Cost Breakdown by Cloud Provider
                  </Typography>
                  <Chip
                    label="Last 30 Days"
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </Box>
                <CostBreakdownChart data={costData} />
              </Paper>
            </Fade>
          </Grid>

          <Grid item xs={12}>
            <Fade in={true} timeout={1400}>
              <Paper
                sx={{
                  p: 3,
                  transition: 'all 0.3s',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Performance & Cost Trends
                  </Typography>
                  <Box display="flex" gap={1}>
                    <Chip label="Latency" size="small" color="warning" />
                    <Chip label="Cost" size="small" color="success" />
                  </Box>
                </Box>
                <TrendsChart data={trendsData} />
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;
