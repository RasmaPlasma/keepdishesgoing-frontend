import {
  Card,
  CardContent,
  Box,
  Typography,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemText,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import { format, formatDistanceToNow } from 'date-fns';
import type { Order, OrderState } from '../../types/models';

interface OrderCardProps {
  order: Order;
  onAccept: (orderId: string) => void;
  onReject: (orderId: string) => void;
  onMarkReady: (orderId: string) => void;
  getStateChip: (state: OrderState) => JSX.Element;
  getTimeRemaining: (deadline: string) => { text: string; isUrgent: boolean };
  isAccepting: boolean;
  isMarkingReady: boolean;
}

export default function OrderCard({
  order,
  onAccept,
  onReject,
  onMarkReady,
  getStateChip,
  getTimeRemaining,
  isAccepting,
  isMarkingReady,
}: OrderCardProps) {
  const timeRemaining = order.state === 'PENDING_DECISION' 
    ? getTimeRemaining(order.decisionDeadline) 
    : null;

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
          <Box>
            <Typography variant="h6">Order #{order.orderId.slice(0, 8)}</Typography>
            <Typography variant="body2" color="text.secondary">
              Placed {formatDistanceToNow(new Date(order.placedAt + 'Z'), { addSuffix: true })}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {format(new Date(order.placedAt + 'Z'), 'dd/MM/yyyy HH:mm:ss')}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            {getStateChip(order.state)}
            {timeRemaining && (
              <Typography
                variant="h6"
                color={timeRemaining.isUrgent ? 'error.main' : 'warning.main'}
                sx={{ mt: 1, fontWeight: 'bold' }}
              >
                {timeRemaining.text}
              </Typography>
            )}
          </Box>
        </Box>

        {timeRemaining && (
          <Alert severity={timeRemaining.isUrgent ? 'error' : 'warning'} sx={{ mb: 2 }}>
            {timeRemaining.isUrgent 
              ? 'Decision deadline approaching! Order will be auto-declined if not accepted soon.'
              : `Time remaining to accept: ${timeRemaining.text}`}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" gutterBottom>
              Customer
            </Typography>
            <Typography variant="body2">{order.customer.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {order.customer.email}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" gutterBottom>
              Delivery Address
            </Typography>
            <Typography variant="body2">
              {order.deliveryAddress.street} {order.deliveryAddress.number}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.deliveryAddress.postalCode} {order.deliveryAddress.city}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" gutterBottom>
              Order Total
            </Typography>
            <Typography variant="h5" color="primary">
              €{order.totalAmount.toFixed(2)}
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" gutterBottom>
          Order Items
        </Typography>
        <List dense>
          {order.items.map((item) => (
            <ListItem key={item.dishId} sx={{ px: 0 }}>
              <ListItemText
                primary={`${item.quantity}x ${item.dishName}`}
                secondary={`€${item.priceAtOrder.toFixed(2)} each`}
              />
              <Typography variant="body2">€{item.totalPrice.toFixed(2)}</Typography>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {order.state === 'PENDING_DECISION' && (
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              color="success"
              fullWidth
              onClick={() => onAccept(order.orderId)}
              disabled={isAccepting}
            >
              {isAccepting ? <CircularProgress size={24} /> : 'Accept Order'}
            </Button>
            <Button
              variant="outlined"
              color="error"
              fullWidth
              onClick={() => onReject(order.orderId)}
            >
              Reject Order
            </Button>
          </Box>
        )}

        {order.state === 'ACCEPTED' && (
          <Box>
            <Alert severity="info" sx={{ mb: 2 }}>
              Order accepted at {format(new Date(order.acceptedAt! + 'Z'), 'HH:mm:ss')}. 
              Prepare the order and mark it as ready when done.
            </Alert>
            <Button
              variant="contained"
              color="success"
              fullWidth
              onClick={() => onMarkReady(order.orderId)}
              disabled={isMarkingReady}
            >
              {isMarkingReady ? <CircularProgress size={24} /> : 'Mark Ready for Pickup'}
            </Button>
          </Box>
        )}

        {order.state === 'READY_FOR_PICKUP' && (
          <Alert severity="success">
            Order marked as ready at {format(new Date(order.readyAt! + 'Z'), 'HH:mm:ss')}. 
            Waiting for courier pickup.
          </Alert>
        )}

        {order.state === 'PICKED_UP' && (
          <Alert severity="info">
            Order picked up at {format(new Date(order.pickedUpAt! + 'Z'), 'HH:mm:ss')}. 
            On the way to customer.
          </Alert>
        )}

        {order.state === 'REJECTED' && order.rejectionReason && (
          <Alert severity="error">
            <Typography variant="body2" fontWeight="bold">
              Rejection Reason:
            </Typography>
            <Typography variant="body2">{order.rejectionReason}</Typography>
          </Alert>
        )}

        {order.state === 'CANCELLED' && (
          <Alert severity="error">
            Order was automatically declined due to no response within the decision deadline.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}