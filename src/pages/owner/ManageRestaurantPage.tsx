import { useContext } from 'react';
import { Box, Typography } from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SecurityContext from '../../context/SecurityContext';
import { useRestaurantByOwner } from '../../hooks/useRestaurantByOwner';
import { restaurantService } from '../../services/restaurantService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import RestaurantStatusCard from '../../components/restaurant/RestaurantStatusCard';
import RestaurantInfoCard from '../../components/restaurant/RestaurantInfoCard';
import OpeningHoursSchedule from '../../components/restaurant/OpeningHoursSchedule';
import type { DayOfWeek } from '../../types/models';

export default function ManageRestaurantPage() {
  const { loggedInUser } = useContext(SecurityContext);
  const { data: restaurant, isLoading: isLoadingRestaurant } = useRestaurantByOwner(loggedInUser?.id);
  const queryClient = useQueryClient();

  const openManuallyMutation = useMutation({
    mutationFn: (restaurantId: string) => restaurantService.openManually(restaurantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const closeManuallyMutation = useMutation({
    mutationFn: (restaurantId: string) => restaurantService.closeManually(restaurantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  const resetStatusMutation = useMutation({
    mutationFn: (restaurantId: string) => restaurantService.resetStatus(restaurantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
    },
  });

  if (isLoadingRestaurant) return <LoadingSpinner />;
  if (!restaurant) return <ErrorMessage message="Restaurant not found" />;

  const handleOpenManually = () => {
    if (window.confirm('Are you sure you want to manually open the restaurant? This will override the opening hours schedule.')) {
      openManuallyMutation.mutate(restaurant.restaurantId);
    }
  };

  const handleCloseManually = () => {
    if (window.confirm('Are you sure you want to manually close the restaurant? This will override the opening hours schedule.')) {
      closeManuallyMutation.mutate(restaurant.restaurantId);
    }
  };

  const handleResetStatus = () => {
    if (window.confirm('Are you sure you want to reset to automatic status? The restaurant will follow the opening hours schedule.')) {
      resetStatusMutation.mutate(restaurant.restaurantId);
    }
  };

  const getCurrentDaySchedule = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase() as DayOfWeek;
    return restaurant.openingHours[today];
  };

  const todaySchedule = getCurrentDaySchedule();
  const hasManualOverride = restaurant.manuallyOpen || restaurant.manuallyClosed;
  const isMutating = openManuallyMutation.isPending || closeManuallyMutation.isPending || resetStatusMutation.isPending;
  const hasError = openManuallyMutation.isError || closeManuallyMutation.isError || resetStatusMutation.isError;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Manage Restaurant
      </Typography>

      <RestaurantStatusCard
        restaurant={restaurant}
        todaySchedule={todaySchedule}
        hasManualOverride={hasManualOverride}
        onOpenManually={handleOpenManually}
        onCloseManually={handleCloseManually}
        onResetStatus={handleResetStatus}
        isLoading={isMutating}
        hasError={hasError}
      />

      <Box sx={{ my: 3 }}>
        <RestaurantInfoCard restaurant={restaurant} />
      </Box>

      <OpeningHoursSchedule restaurant={restaurant} />
    </Box>
  );
}