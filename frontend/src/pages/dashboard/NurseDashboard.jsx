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
  Alert,
  TextField,
  IconButton,
  Chip,
  Avatar,
  Divider
} from '@mui/material';
import {
  PersonAdd,
  AccessTime,
  LocalHospital,
  EventAvailable,
  Refresh,
  Search,
  NotificationsActive,
  People,
  MonitorHeart,
  Bed
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const NurseDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [stats, setStats] = useState({
    totalPatients: 0,
    activePatients: 0,
    pendingTasks: 0,
    availableBeds: 0,
    emergencyCases: 0,
    upcomingShifts: 0
  });

  const [patientTasks, setPatientTasks] = useState([]);
  const [upcomingShifts, setUpcomingShifts] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        fetchNurseStats(),
        fetchPatientTasks(),
        fetchUpcomingShifts()
      ]);
    } catch (err) {
      setError('Failed to load nurse dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchNurseStats = async () => {
    try {
      const response = await fetch('/api/nurse/dashboard-stats');
      if (!response.ok) throw new Error('Failed to fetch nurse stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching nurse stats:', error);
      throw error;
    }
  };

  const fetchPatientTasks = async () => {
    try {
      const response = await fetch('/api/nurse/patient-tasks');
      if (!response.ok) throw new Error('Failed to fetch patient tasks');
      const data = await response.json();
      setPatientTasks(data);
    } catch (error) {
      console.error('Error fetching patient tasks:', error);
      throw error;
    }
  };

  const fetchUpcomingShifts = async () => {
    try {
      const response = await fetch('/api/nurse/upcoming-shifts');
      if (!response.ok) throw new Error('Failed to fetch shifts');
      const data = await response.json();
      setUpcomingShifts(data);
    } catch (error) {
      console.error('Error fetching shifts:', error);
      throw error;
    }
  };

  const handleTaskComplete = async (taskId) => {
    try {
      const response = await fetch(`/api/nurse/tasks/${taskId}/complete`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Failed to complete task');
      loadDashboardData();
    } catch (error) {
      setError('Failed to mark task as complete. Please try again.');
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

  const filteredTasks = patientTasks.filter(task =>
    task.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.taskType.toLowerCase().includes(searchTerm.toLowerCase())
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
          Nurse Dashboard
        </Typography>
        <IconButton onClick={loadDashboardData} title="Refresh data">
          <Refresh />
        </IconButton>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Patients"
            value={stats.activePatients}
            icon={<People sx={{ fontSize: 40, color: '#2196f3' }} />}
            color="#e3f2fd"
            subtitle="Under care"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending Tasks"
            value={stats.pendingTasks}
            icon={<AccessTime sx={{ fontSize: 40, color: '#f44336' }} />}
            color="#ffebee"
            subtitle="Require attention"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Available Beds"
            value={stats.availableBeds}
            icon={<Bed sx={{ fontSize: 40, color: '#4caf50' }} />}
            color="#e8f5e9"
            subtitle="Ready for patients"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Emergency Cases"
            value={stats.emergencyCases}
            icon={<MonitorHeart sx={{ fontSize: 40, color: '#ff9800' }} />}
            color="#fff3e0"
            subtitle="Critical care"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box sx={{ mb: 4 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">
                Patient Tasks
              </Typography>
              <TextField
                size="small"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
                }}
              />
            </Box>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Patient</TableCell>
                    <TableCell>Task Type</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar>{task.patientName[0]}</Avatar>
                          {task.patientName}
                        </Box>
                      </TableCell>
                      <TableCell>{task.taskType}</TableCell>
                      <TableCell>
                        <Chip
                          label={task.priority}
                          color={
                            task.priority === 'High' ? 'error' :
                            task.priority === 'Medium' ? 'warning' : 'info'
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{new Date(task.scheduledTime).toLocaleTimeString()}</TableCell>
                      <TableCell>
                        <Chip
                          label={task.status}
                          color={task.status === 'Completed' ? 'success' : 'warning'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Box display="flex" gap={1}>
                          <Button
                            variant="contained"
                            size="small"
                            disabled={task.status === 'Completed'}
                            onClick={() => handleTaskComplete(task.id)}
                          >
                            Complete
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => navigate(`/nurse/tasks/${task.id}`)}
                          >
                            Details
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Upcoming Shifts
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                {upcomingShifts.map((shift) => (
                  <Card key={shift.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1" color="primary">
                        {new Date(shift.date).toLocaleDateString()}
                      </Typography>
                      <Typography>
                        {`${new Date(shift.startTime).toLocaleTimeString()} - 
                          ${new Date(shift.endTime).toLocaleTimeString()}`}
                      </Typography>
                      <Typography color="text.secondary">
                        {`Ward: ${shift.ward}`}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {stats.emergencyCases > 0 && (
        <Alert
          severity="error"
          icon={<NotificationsActive />}
          sx={{ mt: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/nurse/emergency-cases')}>
              View Emergency Cases
            </Button>
          }
        >
          {`There are ${stats.emergencyCases} emergency cases requiring immediate attention!`}
        </Alert>
      )}
    </Box>
  );
};

export default NurseDashboard;