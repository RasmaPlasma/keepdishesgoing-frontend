import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '../services/restaurantService';

export function useRestaurant(id?: string) {
  return useQuery({
    queryKey: ['restaurant', id],
    queryFn: () => restaurantService.getRestaurant(id!).then(res => res.data),
    enabled: !!id,
    refetchInterval: 5000,
  });
}