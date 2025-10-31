import { Box, Alert, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function EmptyBasketAlert() {
  const navigate = useNavigate();

  return (
    <Box>
      <Alert severity="warning">
        Your basket is empty. Please add items before checkout.
      </Alert>
      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => navigate('/customer')}
      >
        Browse Restaurants
      </Button>
    </Box>
  );
}