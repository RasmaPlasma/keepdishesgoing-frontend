import { useContext, useState } from 'react';
import { Box, Typography, Paper, Tabs, Tab } from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import SecurityContext from '../../context/SecurityContext';
import { useRestaurantByOwner } from '../../hooks/useRestaurantByOwner';
import { useOrderPolling } from '../../hooks/useOrders';
import { useOrderState } from '../../hooks/useOrderState';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import OrderList from '../../components/order/OrderList';
import RejectOrderDialog from '../../components/order/RejectOrderDialog';
import { orderService } from '../../services/orderService';

export default function ManageOrdersPage() {
  const { loggedInUser } = useContext(SecurityContext);
  const { data: restaurant, isLoading: restaurantLoading } = useRestaurantByOwner(loggedInUser?.id);
  const [activeTab, setActiveTab] = useState<'pending' | 'active'>('pending');
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const queryClient = useQueryClient();
  const { getStateChip, getTimeRemaining } = useOrderState();

  const { data: pendingOrders, isLoading: pendingLoading } = useOrderPolling(
    restaurant?.restaurantId || '',
    'pending'
  );

  const { data: activeOrders, isLoading: activeLoading } = useOrderPolling(
    restaurant?.restaurantId || '',
    'active'
  );

  const acceptOrderMutation = useMutation({
    mutationFn: ({ orderId }: { orderId: string }) =>
      orderService.acceptOrder(restaurant!.restaurantId, orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', restaurant?.restaurantId] });
    },
  });

  const rejectOrderMutation = useMutation({
    mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) =>
      orderService.rejectOrder(restaurant!.restaurantId, orderId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', restaurant?.restaurantId] });
      handleCloseRejectDialog();
    },
  });

  const markReadyMutation = useMutation({
    mutationFn: ({ orderId }: { orderId: string }) =>
      orderService.markReady(restaurant!.restaurantId, orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', restaurant?.restaurantId] });
    },
  });

  const handleAcceptOrder = (orderId: string) => {
    acceptOrderMutation.mutate({ orderId });
  };

  const handleOpenRejectDialog = (orderId: string) => {
    setSelectedOrderId(orderId);
    setRejectDialogOpen(true);
  };

  const handleCloseRejectDialog = () => {
    setRejectDialogOpen(false);
    setSelectedOrderId(null);
    setRejectionReason('');
  };

  const handleConfirmReject = () => {
    if (selectedOrderId && rejectionReason.trim()) {
      rejectOrderMutation.mutate({
        orderId: selectedOrderId,
        reason: rejectionReason.trim(),
      });
    }
  };

  const handleMarkReady = (orderId: string) => {
    markReadyMutation.mutate({ orderId });
  };

  if (restaurantLoading) return <LoadingSpinner />;
  if (!restaurant) return <ErrorMessage message="Restaurant not found" />;

  const isLoading = activeTab === 'pending' ? pendingLoading : activeLoading;
  const orders = activeTab === 'pending' ? pendingOrders || [] : activeOrders || [];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Manage Orders
      </Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)}>
          <Tab 
            label={`Pending (${pendingOrders?.length || 0})`} 
            value="pending"
          />
          <Tab 
            label={`Active (${activeOrders?.length || 0})`} 
            value="active"
          />
        </Tabs>
      </Paper>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <OrderList
          orders={orders}
          activeTab={activeTab}
          onAccept={handleAcceptOrder}
          onReject={handleOpenRejectDialog}
          onMarkReady={handleMarkReady}
          getStateChip={getStateChip}
          getTimeRemaining={getTimeRemaining}
          isAccepting={acceptOrderMutation.isPending}
          isMarkingReady={markReadyMutation.isPending}
        />
      )}

      <RejectOrderDialog
        open={rejectDialogOpen}
        rejectionReason={rejectionReason}
        isLoading={rejectOrderMutation.isPending}
        hasError={rejectOrderMutation.isError}
        onClose={handleCloseRejectDialog}
        onReasonChange={setRejectionReason}
        onConfirm={handleConfirmReject}
      />
    </Box>
  );
}