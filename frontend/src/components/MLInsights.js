import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
} from '@mui/material';
import {
  Psychology,
  TrendingUp,
  Lightbulb,
  Refresh,
} from '@mui/icons-material';
import { mlAPI } from '../services/api';

const MLInsights = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [training, setTraining] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [infoRes, recRes] = await Promise.all([
        mlAPI.getModelInfo(),
        mlAPI.getRecommendations(),
      ]);
      
      setModelInfo(infoRes.data);
      setRecommendations(recRes.data.recommendations || []);
      setError(null);
    } catch (err) {
      setError('Failed to load ML insights');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTrainModel = async () => {
    try {
      setTraining(true);
      setError(null);
      await mlAPI.trainModel();
      await loadData();
    } catch (err) {
      setError('Failed to train model');
      console.error(err);
    } finally {
      setTraining(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'success';
    if (confidence >= 0.6) return 'warning';
    return 'error';
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center">
          <Psychology sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
          <Box>
            <Typography variant="h4" fontWeight="bold">
              ML Insights & Predictions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              AI-powered access pattern predictions and optimization recommendations
            </Typography>
          </Box>
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={training ? <CircularProgress size={20} /> : <Psychology />}
            onClick={handleTrainModel}
            disabled={training}
            sx={{ mr: 1 }}
          >
            {training ? 'Training...' : 'Train Model'}
          </Button>
          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={loadData}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Model Info */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Status
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Type: <strong>{modelInfo?.model_type || 'Not trained'}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Trained: <strong>{modelInfo?.is_trained ? 'Yes' : 'No'}</strong>
                </Typography>
                {modelInfo?.training_samples && (
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Training Samples: <strong>{modelInfo.training_samples}</strong>
                  </Typography>
                )}
                {modelInfo?.last_trained && (
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Last Trained: <strong>{new Date(modelInfo.last_trained).toLocaleString()}</strong>
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recommendations
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box textAlign="center">
                <Typography variant="h2" color="primary.main">
                  {recommendations.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Recommendations
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Prediction Accuracy
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box textAlign="center">
                <Typography variant="h2" color="success.main">
                  {modelInfo?.accuracy ? `${(modelInfo.accuracy * 100).toFixed(1)}%` : 'N/A'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Model Confidence
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recommendations List */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box display="flex" alignItems="center" mb={2}>
          <Lightbulb sx={{ mr: 1, color: 'warning.main' }} />
          <Typography variant="h6">
            Optimization Recommendations
          </Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />

        {recommendations.length === 0 ? (
          <Box textAlign="center" py={4}>
            <Typography color="text.secondary">
              No recommendations available. Train the model or add more data objects.
            </Typography>
          </Box>
        ) : (
          <List>
            {recommendations.map((rec, index) => (
              <React.Fragment key={index}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Box display="flex" alignItems="center">
                          <TrendingUp sx={{ mr: 1, color: 'success.main' }} />
                          <Typography variant="body1" fontWeight="bold">
                            Object: {rec.file_id?.substring(0, 12)}...
                          </Typography>
                        </Box>
                        <Box>
                          <Chip 
                            label={`${rec.current_tier} → ${rec.recommended_tier}`}
                            color="primary"
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          <Chip 
                            label={`Confidence: ${(rec.confidence * 100).toFixed(0)}%`}
                            color={getConfidenceColor(rec.confidence)}
                            size="small"
                          />
                        </Box>
                      </Box>
                    }
                    secondary={
                      <Box mt={1}>
                        <Typography variant="body2" color="text.secondary">
                          {rec.reason}
                        </Typography>
                        <Typography variant="body2" color="success.main" mt={0.5}>
                          💰 Potential savings: ${rec.potential_savings?.toFixed(2) || 0}/month
                        </Typography>
                        {rec.predicted_access_pattern && (
                          <Box mt={1}>
                            <Typography variant="caption" color="text.secondary">
                              Predicted Access (7 days): {rec.predicted_access_pattern.next_7_days?.toFixed(0) || 0} accesses
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    }
                  />
                </ListItem>
                {index < recommendations.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>

      {/* Info Box */}
      <Alert severity="info" sx={{ mt: 3 }}>
        <Typography variant="body2">
          <strong>How it works:</strong> Our ML model analyzes historical access patterns, 
          file metadata, and usage trends to predict future access frequencies. 
          Based on these predictions, we recommend optimal storage tier placements to 
          minimize costs while maintaining performance requirements.
        </Typography>
      </Alert>
    </Container>
  );
};

export default MLInsights;
