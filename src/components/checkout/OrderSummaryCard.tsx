import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Box,
} from '@mui/material';
import type { BasketItem } from '../../hooks/useBasket';

interface OrderSummaryCardProps {
  items: BasketItem[];
  total: number;
}

export default function OrderSummaryCard({ items, total }: OrderSummaryCardProps) {
  return (
    <Paper sx={{ p: 3, position: 'sticky', top: 16 }}>
      <Typography variant="h6" gutterBottom>
        Order Summary
      </Typography>
      <List>
        {items.map((item) => (
          <ListItem key={item.dishId} sx={{ px: 0 }}>
            <ListItemText
              primary={`${item.quantity}x ${item.dishName}`}
              secondary={`€${item.pricePerItem.toFixed(2)} each`}
            />
            <Typography>
              €{(item.quantity * item.pricePerItem).toFixed(2)}
            </Typography>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Total:</Typography>
        <Typography variant="h6">€{total.toFixed(2)}</Typography>
      </Box>
    </Paper>
  );
}