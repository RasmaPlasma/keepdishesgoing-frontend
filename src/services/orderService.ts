import api from './api';
import type { Order } from '../types/models';
import type { PlaceOrderRequest, PaymentSessionResponse } from '../types/requests';

export const orderService = {
  placeOrder: (data: PlaceOrderRequest) =>
    api.post<PaymentSessionResponse>('/orders', data),
  
  getOrder: (id: string) =>
    api.get<Order>(`/orders/${id}`),
  
  getPendingOrders: (restaurantId: string) =>
    api.get<Order[]>(`/restaurants/${restaurantId}/orders/pending`),
  
  getActiveOrders: (restaurantId: string) =>
    api.get<Order[]>(`/restaurants/${restaurantId}/orders/active`),
  
  acceptOrder: (restaurantId: string, orderId: string) =>
    api.post<Order>(`/restaurants/${restaurantId}/orders/${orderId}/accept`),
  
  rejectOrder: (restaurantId: string, orderId: string, reason: string) =>
    api.post<Order>(`/restaurants/${restaurantId}/orders/${orderId}/reject`, { reason }),
  
  markReady: (restaurantId: string, orderId: string) =>
    api.post<Order>(`/restaurants/${restaurantId}/orders/${orderId}/mark-ready`),
};