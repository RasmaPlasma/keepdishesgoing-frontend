import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useBasket } from '../../hooks/useBasket';
import { orderService } from '../../services/orderService';
import { useRestaurant } from '../../hooks/useRestaurant';
import type { PlaceOrderRequest } from '../../types/requests';

const checkoutSchema = z.object({
  customerName: z.string().min(1, 'Name is required'),
  customerEmail: z.string().email('Valid email is required'),
  street: z.string().min(1, 'Street is required'),
  houseNumber: z.string().min(1, 'House number is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const restaurantId = location.state?.restaurantId;
  const { items, total, clearBasket, hasUnavailableItems, canCheckout, updateItemAvailability } = useBasket();
  const [locationError, setLocationError] = useState<string | null>(null);
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);

  const { data: restaurant } = useRestaurant(restaurantId);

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
      clearBasket();
      navigate(`/customer/orders/${response.data.orderId}/track`);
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

  const onSubmit = (data: CheckoutFormData) => {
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

  useEffect(() => {
    if (!restaurant || items.length === 0) return;

    items.forEach(item => {
      const dish = restaurant.dishes.find(d => d.dishId === item.dishId);
      const isAvailable = dish?.isAvailableForOrder ?? false;
      
      if (item.isAvailable !== isAvailable) {
        updateItemAvailability(item.dishId, isAvailable);
      }
    });
  }, [restaurant, items, updateItemAvailability]);

  if (!restaurantId || items.length === 0) {
    return (
      <Box>
        <Alert severity="warning">
          Your basket is empty. Please add items before checkout.
        </Alert>
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate('/customer')}
        >
          Browse Restaurants
        </Button>
      </Box>
    );
  }

  if (hasUnavailableItems) {
    return (
      <Box>
        <Alert severity="error">
          Some items in your basket are no longer available. 
          Please return to the restaurant page and update your basket.
        </Alert>
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate(`/customer/restaurants/${restaurantId}`)}
        >
          Back to Restaurant
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 16 }}>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            <List>
              {items.map((item) => (
                <ListItem key={item.dishId} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${item.quantity}x ${item.dishName}`}
                    secondary={`€${item.pricePerItem.toFixed(2)} each`}
                  />
                  <Typography>
                    €{(item.quantity * item.pricePerItem).toFixed(2)}
                  </Typography>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6">€{total.toFixed(2)}</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Typography variant="h6" gutterBottom>
                Customer Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Controller
                    name="customerName"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Full Name"
                        fullWidth
                        error={!!errors.customerName}
                        helperText={errors.customerName?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller
                    name="customerEmail"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Email"
                        type="email"
                        fullWidth
                        error={!!errors.customerEmail}
                        helperText={errors.customerEmail?.message}
                      />
                    )}
                  />
                </Grid>
              </Grid>

              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Delivery Address
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={8}>
                  <Controller
                    name="street"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Street"
                        fullWidth
                        error={!!errors.street}
                        helperText={errors.street?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Controller
                    name="houseNumber"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Number"
                        fullWidth
                        error={!!errors.houseNumber}
                        helperText={errors.houseNumber?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Controller
                    name="postalCode"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Postal Code"
                        fullWidth
                        error={!!errors.postalCode}
                        helperText={errors.postalCode?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="City"
                        fullWidth
                        error={!!errors.city}
                        helperText={errors.city?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Country"
                        fullWidth
                        error={!!errors.country}
                        helperText={errors.country?.message}
                      />
                    )}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3 }}>
                <Button
                  variant="outlined"
                  onClick={getLocationFromBrowser}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Get My Location
                </Button>
                {coordinates && (
                  <Alert severity="success">
                    Location captured: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
                  </Alert>
                )}
                {locationError && (
                  <Alert severity="error">{locationError}</Alert>
                )}
              </Box>

              {placeOrderMutation.isError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  Failed to place order. Please try again.
                </Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{ mt: 3 }}
                disabled={placeOrderMutation.isPending || !coordinates || !canCheckout}
              >
                {placeOrderMutation.isPending ? (
                  <CircularProgress size={24} />
                ) : (
                  `Place Order - €${total.toFixed(2)}`
                )}
              </Button>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}