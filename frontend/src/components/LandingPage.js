import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Paper,
} from '@mui/material';
import {
  CloudSync,
  TrendingUp,
  Speed,
  Psychology,
  Security,
  AttachMoney,
  Storage,
  EmojiObjects,
  ArrowForward,
  CheckCircle,
} from '@mui/icons-material';
import { keyframes } from '@mui/system';
import ParticleBackground from './ParticleBackground';

// Animations
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.5); }
  50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.8), 0 0 60px rgba(102, 126, 234, 0.6); }
`;

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Psychology sx={{ fontSize: 48 }} />,
      title: 'AI-Powered Intelligence',
      description: 'Machine learning predicts access patterns with 87% accuracy',
      color: '#9c27b0',
    },
    {
      icon: <AttachMoney sx={{ fontSize: 48 }} />,
      title: '40-60% Cost Reduction',
      description: 'Automated tier optimization saves thousands monthly',
      color: '#4caf50',
    },
    {
      icon: <CloudSync sx={{ fontSize: 48 }} />,
      title: 'Multi-Cloud Orchestration',
      description: 'Seamlessly manage AWS, Azure, and GCP from one platform',
      color: '#2196f3',
    },
    {
      icon: <Speed sx={{ fontSize: 48 }} />,
      title: 'Real-Time Analytics',
      description: 'Live monitoring and instant insights into your data',
      color: '#ff9800',
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance-ready architecture',
      color: '#f44336',
    },
    {
      icon: <EmojiObjects sx={{ fontSize: 48 }} />,
      title: 'Intelligent Automation',
      description: 'Set it and forget it - AI handles optimization 24/7',
      color: '#ffc107',
    },
  ];

  const stats = [
    { value: '87%', label: 'ML Accuracy' },
    { value: '40-60%', label: 'Cost Savings' },
    { value: '<100ms', label: 'Classification Speed' },
    { value: '1000+', label: 'Events/Second' },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          pt: 12,
          pb: 16,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <ParticleBackground />
        {/* Animated Background Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            animation: `${float} 6s ease-in-out infinite`,
            backdropFilter: 'blur(20px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            left: '5%',
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            animation: `${float} 8s ease-in-out infinite`,
            backdropFilter: 'blur(20px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '40%',
            left: '15%',
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            animation: `${float} 10s ease-in-out infinite`,
            backdropFilter: 'blur(10px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '30%',
            right: '20%',
            width: 250,
            height: 250,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            animation: `${float} 7s ease-in-out infinite`,
            backdropFilter: 'blur(15px)',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box textAlign="center" sx={{ animation: `${fadeIn} 1s ease-out` }}>
            <Box display="flex" alignItems="center" justifyContent="center" mb={3}>
              <Box
                sx={{
                  animation: `${rotate} 20s linear infinite`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CloudSync sx={{ fontSize: 80, mr: 2, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.5))' }} />
              </Box>
              <Typography
                variant="h1"
                fontWeight="bold"
                fontSize={{ xs: 48, md: 72 }}
                sx={{
                  textShadow: '0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                CloudFlux AI
              </Typography>
            </Box>

            <Typography variant="h4" mb={2} fontWeight={300} fontSize={{ xs: 24, md: 36 }}>
              Intelligent Multi-Cloud Data Orchestration
            </Typography>

            <Typography variant="h6" mb={4} sx={{ opacity: 0.9 }} fontSize={{ xs: 16, md: 20 }}>
              Reduce cloud storage costs by 40-60% with AI-powered tier optimization
            </Typography>

            <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/dashboard')}
                endIcon={<ArrowForward />}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  px: 4,
                  py: 2,
                  fontSize: 18,
                  fontWeight: 'bold',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.95)',
                    transform: 'translateY(-4px) scale(1.05)',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.3)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  animation: `${pulse} 2s ease-in-out infinite`,
                }}
              >
                Launch Dashboard
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/ml-insights')}
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  borderWidth: 2,
                  px: 4,
                  py: 2,
                  fontSize: 18,
                  borderRadius: 3,
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    borderColor: 'white',
                    borderWidth: 2,
                    bgcolor: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 32px rgba(255,255,255,0.2)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                View AI Insights
              </Button>
            </Box>

            {/* Stats Bar */}
            <Paper
              elevation={8}
              sx={{
                mt: 6,
                p: 3,
                bgcolor: 'rgba(255,255,255,0.95)',
                borderRadius: 3,
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.3)',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 16px 64px rgba(0,0,0,0.25)',
                },
              }}
            >
              <Grid container spacing={3}>
                {stats.map((stat, index) => (
                  <Grid item xs={6} md={3} key={index}>
                    <Typography variant="h3" color="primary" fontWeight="bold">
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box textAlign="center" mb={8}>
          <Chip
            label="FEATURES"
            color="primary"
            sx={{ mb: 2, fontSize: 14, fontWeight: 'bold' }}
          />
          <Typography variant="h2" fontWeight="bold" mb={2}>
            Everything You Need
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Powered by cutting-edge AI and built for enterprise scale
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                elevation={3}
                sx={{
                  height: '100%',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  animation: `${fadeIn} 0.5s ease-out ${index * 0.1}s backwards`,
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.02)',
                    boxShadow: `0 20px 60px ${feature.color}40`,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(90deg, transparent, ${feature.color}20, transparent)`,
                    transition: 'left 0.5s',
                  },
                  '&:hover::before': {
                    left: '100%',
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center', p: 4 }}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: feature.color,
                      mx: 'auto',
                      mb: 2,
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'rotate(360deg) scale(1.1)',
                        boxShadow: `0 8px 32px ${feature.color}60`,
                      },
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h5" fontWeight="bold" mb={2}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How It Works Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Chip
              label="HOW IT WORKS"
              color="secondary"
              sx={{ mb: 2, fontSize: 14, fontWeight: 'bold' }}
            />
            <Typography variant="h2" fontWeight="bold" mb={2}>
              Three Simple Steps
            </Typography>
            <Typography variant="h6" color="text.secondary">
              From data chaos to cost savings in minutes
            </Typography>
          </Box>

          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'white',
                  border: '3px solid',
                  borderColor: 'primary.main',
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.05)',
                    boxShadow: '0 20px 60px rgba(25, 118, 210, 0.3)',
                    borderColor: 'primary.dark',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #2196f3, #21cbf3)',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s',
                  },
                  '&:hover::before': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(25, 118, 210, 0.3)',
                    transition: 'all 0.4s',
                    '&:hover': {
                      transform: 'rotate(360deg) scale(1.1)',
                      boxShadow: '0 12px 32px rgba(25, 118, 210, 0.5)',
                    },
                  }}
                >
                  <Typography variant="h1" color="white" fontWeight="bold">
                    1
                  </Typography>
                </Box>
                <Typography variant="h5" fontWeight="bold" mb={2} color="primary.main">
                  Connect Your Cloud
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Link AWS, Azure, or GCP accounts in seconds
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'white',
                  border: '3px solid',
                  borderColor: 'secondary.main',
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.05)',
                    boxShadow: '0 20px 60px rgba(220, 0, 78, 0.3)',
                    borderColor: 'secondary.dark',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #dc004e, #f50057)',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s',
                  },
                  '&:hover::before': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'secondary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(220, 0, 78, 0.3)',
                    transition: 'all 0.4s',
                    '&:hover': {
                      transform: 'rotate(360deg) scale(1.1)',
                      boxShadow: '0 12px 32px rgba(220, 0, 78, 0.5)',
                    },
                  }}
                >
                  <Typography variant="h1" color="white" fontWeight="bold">
                    2
                  </Typography>
                </Box>
                <Typography variant="h5" fontWeight="bold" mb={2} color="secondary.main">
                  AI Analyzes Data
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Machine learning classifies and predicts access patterns
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'white',
                  border: '3px solid',
                  borderColor: 'success.main',
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.05)',
                    boxShadow: '0 20px 60px rgba(76, 175, 80, 0.3)',
                    borderColor: 'success.dark',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #4caf50, #8bc34a)',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s',
                  },
                  '&:hover::before': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'success.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(76, 175, 80, 0.3)',
                    transition: 'all 0.4s',
                    '&:hover': {
                      transform: 'rotate(360deg) scale(1.1)',
                      boxShadow: '0 12px 32px rgba(76, 175, 80, 0.5)',
                    },
                  }}
                >
                  <Typography variant="h1" color="white" fontWeight="bold">
                    3
                  </Typography>
                </Box>
                <Typography variant="h5" fontWeight="bold" mb={2} color="success.main">
                  Watch Savings Grow
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Automatic optimization delivers 40-60% cost reduction
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h2" fontWeight="bold" mb={3}>
          Ready to Transform Your Cloud?
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={4}>
          Join forward-thinking companies saving millions on cloud storage
        </Typography>
        
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/dashboard')}
          endIcon={<ArrowForward />}
          sx={{
            px: 6,
            py: 2.5,
            fontSize: 20,
            fontWeight: 'bold',
            borderRadius: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
            animation: `${glow} 2s ease-in-out infinite`,
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              transform: 'translateY(-4px) scale(1.05)',
              boxShadow: '0 16px 48px rgba(102, 126, 234, 0.6)',
            },
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          Get Started Now
        </Button>

        <Box mt={6} display="flex" justifyContent="center" gap={4} flexWrap="wrap">
          <Box display="flex" alignItems="center">
            <CheckCircle color="success" sx={{ mr: 1 }} />
            <Typography>No Credit Card Required</Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <CheckCircle color="success" sx={{ mr: 1 }} />
            <Typography>Free Demo</Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <CheckCircle color="success" sx={{ mr: 1 }} />
            <Typography>Enterprise Ready</Typography>
          </Box>
        </Box>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.900', color: 'white', py: 4, textAlign: 'center' }}>
        <Typography variant="body1" mb={1}>
          © 2025 CloudFlux AI - NetApp Hackathon Project
        </Typography>
        <Typography variant="body2" color="grey.400">
          Intelligent Multi-Cloud Data Orchestration Platform
        </Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;
