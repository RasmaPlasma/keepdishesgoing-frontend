import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '../services/restaurantService';

export function useRestaurantByOwner(ownerId?: string) {
  return useQuery({
    queryKey: ['restaurant', 'owner', ownerId],
    queryFn: () => restaurantService.getRestaurantByOwner(ownerId!).then(res => res.data),
    enabled: !!ownerId,
  });
}