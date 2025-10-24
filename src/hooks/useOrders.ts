import { useQuery } from '@tanstack/react-query';
import { orderService } from '../services/orderService';

export function useOrder(id?: string) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => orderService.getOrder(id!).then(res => res.data),
    enabled: !!id,
    refetchInterval: 5000,
  });
}

export function useOrderPolling(restaurantId: string, type: 'pending' | 'active') {
  return useQuery({
    queryKey: ['orders', restaurantId, type],
    queryFn: () => 
      type === 'pending' 
        ? orderService.getPendingOrders(restaurantId).then(res => res.data)
        : orderService.getActiveOrders(restaurantId).then(res => res.data),
    refetchInterval: 5000,
  });
}