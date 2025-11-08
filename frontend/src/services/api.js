/**
 * API Service for CloudFlux AI
 */
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Data Management
export const dataAPI = {
  // Get all data objects
  getObjects: (params = {}) => 
    apiClient.get('/api/data/objects', { params }),
  
  // Get single object
  getObject: (fileId) => 
    apiClient.get(`/api/data/objects/${fileId}`),
  
  // Create object
  createObject: (data) => 
    apiClient.post('/api/data/objects', data),
  
  // Batch create objects
  batchCreate: (count = 100) => 
    apiClient.post(`/api/data/objects/batch-create?count=${count}`),
  
  // Classify object
  classifyObject: (fileId) => 
    apiClient.post(`/api/data/objects/${fileId}/classify`),
  
  // Delete object
  deleteObject: (fileId) => 
    apiClient.delete(`/api/data/objects/${fileId}`),
  
  // Get tier distribution
  getTierDistribution: () => 
    apiClient.get('/api/data/tiers/distribution'),
};

// Analytics
export const analyticsAPI = {
  // Get overview
  getOverview: () => 
    apiClient.get('/api/analytics/overview'),
  
  // Get cost breakdown
  getCosts: () => 
    apiClient.get('/api/analytics/costs'),
  
  // Get performance metrics
  getPerformance: () => 
    apiClient.get('/api/analytics/performance'),
  
  // Get trends
  getTrends: () => 
    apiClient.get('/api/analytics/trends'),
  
  // Get savings opportunities
  getSavings: () => 
    apiClient.get('/api/analytics/savings'),
};

// Migration
export const migrationAPI = {
  // Get all jobs
  getJobs: (status = null) => 
    apiClient.get('/api/migration/jobs', { params: { status } }),
  
  // Get single job
  getJob: (jobId) => 
    apiClient.get(`/api/migration/jobs/${jobId}`),
  
  // Create migration job
  createJob: (data) => 
    apiClient.post('/api/migration/jobs', data),
  
  // Cancel job
  cancelJob: (jobId) => 
    apiClient.delete(`/api/migration/jobs/${jobId}`),
  
  // Estimate migration
  estimateMigration: (data) => 
    apiClient.post('/api/migration/estimate', data),
};

// Machine Learning
export const mlAPI = {
  // Get predictions
  predict: (fileId) => 
    apiClient.post(`/api/ml/predict/${fileId}`),
  
  // Train model
  trainModel: () => 
    apiClient.post('/api/ml/train'),
  
  // Get model info
  getModelInfo: () => 
    apiClient.get('/api/ml/model-info'),
  
  // Get recommendations
  getRecommendations: () => 
    apiClient.get('/api/ml/recommendations'),
};

// Health check
export const healthAPI = {
  check: () => apiClient.get('/health'),
};

export default apiClient;
