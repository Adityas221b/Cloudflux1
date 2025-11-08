import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  Refresh,
  Add,
  Cancel,
  CloudUpload,
} from '@mui/icons-material';
import { migrationAPI } from '../services/api';

const CLOUD_PROVIDERS = ['AWS', 'AZURE', 'GCP'];
const STORAGE_TIERS = ['HOT', 'WARM', 'COLD'];

const MigrationMonitor = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [newJob, setNewJob] = useState({
    source_provider: 'AWS',
    target_provider: 'AZURE',
    target_tier: 'WARM',
    data_size_gb: 100,
  });

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await migrationAPI.getJobs();
      setJobs(response.data.jobs || []);
      setError(null);
    } catch (err) {
      setError('Failed to load migration jobs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(loadJobs, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateJob = async () => {
    try {
      await migrationAPI.createJob(newJob);
      setOpenDialog(false);
      setNewJob({
        source_provider: 'AWS',
        target_provider: 'AZURE',
        target_tier: 'WARM',
        data_size_gb: 100,
      });
      loadJobs();
    } catch (err) {
      setError('Failed to create migration job');
      console.error(err);
    }
  };

  const handleCancelJob = async (jobId) => {
    try {
      await migrationAPI.cancelJob(jobId);
      loadJobs();
    } catch (err) {
      setError(`Failed to cancel job ${jobId}`);
      console.error(err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in_progress':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Migration Monitor
        </Typography>
        <Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            sx={{ mr: 1 }}
          >
            New Migration
          </Button>
          <IconButton onClick={loadJobs}>
            <Refresh />
          </IconButton>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Jobs Table */}
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Job ID</TableCell>
              <TableCell>Source → Target</TableCell>
              <TableCell>Tier</TableCell>
              <TableCell>Size</TableCell>
              <TableCell>Progress</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Cost</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && jobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <LinearProgress />
                </TableCell>
              </TableRow>
            ) : jobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <Typography color="text.secondary">
                    No migration jobs found. Create one to get started!
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              jobs.map((job) => (
                <TableRow key={job.job_id}>
                  <TableCell>
                    <Typography variant="body2" fontFamily="monospace">
                      {job.job_id.substring(0, 8)}...
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <Chip label={job.source_provider} size="small" sx={{ mr: 1 }} />
                      <CloudUpload fontSize="small" sx={{ mx: 0.5 }} />
                      <Chip label={job.target_provider} size="small" />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={job.target_tier} 
                      size="small"
                      color={
                        job.target_tier === 'HOT' ? 'error' :
                        job.target_tier === 'WARM' ? 'warning' : 'info'
                      }
                    />
                  </TableCell>
                  <TableCell>{job.data_size_gb.toFixed(2)} GB</TableCell>
                  <TableCell>
                    <Box sx={{ width: '100%' }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={job.progress} 
                        sx={{ mb: 0.5 }}
                      />
                      <Typography variant="caption">
                        {job.progress.toFixed(0)}%
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={job.status.replace('_', ' ').toUpperCase()} 
                      size="small"
                      color={getStatusColor(job.status)}
                    />
                  </TableCell>
                  <TableCell>
                    ${job.estimated_cost.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">
                      {new Date(job.created_at).toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {job.status === 'in_progress' && (
                      <IconButton 
                        size="small" 
                        color="error"
                        onClick={() => handleCancelJob(job.job_id)}
                      >
                        <Cancel />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Create Job Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Migration Job</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              select
              label="Source Provider"
              value={newJob.source_provider}
              onChange={(e) => setNewJob({ ...newJob, source_provider: e.target.value })}
              fullWidth
            >
              {CLOUD_PROVIDERS.map((provider) => (
                <MenuItem key={provider} value={provider}>
                  {provider}
                </MenuItem>
              ))}
            </TextField>
            
            <TextField
              select
              label="Target Provider"
              value={newJob.target_provider}
              onChange={(e) => setNewJob({ ...newJob, target_provider: e.target.value })}
              fullWidth
            >
              {CLOUD_PROVIDERS.map((provider) => (
                <MenuItem key={provider} value={provider}>
                  {provider}
                </MenuItem>
              ))}
            </TextField>
            
            <TextField
              select
              label="Target Tier"
              value={newJob.target_tier}
              onChange={(e) => setNewJob({ ...newJob, target_tier: e.target.value })}
              fullWidth
            >
              {STORAGE_TIERS.map((tier) => (
                <MenuItem key={tier} value={tier}>
                  {tier}
                </MenuItem>
              ))}
            </TextField>
            
            <TextField
              type="number"
              label="Data Size (GB)"
              value={newJob.data_size_gb}
              onChange={(e) => setNewJob({ ...newJob, data_size_gb: parseFloat(e.target.value) })}
              fullWidth
              inputProps={{ min: 1, step: 0.1 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateJob} variant="contained">
            Create Job
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MigrationMonitor;
