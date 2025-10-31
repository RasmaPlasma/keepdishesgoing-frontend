import { Grid, Paper, Typography } from '@mui/material';
import OrderCard from './OrderCard';
import type { Order, OrderState } from '../../types/models';

interface OrderListProps {
  orders: Order[];
  activeTab: 'pending' | 'active';
  onAccept: (orderId: string) => void;
  onReject: (orderId: string) => void;
  onMarkReady: (orderId: string) => void;
  getStateChip: (state: OrderState) => JSX.Element;
  getTimeRemaining: (deadline: string) => { text: string; isUrgent: boolean };
  isAccepting: boolean;
  isMarkingReady: boolean;
}

export default function OrderList({
  orders,
  activeTab,
  onAccept,
  onReject,
  onMarkReady,
  getStateChip,
  getTimeRemaining,
  isAccepting,
  isMarkingReady,
}: OrderListProps) {
  if (orders.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No {activeTab} orders
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {activeTab === 'pending' 
            ? 'New orders will appear here when customers place them'
            : 'Orders you accept will show here until they are picked up'}
        </Typography>
      </Paper>
    );
  }

  return (
    <Grid container spacing={3}>
      {orders.map((order) => (
        <Grid item xs={12} key={order.orderId}>
          <OrderCard
            order={order}
            onAccept={onAccept}
            onReject={onReject}
            onMarkReady={onMarkReady}
            getStateChip={getStateChip}
            getTimeRemaining={getTimeRemaining}
            isAccepting={isAccepting}
            isMarkingReady={isMarkingReady}
          />
        </Grid>
      ))}
    </Grid>
  );
}