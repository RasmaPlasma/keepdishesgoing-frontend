import { Box, Typography, Paper, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CancelIcon from '@mui/icons-material/Cancel';

export default function PaymentCancelPage() {
  const navigate = useNavigate();
  const [restaurantId, setRestaurantId] = useState<string | null>(null);

  useEffect(() => {
    const storedRestaurantId = sessionStorage.getItem('lastRestaurantId');
    if (storedRestaurantId) {
      setRestaurantId(storedRestaurantId);
      sessionStorage.removeItem('lastRestaurantId');
    }
  }, []);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
    >
      <Paper sx={{ p: 4, maxWidth: 600, textAlign: 'center' }}>
        <CancelIcon sx={{ fontSize: 80, color: 'warning.main', mb: 2 }} />
        
        <Typography variant="h4" gutterBottom>
          Payment Cancelled
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph>
          Your payment was cancelled. Your order has not been placed.
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          Don't worry, nothing has been charged to your account.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
          {restaurantId ? (
            <Button
              variant="contained"
              onClick={() => navigate(`/customer/restaurants/${restaurantId}`)}
            >
              Return to Restaurant
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={() => navigate('/customer')}
            >
              Browse Restaurants
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}