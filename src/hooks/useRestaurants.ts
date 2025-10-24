import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '../services/restaurantService';

export function useRestaurants() {
  return useQuery({
    queryKey: ['restaurants'],
    queryFn: () => restaurantService.getAllRestaurants().then(res => res.data),
  });
}