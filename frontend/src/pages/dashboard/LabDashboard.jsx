import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  IconButton,
  Tooltip,
  Alert,
  TextField
} from '@mui/material';
import {
  Science,
  Assignment,
  Timer,
  CheckCircle,
  Refresh,
  Search,
  FilterList
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LabDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [stats, setStats] = useState({
    pendingTests: 0,
    completedTests: 0,
    todayAppointments: 0,
    totalSamples: 0,
    urgentTests: 0,
    criticalResults: 0
  });

  const [recentTests, setRecentTests] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        fetchDashboardData(),
        fetchRecentTests()
      ]);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/lab/dashboard-stats');
      if (!response.ok) throw new Error('Failed to fetch stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      throw error;
    }
  };

  const fetchRecentTests = async () => {
    try {
      const response = await fetch('/api/lab/recent-tests');
      if (!response.ok) throw new Error('Failed to fetch tests');
      const data = await response.json();
      setRecentTests(data);
    } catch (error) {
      console.error('Error fetching recent tests:', error);
      throw error;
    }
  };

  const handleTestAction = async (testId, action) => {
    try {
      const response = await fetch(`/api/lab/tests/${testId}/${action}`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error(`Failed to ${action} test`);
      loadDashboardData();
    } catch (error) {
      setError(`Failed to ${action} test. Please try again.`);
    }
  };

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card sx={{ 
      height: '100%', 
      backgroundColor: color,
      transition: 'transform 0.2s',
      '&:hover': {
        transform: 'scale(1.02)',
        boxShadow: 3
      }
    }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          {icon}
          <Typography variant="h4" component="div">
            {value}
          </Typography>
        </Box>
        <Typography variant="h6" sx={{ mt: 1 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );

  const filteredTests = recentTests.filter(test => 
    test.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.id.toString().includes(searchTerm)
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Typography variant="h4">
          Laboratory Dashboard
        </Typography>
        <IconButton onClick={loadDashboardData} title="Refresh data">
          <Refresh />
        </IconButton>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending Tests"
            value={stats.pendingTests}
            icon={<Timer sx={{ fontSize: 40, color: '#ff9800' }} />}
            color="#fff3e0"
            subtitle="Awaiting processing"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completed Tests"
            value={stats.completedTests}
            icon={<CheckCircle sx={{ fontSize: 40, color: '#4caf50' }} />}
            color="#e8f5e9"
            subtitle="Last 24 hours"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Today's Appointments"
            value={stats.todayAppointments}
            icon={<Assignment sx={{ fontSize: 40, color: '#2196f3' }} />}
            color="#e3f2fd"
            subtitle="Scheduled tests"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Samples"
            value={stats.totalSamples}
            icon={<Science sx={{ fontSize: 40, color: '#9c27b0' }} />}
            color="#f3e5f5"
            subtitle="In processing"
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h6">
            Recent Laboratory Tests
          </Typography>
          <Box display="flex" gap={2}>
            <TextField
              size="small"
              placeholder="Search tests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
              }}
            />
            <Tooltip title="Filter">
              <IconButton>
                <FilterList />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Test ID</TableCell>
                <TableCell>Patient Name</TableCell>
                <TableCell>Test Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell>{test.id}</TableCell>
                  <TableCell>{test.patientName}</TableCell>
                  <TableCell>{test.testType}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        backgroundColor: test.status === 'Completed' ? '#e8f5e9' : '#fff3e0',
                        color: test.status === 'Completed' ? '#4caf50' : '#ff9800',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        display: 'inline-block'
                      }}
                    >
                      {test.status}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        backgroundColor: test.priority === 'Urgent' ? '#ffebee' : '#f5f5f5',
                        color: test.priority === 'Urgent' ? '#d32f2f' : '#757575',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        display: 'inline-block'
                      }}
                    >
                      {test.priority}
                    </Box>
                  </TableCell>
                  <TableCell>{new Date(test.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Box display="flex" gap={1}>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => navigate(`/lab/tests/${test.id}`)}
                      >
                        View
                      </Button>
                      {test.status !== 'Completed' && (
                        <Button
                          variant="outlined"
                          size="small"
                          color="success"
                          onClick={() => handleTestAction(test.id, 'complete')}
                        >
                          Complete
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default LabDashboard;