import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '../services/restaurantService';

export function useDeliveryEstimate(
  restaurantId?: string, 
  latitude?: number, 
  longitude?: number
) {
  return useQuery({
    queryKey: ['deliveryEstimate', restaurantId, latitude, longitude],
    queryFn: () => 
      restaurantService.getDeliveryEstimate(restaurantId!, latitude!, longitude!)
        .then(res => res.data),
    enabled: !!restaurantId && latitude !== undefined && longitude !== undefined,
    staleTime: 60000,
  });
}