import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useBasket } from '../../hooks/useBasket';
import { useRestaurant } from '../../hooks/useRestaurant';
import { useCheckoutForm } from '../../hooks/useCheckoutForm';
import OrderSummaryCard from '../../components/checkout/OrderSummaryCard';
import CheckoutFormFields from '../../components/checkout/CheckoutFormFields';
import EmptyBasketAlert from '../../components/checkout/EmptyBasketAlert';
import UnavailableItemsAlert from '../../components/checkout/UnavailableItemsAlert';

export default function CheckoutPage() {
  const location = useLocation();
  const restaurantId = location.state?.restaurantId;
  const { items, total, hasUnavailableItems, canCheckout, updateItemAvailability } = useBasket();
  const { data: restaurant } = useRestaurant(restaurantId);

  const {
    control,
    handleSubmit,
    errors,
    coordinates,
    locationError,
    getLocationFromBrowser,
    onSubmit,
    placeOrderMutation,
  } = useCheckoutForm(restaurantId, items);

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
    return <EmptyBasketAlert />;
  }

  if (hasUnavailableItems) {
    return <UnavailableItemsAlert restaurantId={restaurantId} />;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <OrderSummaryCard items={items} total={total} />
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <form onSubmit={handleSubmit((data) => onSubmit(data, canCheckout))}>
              <CheckoutFormFields
                control={control}
                errors={errors}
                coordinates={coordinates}
                locationError={locationError}
                onGetLocation={getLocationFromBrowser}
              />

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
                  `Proceed to Payment - €${total.toFixed(2)}`
                )}
              </Button>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}