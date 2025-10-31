import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '../services/restaurantService';
import { AxiosError } from 'axios';

export function useRestaurantByOwner(ownerId?: string) {
  return useQuery({
    queryKey: ['restaurant', 'owner', ownerId],
    queryFn: async () => {
      try {
        const response = await restaurantService.getRestaurantByOwner(ownerId!);
        return response.data;
      } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!ownerId,
    retry: false,
  });
}