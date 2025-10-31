import { useQuery } from '@tanstack/react-query';
import { priceEvolutionService } from '../services/priceEvolutionService';

export function usePriceEvolution(restaurantId?: string) {
  return useQuery({
    queryKey: ['priceEvolution', restaurantId],
    queryFn: () => priceEvolutionService.getRestaurantPriceEvolution(restaurantId!).then(res => res.data),
    enabled: !!restaurantId,
  });
}