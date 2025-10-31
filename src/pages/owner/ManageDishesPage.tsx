import { useContext, useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SecurityContext from '../../context/SecurityContext';
import { useRestaurantByOwner } from '../../hooks/useRestaurantByOwner';
import { dishService } from '../../services/dishService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import DishForm from '../../components/dish/DishForm';
import DishCard from '../../components/dish/DishCard';
import DishesHeader from '../../components/dish/DishesHeader';
import DishesAlerts from '../../components/dish/DishesAlerts';
import SchedulePublishDialog from '../../components/dish/SchedulePublishDialog';

export default function ManageDishesPage() {
  const { loggedInUser } = useContext(SecurityContext);
  const { data: restaurant, isLoading } = useRestaurantByOwner(loggedInUser?.id);
  const queryClient = useQueryClient();

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);
  const [scheduledDateTime, setScheduledDateTime] = useState('');

  const publishMutation = useMutation({
    mutationFn: ({ dishId }: { dishId: string }) =>
      dishService.publishDish(restaurant!.restaurantId, dishId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const unpublishMutation = useMutation({
    mutationFn: ({ dishId }: { dishId: string }) =>
      dishService.unpublishDish(restaurant!.restaurantId, dishId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const markOutOfStockMutation = useMutation({
    mutationFn: ({ dishId }: { dishId: string }) =>
      dishService.markOutOfStock(restaurant!.restaurantId, dishId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const markInStockMutation = useMutation({
    mutationFn: ({ dishId }: { dishId: string }) =>
      dishService.markInStock(restaurant!.restaurantId, dishId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const publishAllPendingMutation = useMutation({
    mutationFn: () => dishService.publishAllPending(restaurant!.restaurantId),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
      alert(response.data.message);
    },
  });

  const schedulePublishMutation = useMutation({
    mutationFn: (data: { dishIdsToPublish: string[]; scheduledTime: string }) =>
      dishService.schedulePublish(restaurant!.restaurantId, {
        dishIdsToPublish: data.dishIdsToPublish,
        dishIdsToUnpublish: [],
        scheduledTime: data.scheduledTime,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
      setScheduleDialogOpen(false);
      setScheduledDateTime('');
      alert('Dish publishing scheduled successfully!');
    },
  });

  if (isLoading) return <LoadingSpinner />;
  if (!restaurant) return <ErrorMessage message="Restaurant not found" />;

  const dishes = restaurant.dishes || [];
  const availableDishesCount = restaurant.availableDishesCount;
  const maxDishes = 10;
  const canAddMore = availableDishesCount < maxDishes;

  const selectedDish = selectedDishId 
    ? dishes.find(d => d.dishId === selectedDishId) 
    : null;

  const dishesWithPendingChanges = dishes.filter(d => d.hasPendingChanges);

  const handleEditClick = (dishId: string) => {
    setSelectedDishId(dishId);
    setEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setEditDialogOpen(false);
    setSelectedDishId(null);
  };

  const handlePublishAllPending = () => {
    if (window.confirm(`Are you sure you want to publish all ${dishesWithPendingChanges.length} pending changes immediately?`)) {
      publishAllPendingMutation.mutate();
    }
  };

  const handleConfirmSchedule = () => {
    if (!scheduledDateTime) {
      alert('Please select a date and time');
      return;
    }

    const dishIdsToPublish = dishesWithPendingChanges.map(d => d.dishId);
    
    schedulePublishMutation.mutate({
      dishIdsToPublish,
      scheduledTime: scheduledDateTime,
    });
  };

  return (
    <Box>
      <DishesHeader
        pendingChangesCount={restaurant.pendingChangesCount}
        canAddMore={canAddMore}
        onAddDish={() => setCreateDialogOpen(true)}
        onScheduleChanges={() => setScheduleDialogOpen(true)}
        onPublishAll={handlePublishAllPending}
        isPublishing={publishAllPendingMutation.isPending}
        isScheduling={schedulePublishMutation.isPending}
      />

      <DishesAlerts
        canAddMore={canAddMore}
        maxDishes={maxDishes}
        availableDishesCount={availableDishesCount}
        pendingChangesCount={restaurant.pendingChangesCount}
      />

      {dishes.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            No dishes yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Create your first dish to get started
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {dishes.map((dish) => (
            <Grid item xs={12} sm={6} md={4} key={dish.dishId}>
              <DishCard
                dish={dish}
                canAddMore={canAddMore}
                onEdit={handleEditClick}
                onPublish={(dishId) => publishMutation.mutate({ dishId })}
                onUnpublish={(dishId) => unpublishMutation.mutate({ dishId })}
                onMarkOutOfStock={(dishId) => markOutOfStockMutation.mutate({ dishId })}
                onMarkInStock={(dishId) => markInStockMutation.mutate({ dishId })}
                isPublishing={publishMutation.isPending}
                isUnpublishing={unpublishMutation.isPending}
                isMarkingStock={markOutOfStockMutation.isPending || markInStockMutation.isPending}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog 
        open={createDialogOpen} 
        onClose={() => setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Dish</DialogTitle>
        <DialogContent>
          <DishForm
            restaurantId={restaurant.restaurantId}
            onSuccess={() => setCreateDialogOpen(false)}
            onCancel={() => setCreateDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog 
        open={editDialogOpen} 
        onClose={handleCloseEditDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Edit Dish</DialogTitle>
        <DialogContent>
          {selectedDish && (
            <DishForm
              restaurantId={restaurant.restaurantId}
              dish={selectedDish}
              onSuccess={handleCloseEditDialog}
              onCancel={handleCloseEditDialog}
            />
          )}
        </DialogContent>
      </Dialog>

      <SchedulePublishDialog
        open={scheduleDialogOpen}
        dishCount={dishesWithPendingChanges.length}
        scheduledDateTime={scheduledDateTime}
        isLoading={schedulePublishMutation.isPending}
        error={schedulePublishMutation.isError}
        onClose={() => setScheduleDialogOpen(false)}
        onDateTimeChange={setScheduledDateTime}
        onConfirm={handleConfirmSchedule}
      />
    </Box>
  );
}