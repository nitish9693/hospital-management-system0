import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, 
  TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Paper, CircularProgress, Alert, TextField,
  IconButton, Chip, Button
} from '@mui/material';
import {
  Medication, Warning, TrendingUp, Inventory,
  Search, Refresh, LocalShipping, Add, Edit
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Mock Data
const MOCK_STATS = {
  totalMedicines: 250,
  lowStock: 15,
  todaySales: 4500,
  pendingOrders: 8,
  expiringMedicines: 12,
  monthlyRevenue: 85000
};

const MOCK_MEDICINES = [
  {
    id: 1,
    name: "Amoxicillin",
    category: "Antibiotics",
    stock: 150,
    minStock: 50,
    price: 12.99,
    expiryDate: "2024-12-31",
    supplier: "PharmaCo Ltd"
  },
  {
    id: 2,
    name: "Paracetamol",
    category: "Pain Relief",
    stock: 30,
    minStock: 100,
    price: 5.99,
    expiryDate: "2024-06-30",
    supplier: "MedSupply Inc"
  },
  {
    id: 3,
    name: "Insulin",
    category: "Diabetes",
    stock: 75,
    minStock: 40,
    price: 45.99,
    expiryDate: "2024-08-15",
    supplier: "BioMed Corp"
  },
  {
    id: 4,
    name: "Omeprazole",
    category: "Gastric",
    stock: 200,
    minStock: 80,
    price: 15.99,
    expiryDate: "2024-10-20",
    supplier: "PharmaCo Ltd"
  },
  {
    id: 5,
    name: "Metformin",
    category: "Diabetes",
    stock: 25,
    minStock: 50,
    price: 18.99,
    expiryDate: "2024-07-25",
    supplier: "MedSupply Inc"
  }
];

const MedicalStoreDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState(MOCK_STATS);
  const [medicines, setMedicines] = useState(MOCK_MEDICINES);

  useEffect(() => {
    // Simulate API call
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStats(MOCK_STATS);
        setMedicines(MOCK_MEDICINES);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const getStockStatus = (current, min) => {
    if (current <= min * 0.5) return 'error';
    if (current <= min) return 'warning';
    return 'success';
  };

  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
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
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h4">${stats.todaySales}</Typography>
              <Typography color="textSecondary">Today's Sales</Typography>
              <TrendingUp sx={{ fontSize: 40, color: '#2e7d32', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h4">{stats.lowStock}</Typography>
              <Typography color="textSecondary">Low Stock Items</Typography>
              <Warning sx={{ fontSize: 40, color: '#ed6c02', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h4">{stats.pendingOrders}</Typography>
              <Typography color="textSecondary">Pending Orders</Typography>
              <LocalShipping sx={{ fontSize: 40, color: '#1976d2', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h4">{stats.totalMedicines}</Typography>
              <Typography color="textSecondary">Total Medicines</Typography>
              <Medication sx={{ fontSize: 40, color: '#9c27b0', mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TextField
          placeholder="Search medicines..."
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
          startIcon={<Add />}
          onClick={() => navigate('/medical-store/add-medicine')}
        >
          Add Medicine
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Expiry Date</TableCell>
              <TableCell>Supplier</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredMedicines.map((medicine) => (
              <TableRow key={medicine.id}>
                <TableCell>{medicine.name}</TableCell>
                <TableCell>{medicine.category}</TableCell>
                <TableCell>{medicine.stock}</TableCell>
                <TableCell>${medicine.price}</TableCell>
                <TableCell>{medicine.expiryDate}</TableCell>
                <TableCell>{medicine.supplier}</TableCell>
                <TableCell>
                  <Chip
                    label={medicine.stock <= medicine.minStock ? 'Low Stock' : 'In Stock'}
                    color={getStockStatus(medicine.stock, medicine.minStock)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Box display="flex" gap={1}>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => navigate(`/medical-store/medicines/${medicine.id}`)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => navigate(`/medical-store/medicines/${medicine.id}/stock`)}
                    >
                      Update Stock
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

export default MedicalStoreDashboard;