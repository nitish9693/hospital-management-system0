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
  TextField,
  Chip
} from '@mui/material';
import {
  Science,
  Assignment,
  Timer,
  CheckCircle,
  Refresh,
  Search,
  Warning
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Mock Data
const MOCK_STATS = {
  pendingTests: 15,
  completedTests: 48,
  todayAppointments: 12,
  totalSamples: 85,
  urgentTests: 4,
  criticalResults: 3
};

const MOCK_TESTS = [
  {
    id: 1,
    patientName: "John Doe",
    testType: "Complete Blood Count",
    status: "Pending",
    priority: "Urgent",
    date: new Date(),
    sampleId: "SAM001",
    requestedBy: "Dr. Smith"
  },
  {
    id: 2,
    patientName: "Jane Smith",
    testType: "Lipid Profile",
    status: "Completed",
    priority: "Normal",
    date: new Date(Date.now() - 86400000),
    sampleId: "SAM002",
    requestedBy: "Dr. Johnson"
  },
  {
    id: 3,
    patientName: "Robert Wilson",
    testType: "Blood Sugar",
    status: "In Progress",
    priority: "High",
    date: new Date(),
    sampleId: "SAM003",
    requestedBy: "Dr. Brown"
  },
  {
    id: 4,
    patientName: "Mary Johnson",
    testType: "Thyroid Profile",
    status: "Pending",
    priority: "Urgent",
    date: new Date(),
    sampleId: "SAM004",
    requestedBy: "Dr. Davis"
  },
  {
    id: 5,
    patientName: "James Brown",
    testType: "Liver Function",
    status: "Completed",
    priority: "Normal",
    date: new Date(Date.now() - 172800000),
    sampleId: "SAM005",
    requestedBy: "Dr. Wilson"
  }
];

const LabDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState(MOCK_STATS);
  const [recentTests, setRecentTests] = useState(MOCK_TESTS);

  useEffect(() => {
    // Simulate API call
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStats(MOCK_STATS);
        setRecentTests(MOCK_TESTS);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const handleTestAction = async (testId, action) => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedTests = recentTests.map(test => {
        if (test.id === testId) {
          return {
            ...test,
            status: action === 'complete' ? 'Completed' : test.status
          };
        }
        return test;
      });
      
      setRecentTests(updatedTests);
    } catch (err) {
      setError('Failed to update test status');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'urgent': return 'error';
      case 'high': return 'warning';
      default: return 'info';
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'in progress': return 'info';
      default: return 'default';
    }
  };

  const filteredTests = recentTests.filter(test =>
    test.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.sampleId.toLowerCase().includes(searchTerm.toLowerCase())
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
      )};

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h4">{stats.pendingTests}</Typography>
              <Typography color="textSecondary">Pending Tests</Typography>
              <Timer sx={{ fontSize: 40, color: '#1976d2', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h4">{stats.completedTests}</Typography>
              <Typography color="textSecondary">Completed Tests</Typography>
              <CheckCircle sx={{ fontSize: 40, color: '#2e7d32', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h4">{stats.urgentTests}</Typography>
              <Typography color="textSecondary">Urgent Tests</Typography>
              <Warning sx={{ fontSize: 40, color: '#ed6c02', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h4">{stats.totalSamples}</Typography>
              <Typography color="textSecondary">Total Samples</Typography>
              <Science sx={{ fontSize: 40, color: '#9c27b0', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TextField
          placeholder="Search tests..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ width: 300 }}
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
          }}
        />
        <Button
          variant="contained"
          startIcon={<Assignment />}
          onClick={() => navigate('/lab/new-test')}
        >
          New Test
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Sample ID</TableCell>
              <TableCell>Patient Name</TableCell>
              <TableCell>Test Type</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Requested By</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTests.map((test) => (
              <TableRow key={test.id}>
                <TableCell>{test.sampleId}</TableCell>
                <TableCell>{test.patientName}</TableCell>
                <TableCell>{test.testType}</TableCell>
                <TableCell>
                  <Chip
                    label={test.priority}
                    color={getPriorityColor(test.priority)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={test.status}
                    color={getStatusColor(test.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>{test.requestedBy}</TableCell>
                <TableCell>{test.date.toLocaleDateString()}</TableCell>
                <TableCell>
                  <Box display="flex" gap={1}>
                    <Button
                      variant="contained"
                      size="small"
                      disabled={test.status === 'Completed'}
                      onClick={() => handleTestAction(test.id, 'complete')}
                    >
                      Complete
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => navigate(`/lab/tests/${test.id}`)}
                    >
                      View
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default LabDashboard;