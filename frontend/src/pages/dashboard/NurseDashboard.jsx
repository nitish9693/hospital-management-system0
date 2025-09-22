import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table,
  TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, CircularProgress, Alert, TextField,
  IconButton, Chip, Avatar, Button, Tabs, Tab
} from '@mui/material';
import {
  People, AccessTime, EventNote, MedicalServices,
  Search, CheckCircle, Warning, PersonAdd
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Mock Data
const MOCK_STATS = {
  totalPatients: 45,
  criticalPatients: 5,
  pendingTasks: 12,
  completedTasks: 35,
  upcomingShifts: 3,
  medicationDue: 8
};

const MOCK_TASKS = [
  {
    id: 1,
    patientName: "John Doe",
    roomNumber: "201",
    taskType: "Medication",
    priority: "High",
    status: "Pending",
    scheduledTime: new Date(),
    notes: "Give antibiotics - 500mg",
    assignedBy: "Dr. Smith"
  },
  {
    id: 2,
    patientName: "Mary Smith",
    roomNumber: "105",
    taskType: "Vital Check",
    priority: "Normal",
    status: "Completed",
    scheduledTime: new Date(Date.now() - 3600000),
    notes: "Regular BP and temperature check",
    assignedBy: "Dr. Johnson"
  },
  {
    id: 3,
    patientName: "Robert Wilson",
    roomNumber: "ICU-3",
    taskType: "Special Care",
    priority: "Urgent",
    status: "In Progress",
    scheduledTime: new Date(),
    notes: "Monitor oxygen levels every 30 mins",
    assignedBy: "Dr. Brown"
  }
];

const MOCK_PATIENTS = [
  {
    id: 1,
    name: "John Doe",
    age: 45,
    room: "201",
    status: "Stable",
    diagnosis: "Pneumonia",
    admissionDate: new Date(Date.now() - 172800000)
  },
  {
    id: 2,
    name: "Sarah Williams",
    age: 62,
    room: "ICU-3",
    status: "Critical",
    diagnosis: "Post-Surgery Recovery",
    admissionDate: new Date(Date.now() - 86400000)
  }
];

const NurseDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState(MOCK_STATS);
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStats(MOCK_STATS);
        setTasks(MOCK_TASKS);
        setPatients(MOCK_PATIENTS);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const handleCompleteTask = async (taskId) => {
    try {
      const updatedTasks = tasks.map(task =>
        task.id === taskId ? { ...task, status: 'Completed' } : task
      );
      setTasks(updatedTasks);
    } catch (err) {
      setError('Failed to update task');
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
      case 'in progress': return 'info';
      case 'critical': return 'error';
      case 'stable': return 'success';
      default: return 'warning';
    }
  };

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
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h4">{stats.totalPatients}</Typography>
              <Typography color="textSecondary">Total Patients</Typography>
              <People sx={{ fontSize: 40, color: '#2e7d32', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#ffebee' }}>
            <CardContent>
              <Typography variant="h4">{stats.criticalPatients}</Typography>
              <Typography color="textSecondary">Critical Patients</Typography>
              <Warning sx={{ fontSize: 40, color: '#c62828', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h4">{stats.pendingTasks}</Typography>
              <Typography color="textSecondary">Pending Tasks</Typography>
              <AccessTime sx={{ fontSize: 40, color: '#1976d2', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h4">{stats.medicationDue}</Typography>
              <Typography color="textSecondary">Medication Due</Typography>
              <MedicalServices sx={{ fontSize: 40, color: '#9c27b0', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label="Tasks" />
          <Tab label="Patients" />
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Patient</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Task Type</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Scheduled Time</TableCell>
                <TableCell>Notes</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.patientName}</TableCell>
                  <TableCell>{task.roomNumber}</TableCell>
                  <TableCell>{task.taskType}</TableCell>
                  <TableCell>
                    <Chip
                      label={task.priority}
                      color={getPriorityColor(task.priority)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={task.status}
                      color={getStatusColor(task.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {task.scheduledTime.toLocaleTimeString()}
                  </TableCell>
                  <TableCell>{task.notes}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      disabled={task.status === 'Completed'}
                      onClick={() => handleCompleteTask(task.id)}
                    >
                      Complete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {activeTab === 1 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Patient Name</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Diagnosis</TableCell>
                <TableCell>Admission Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>{patient.room}</TableCell>
                  <TableCell>
                    <Chip
                      label={patient.status}
                      color={getStatusColor(patient.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{patient.diagnosis}</TableCell>
                  <TableCell>
                    {patient.admissionDate.toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => navigate(`/patients/${patient.id}`)}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default NurseDashboard;