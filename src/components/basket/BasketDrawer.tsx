import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  IconButton,
  Button,
  Divider,
  TextField,
  Alert,
  AlertTitle,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import WarningIcon from '@mui/icons-material/Warning';
import { useBasket } from '../../hooks/useBasket';
import { useNavigate } from 'react-router-dom';

interface BasketDrawerProps {
  open: boolean;
  onClose: () => void;
  restaurantId: string;
}

export default function BasketDrawer({ open, onClose, restaurantId }: BasketDrawerProps) {
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    total, 
    clearBasket,
    hasUnavailableItems,
    canCheckout,
  } = useBasket();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!canCheckout) return;
    navigate('/customer/checkout', { state: { restaurantId } });
    onClose();
  };

  const unavailableItems = items.filter(item => item.isAvailable === false);
  const availableItems = items.filter(item => item.isAvailable !== false);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 400, p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Your Basket
        </Typography>

        {items.length === 0 ? (
          <Typography color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
            Your basket is empty
          </Typography>
        ) : (
          <>
            {hasUnavailableItems && (
              <Alert severity="error" icon={<WarningIcon />} sx={{ mb: 2 }}>
                <AlertTitle>Items No Longer Available</AlertTitle>
                Some items in your basket are no longer available. 
                Please remove them to proceed with checkout.
              </Alert>
            )}

            <List>
              {unavailableItems.map(item => (
                <ListItem 
                  key={item.dishId} 
                  sx={{ 
                    px: 0, 
                    bgcolor: 'error.light',
                    borderRadius: 1,
                    mb: 1,
                    p: 1,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" color="error.dark">
                      {item.dishName} ⚠️
                    </Typography>
                    <Typography variant="body2" color="error.dark">
                      No longer available
                    </Typography>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => removeItem(item.dishId)}
                      sx={{ mt: 1 }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </ListItem>
              ))}

              {availableItems.map(item => (
                <ListItem key={item.dishId} sx={{ px: 0 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1">{item.dishName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      €{item.pricePerItem.toFixed(2)} each
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.dishId, item.quantity - 1)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <TextField
                        size="small"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.dishId, parseInt(e.target.value) || 0)}
                        sx={{ width: 60 }}
                        inputProps={{ style: { textAlign: 'center' } }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.dishId, item.quantity + 1)}
                      >
                        <AddIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeItem(item.dishId)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                  <Typography variant="subtitle1">
                    €{(item.pricePerItem * item.quantity).toFixed(2)}
                  </Typography>
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6">€{total.toFixed(2)}</Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleCheckout}
              sx={{ mb: 1 }}
              disabled={!canCheckout}
            >
              {hasUnavailableItems 
                ? 'Remove Unavailable Items' 
                : `Proceed to Checkout - €${total.toFixed(2)}`}
            </Button>

            <Button
              fullWidth
              variant="outlined"
              onClick={clearBasket}
            >
              Clear Basket
            </Button>
          </>
        )}
      </Box>
    </Drawer>
  );
}