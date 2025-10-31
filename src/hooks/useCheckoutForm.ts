import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import type { PlaceOrderRequest } from '../types/requests';
import type { BasketItem } from './useBasket';

const checkoutSchema = z.object({
  customerName: z.string().min(1, 'Name is required'),
  customerEmail: z.string().email('Valid email is required'),
  street: z.string().min(1, 'Street is required'),
  houseNumber: z.string().min(1, 'House number is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function useCheckoutForm(restaurantId: string, items: BasketItem[]) {
  const [locationError, setLocationError] = useState<string | null>(null);
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      street: '',
      houseNumber: '',
      postalCode: '',
      city: '',
      country: 'Belgium',
    },
  });

  const placeOrderMutation = useMutation({
    mutationFn: (orderData: PlaceOrderRequest) => orderService.placeOrder(orderData),
    onSuccess: (response) => {
      sessionStorage.setItem('lastRestaurantId', restaurantId);
      window.location.href = response.data.checkoutUrl;
    },
  });

  const getLocationFromBrowser = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError(null);
      },
      (error) => {
        setLocationError(`Unable to get location: ${error.message}`);
      }
    );
  };

  const onSubmit = (data: CheckoutFormData, canCheckout: boolean) => {
    if (!canCheckout) {
      return;
    }

    if (!coordinates) {
      setLocationError('Please get your location before placing order');
      return;
    }

    if (items.length === 0) {
      return;
    }

    const orderRequest: PlaceOrderRequest = {
      restaurantId,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      deliveryStreet: data.street,
      deliveryNumber: data.houseNumber,
      deliveryPostalCode: data.postalCode,
      deliveryCity: data.city,
      deliveryCountry: data.country,
      deliveryLatitude: coordinates.latitude,
      deliveryLongitude: coordinates.longitude,
      items: items
        .filter(item => item.isAvailable !== false)
        .map((item) => ({
          dishId: item.dishId,
          quantity: item.quantity,
        })),
    };

    placeOrderMutation.mutate(orderRequest);
  };

  return {
    control,
    handleSubmit,
    errors,
    coordinates,
    locationError,
    getLocationFromBrowser,
    onSubmit,
    placeOrderMutation,
  };
}