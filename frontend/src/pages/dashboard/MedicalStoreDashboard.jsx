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
  Tooltip,
  Chip
} from '@mui/material';
import {
  Medication,
  Warning,
  TrendingUp,
  ShoppingCart,
  Refresh,
  Search,
  NotificationsActive,
  LocalShipping
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const MedicalStoreDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [stats, setStats] = useState({
    totalMedicines: 0,
    lowStock: 0,
    todaySales: 0,
    pendingOrders: 0,
    expiringMedicines: 0,
    monthlyRevenue: 0
  });

  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        fetchStoreStats(),
        fetchRecentTransactions()
      ]);
    } catch (err) {
      setError('Failed to load medical store data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchStoreStats = async () => {
    try {
      const response = await fetch('/api/medical-store/stats');
      if (!response.ok) throw new Error('Failed to fetch store stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching store stats:', error);
      throw error;
    }
  };

  const fetchRecentTransactions = async () => {
    try {
      const response = await fetch('/api/medical-store/recent-transactions');
      if (!response.ok) throw new Error('Failed to fetch transactions');
      const data = await response.json();
      setRecentTransactions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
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

  const filteredTransactions = recentTransactions.filter(transaction =>
    transaction.medicineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.transactionId.toString().includes(searchTerm)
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
          Medical Store Dashboard
        </Typography>
        <IconButton onClick={loadDashboardData} title="Refresh data">
          <Refresh />
        </IconButton>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Medicines"
            value={stats.totalMedicines}
            icon={<Medication sx={{ fontSize: 40, color: '#2196f3' }} />}
            color="#e3f2fd"
            subtitle="In inventory"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Low Stock Items"
            value={stats.lowStock}
            icon={<Warning sx={{ fontSize: 40, color: '#f44336' }} />}
            color="#ffebee"
            subtitle="Need reorder"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Today's Sales"
            value={`₹${stats.todaySales}`}
            icon={<TrendingUp sx={{ fontSize: 40, color: '#4caf50' }} />}
            color="#e8f5e9"
            subtitle="Revenue today"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending Orders"
            value={stats.pendingOrders}
            icon={<ShoppingCart sx={{ fontSize: 40, color: '#ff9800' }} />}
            color="#fff3e0"
            subtitle="To be processed"
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h6">
            Recent Transactions
          </Typography>
          <Box display="flex" gap={2}>
            <TextField
              size="small"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
              }}
            />
            <Button
              variant="contained"
              startIcon={<LocalShipping />}
              onClick={() => navigate('/medical-store/new-order')}
            >
              New Order
            </Button>
          </Box>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Transaction ID</TableCell>
                <TableCell>Medicine Name</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.transactionId}>
                  <TableCell>{transaction.transactionId}</TableCell>
                  <TableCell>{transaction.medicineName}</TableCell>
                  <TableCell>{transaction.quantity}</TableCell>
                  <TableCell>₹{transaction.amount}</TableCell>
                  <TableCell>
                    <Chip
                      label={transaction.type}
                      color={transaction.type === 'Purchase' ? 'primary' : 'success'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={transaction.status}
                      color={
                        transaction.status === 'Completed' ? 'success' :
                        transaction.status === 'Pending' ? 'warning' : 'error'
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => navigate(`/medical-store/transactions/${transaction.transactionId}`)}
                    >
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {stats.expiringMedicines > 0 && (
        <Alert
          severity="warning"
          icon={<NotificationsActive />}
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/medical-store/expiring')}>
              View Details
            </Button>
          }
        >
          {`${stats.expiringMedicines} medicines are expiring soon!`}
        </Alert>
      )}
    </Box>
  );
};

export default MedicalStoreDashboard;