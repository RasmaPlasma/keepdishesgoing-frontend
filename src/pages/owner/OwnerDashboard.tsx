import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SecurityContext from '../../context/SecurityContext';
import { useRestaurantByOwner } from '../../hooks/useRestaurantByOwner';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const { loggedInUser } = useContext(SecurityContext);
  
  const { data: restaurant, isLoading, error } = useRestaurantByOwner(loggedInUser?.id);

  if (isLoading) return <LoadingSpinner />;
  
  if (error && restaurant !== null) {
    return <ErrorMessage message="Failed to load restaurant data" />;
  }

  if (!restaurant) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Welcome, {loggedInUser?.name}!
        </Typography>
        
        <Paper sx={{ p: 4, mt: 3, textAlign: 'center' }}>
          <RestaurantIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          
          <Typography variant="h5" gutterBottom>
            You don't have a restaurant yet
          </Typography>
          
          <Typography variant="body1" color="text.secondary" paragraph>
            Create your restaurant to start managing dishes and accepting orders.
          </Typography>
          
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => navigate('/owner/restaurant/create')}
            sx={{ mt: 2 }}
          >
            Create Restaurant
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, {loggedInUser?.name}!
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Managing: <strong>{restaurant.name}</strong>
      </Alert>

      <Grid container spacing={3}>
        {/* Restaurant Status Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <RestaurantIcon sx={{ fontSize: 40, mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Restaurant Status</Typography>
              </Box>
              
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Status: <strong>{restaurant.isOpen ? 'Open' : 'Closed'}</strong>
              </Typography>
              
              {restaurant.manuallyOpen && (
                <Typography variant="body2" color="warning.main">
                  Manually opened
                </Typography>
              )}
              
              {restaurant.manuallyClosed && (
                <Typography variant="body2" color="warning.main">
                  Manually closed
                </Typography>
              )}

              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => navigate('/owner/restaurant')}
              >
                Manage Status
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Dishes Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MenuBookIcon sx={{ fontSize: 40, mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Dishes</Typography>
              </Box>
              
              <Typography variant="h3" color="primary" gutterBottom>
                {restaurant.availableDishesCount}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Available dishes
              </Typography>

              {restaurant.pendingChangesCount > 0 && (
                <Alert severity="warning" sx={{ mt: 1, mb: 2 }}>
                  {restaurant.pendingChangesCount} pending change{restaurant.pendingChangesCount !== 1 ? 's' : ''}
                </Alert>
              )}

              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => navigate('/owner/dishes')}
              >
                Manage Dishes
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Orders Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ShoppingCartIcon sx={{ fontSize: 40, mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Orders</Typography>
              </Box>
              
              <Typography variant="body2" color="text.secondary" paragraph>
                View and manage incoming orders
              </Typography>

              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/owner/orders')}
              >
                View Orders
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Restaurant Info Card */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Restaurant Information
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Name</Typography>
                <Typography variant="body1">{restaurant.name}</Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Cuisine</Typography>
                <Typography variant="body1">{restaurant.cuisine}</Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Address</Typography>
                <Typography variant="body1">
                  {restaurant.address.street} {restaurant.address.number}, {restaurant.address.city}
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Contact</Typography>
                <Typography variant="body1">{restaurant.contactEmail}</Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Preparation Time</Typography>
                <Typography variant="body1">{restaurant.defaultPreparationTimeMinutes} minutes</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}