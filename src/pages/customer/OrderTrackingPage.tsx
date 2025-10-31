import { useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Chip,
  Grid,
} from '@mui/material';
import { useOrder } from '../../hooks/useOrders';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { format } from 'date-fns';
import type { OrderState } from '../../types/models';

const getStepFromState = (state: OrderState): number => {
  switch (state) {
    case 'PENDING_DECISION':
      return 0;
    case 'ACCEPTED':
      return 1;
    case 'READY_FOR_PICKUP':
      return 2;
    case 'PICKED_UP':
      return 3;
    case 'DELIVERED':
      return 4;
    case 'REJECTED':
    case 'CANCELLED':
      return -1;
    default:
      return 0;
  }
};

const getStepLabel = (state: OrderState): string => {
  switch (state) {
    case 'PENDING_DECISION':
      return 'Pending';
    case 'ACCEPTED':
      return 'Accepted';
    case 'READY_FOR_PICKUP':
      return 'Ready for Pickup';
    case 'PICKED_UP':
      return 'Picked Up';
    case 'DELIVERED':
      return 'Delivered';
    case 'REJECTED':
      return 'Rejected';
    case 'CANCELLED':
      return 'Auto Declined';
    default:
      return state;
  }
};

export default function OrderTrackingPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { data: order, isLoading, error } = useOrder(orderId);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load order details" />;
  if (!order) return <ErrorMessage message="Order not found" />;

  const currentStep = getStepFromState(order.state);
  const isRejected = order.state === 'REJECTED' || order.state === 'CANCELLED';

  const steps = [
    { label: 'Order Placed', time: order.placedAt },
    { label: 'Accepted', time: order.acceptedAt },
    { label: 'Ready', time: order.readyAt },
    { label: 'Picked Up', time: order.pickedUpAt },
    { label: 'Delivered', time: order.deliveredAt },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Track Order
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">Order Status</Typography>
              <Chip
                label={getStepLabel(order.state)}
                color={
                  order.state === 'DELIVERED'
                    ? 'success'
                    : isRejected
                    ? 'error'
                    : 'primary'
                }
                size="large"
              />
            </Box>

            {isRejected ? (
              <Alert severity="error" sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Order {order.state === 'REJECTED' ? 'Rejected' : 'Auto Declined'}
                </Typography>
                {order.rejectionReason && (
                  <Typography variant="body2">
                    Reason: {order.rejectionReason}
                  </Typography>
                )}
              </Alert>
            ) : (
              <Stepper activeStep={currentStep} alternativeLabel>
                {steps.map((step, index) => (
                  <Step key={step.label} completed={index < currentStep}>
                    <StepLabel>
                      <Typography variant="body2">{step.label}</Typography>
                      {step.time && (
                        <Typography variant="caption" color="text.secondary">
                          {format(new Date(step.time), 'HH:mm')}
                        </Typography>
                      )}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            )}

            {order.state === 'PENDING_DECISION' && (
              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  Waiting for restaurant to accept your order...
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Decision deadline: {format(new Date(order.decisionDeadline), 'HH:mm:ss')}
                </Typography>
              </Alert>
            )}

            {order.currentCourierLocation && (
              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  Courier location: {order.currentCourierLocation.latitude.toFixed(6)}, {order.currentCourierLocation.longitude.toFixed(6)}
                </Typography>
              </Alert>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Order Details
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Order ID: {order.orderId}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Placed: {format(new Date(order.placedAt), 'dd/MM/yyyy HH:mm')}
            </Typography>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Customer Information
            </Typography>
            <Typography variant="body2">{order.customer.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {order.customer.email}
            </Typography>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Delivery Address
            </Typography>
            <Typography variant="body2">
              {order.deliveryAddress.street} {order.deliveryAddress.number}
            </Typography>
            <Typography variant="body2">
              {order.deliveryAddress.postalCode} {order.deliveryAddress.city}
            </Typography>
            <Typography variant="body2">{order.deliveryAddress.country}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Order Items
            </Typography>
            <List>
              {order.items.map((item) => (
                <ListItem key={item.dishId} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${item.quantity}x ${item.dishName}`}
                    secondary={`€${item.priceAtOrder.toFixed(2)} each`}
                  />
                  <Typography>€{item.totalPrice.toFixed(2)}</Typography>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6">€{order.totalAmount.toFixed(2)}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}