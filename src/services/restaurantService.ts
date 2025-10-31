import api from './api';
import type {Restaurant} from '../types/models';
import type {CreateRestaurantRequest} from '../types/requests';

export const restaurantService = {
  createRestaurant: (data: CreateRestaurantRequest) => 
    api.post<Restaurant>('/restaurants', data),
  
  getRestaurant: (id: string) => 
    api.get<Restaurant>(`/restaurants/${id}`),
  
  getRestaurantByOwner: (ownerId: string) => 
    api.get<Restaurant>(`/restaurants/owner/${ownerId}`),
  
  getAllRestaurants: () => 
    api.get<Restaurant[]>('/restaurants'),
  
  openManually: (id: string) => 
    api.post<Restaurant>(`/restaurants/${id}/open`),
  
  closeManually: (id: string) => 
    api.post<Restaurant>(`/restaurants/${id}/close`),
  
  resetStatus: (id: string) => 
    api.post<Restaurant>(`/restaurants/${id}/reset-status`),
  
  getDeliveryEstimate: (restaurantId: string, latitude: number, longitude: number) =>
    api.get<DeliveryEstimate>(`/restaurants/${restaurantId}/delivery-estimate`, {
      params: { latitude, longitude }
    }),
};