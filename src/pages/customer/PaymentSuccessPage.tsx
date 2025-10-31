import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Button,
  Alert,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useOrder } from '../../hooks/useOrders';

export default function PaymentSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { data: order, isLoading } = useOrder(orderId);

  useEffect(() => {
    localStorage.removeItem('basket');
  }, []);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
    >
      <Paper sx={{ p: 4, maxWidth: 600, textAlign: 'center' }}>
        <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
        
        <Typography variant="h4" gutterBottom>
          Payment Successful!
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph>
          Thank you for your order. Your payment has been processed successfully.
        </Typography>

        {order && (
          <Alert severity="info" sx={{ mb: 3, textAlign: 'left' }}>
            <Typography variant="subtitle2" gutterBottom>
              Order Details
            </Typography>
            <Typography variant="body2">
              Order ID: {order.orderId}
            </Typography>
            <Typography variant="body2">
              Total: €{order.totalAmount.toFixed(2)}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              We've sent a confirmation email to {order.customer.email}
            </Typography>
          </Alert>
        )}

        <Typography variant="body2" color="text.secondary" paragraph>
          Your order is now waiting for restaurant confirmation. 
          The restaurant has 5 minutes to accept your order.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
          <Button
            variant="contained"
            onClick={() => navigate(`/customer/orders/${orderId}/track`)}
          >
            Track Order
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate('/customer')}
          >
            Browse Restaurants
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}