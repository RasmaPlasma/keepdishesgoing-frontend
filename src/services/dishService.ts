import api from './api';
import type { Dish } from '../types/models';
import type { CreateDishRequest, UpdateDishRequest, ScheduleDishPublishRequest, BulkPublishResponse } from '../types/requests';

export const dishService = {
  createDish: (restaurantId: string, data: CreateDishRequest) =>
    api.post<Dish>(`/restaurants/${restaurantId}/dishes`, data),
  
  updateDish: (restaurantId: string, dishId: string, data: UpdateDishRequest) =>
    api.put<Dish>(`/restaurants/${restaurantId}/dishes/${dishId}`, data),
  
  publishDish: (restaurantId: string, dishId: string) =>
    api.post<Dish>(`/restaurants/${restaurantId}/dishes/${dishId}/publish`),
  
  unpublishDish: (restaurantId: string, dishId: string) =>
    api.post<Dish>(`/restaurants/${restaurantId}/dishes/${dishId}/unpublish`),
  
  markOutOfStock: (restaurantId: string, dishId: string) =>
    api.post<Dish>(`/restaurants/${restaurantId}/dishes/${dishId}/mark-out-of-stock`),
  
  markInStock: (restaurantId: string, dishId: string) =>
    api.post<Dish>(`/restaurants/${restaurantId}/dishes/${dishId}/mark-in-stock`),
  
  publishAllPending: (restaurantId: string) =>
    api.post<BulkPublishResponse>(`/restaurants/${restaurantId}/dishes/publish-all-pending`),
  
  schedulePublish: (restaurantId: string, data: ScheduleDishPublishRequest) =>
    api.post(`/restaurants/${restaurantId}/dishes/schedule-publish`, data),
};