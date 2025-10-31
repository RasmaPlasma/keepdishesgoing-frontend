import { Box, Alert, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface UnavailableItemsAlertProps {
  restaurantId: string;
}

export default function UnavailableItemsAlert({ restaurantId }: UnavailableItemsAlertProps) {
  const navigate = useNavigate();

  return (
    <Box>
      <Alert severity="error">
        Some items in your basket are no longer available. 
        Please return to the restaurant page and update your basket.
      </Alert>
      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => navigate(`/customer/restaurants/${restaurantId}`)}
      >
        Back to Restaurant
      </Button>
    </Box>
  );
}