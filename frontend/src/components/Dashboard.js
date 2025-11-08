import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Chip,
  Button,
  Divider,
} from '@mui/material';
import {
  Storage,
  AttachMoney,
  Speed,
  TrendingUp,
  Refresh,
} from '@mui/icons-material';
import { analyticsAPI, dataAPI } from '../services/api';
import TierDistributionChart from './TierDistributionChart';
import CostBreakdownChart from './CostBreakdownChart';
import TrendsChart from './TrendsChart';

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
      setError(err.message || 'Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !overview) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Container>
    );
  }

  const summary = overview?.summary || {};
  const tierDist = tierDistribution?.count_by_tier || {};
  const costData = costs || {};

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={loadData}
          disabled={loading}
        >
          Refresh
        </Button>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={4}>
        {/* Total Objects */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Storage color="primary" sx={{ mr: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Total Objects
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold">
                {summary.total_objects?.toLocaleString() || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                {summary.total_size_gb?.toFixed(2) || 0} GB
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Cost */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <AttachMoney color="success" sx={{ mr: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Monthly Cost
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold" color="success.main">
                ${summary.total_monthly_cost?.toFixed(2) || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                ${summary.average_cost_per_gb?.toFixed(4) || 0}/GB
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Potential Savings */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ bgcolor: 'success.light', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <TrendingUp sx={{ mr: 1 }} />
                <Typography variant="body2">
                  Potential Savings
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold">
                ${costData.potential_monthly_savings?.toFixed(2) || 0}
              </Typography>
              <Chip
                label={`${costData.savings_percentage?.toFixed(1) || 0}% reduction`}
                size="small"
                sx={{ mt: 1, bgcolor: 'rgba(255,255,255,0.3)' }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Performance */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Speed color="info" sx={{ mr: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Avg Latency
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold" color="info.main">
                {performance?.avg_latency_ms?.toFixed(0) || 0}ms
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                {performance?.objects_classified_per_second?.toFixed(0) || 0} ops/sec
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} mb={4}>
        {/* Tier Distribution */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Storage Tier Distribution
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <TierDistributionChart data={tierDist} />
            <Box mt={2} display="flex" justifyContent="space-around">
              <Chip label={`HOT: ${tierDist.hot || 0}`} color="error" />
              <Chip label={`WARM: ${tierDist.warm || 0}`} color="warning" />
              <Chip label={`COLD: ${tierDist.cold || 0}`} color="info" />
            </Box>
          </Paper>
        </Grid>

        {/* Cost Breakdown */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Cost Breakdown by Tier
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <CostBreakdownChart data={costData} />
            <Box mt={2}>
              <Typography variant="body2" color="text.secondary">
                Annual Savings: <strong>${(costData.potential_annual_savings || 0).toFixed(2)}</strong>
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} mb={4}>
        {/* Trends */}
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Historical Trends (7 Days)
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <TrendsChart />
          </Paper>
        </Grid>
      </Grid>

      {/* Migration Stats */}
      {overview?.migration_stats && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Migration Activity
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Box textAlign="center">
                <Typography variant="h4" color="primary">
                  {overview.migration_stats.total_jobs}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Jobs
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Box textAlign="center">
                <Typography variant="h4" color="success.main">
                  {overview.migration_stats.completed}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Box textAlign="center">
                <Typography variant="h4" color="warning.main">
                  {overview.migration_stats.in_progress}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  In Progress
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Box textAlign="center">
                <Typography variant="h4" color="text.secondary">
                  {overview.migration_stats.pending}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
};

export default Dashboard;
