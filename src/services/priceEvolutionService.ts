import api from './api';
import type { PriceRangeEvolutionPoint } from '../types/models';

export const priceEvolutionService = {
  getRestaurantPriceEvolution: (restaurantId: string) =>
    api.get<PriceRangeEvolutionPoint[]>(`/pricing/restaurants/${restaurantId}/evolution`),
};