import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
} from '@mui/material';

import { useRestaurant } from '../../hooks/useRestaurant';
import { usePriceEvolution } from '../../hooks/usePriceEvolution';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { toFrontendFoodTag } from '../../types/models';
import type { DishType, FoodTag } from '../../types/models';
import BasketDrawer from '../../components/basket/BasketDrawer';
import PriceEvolutionChart from '../../components/restaurant/PriceEvolutionChart';
import { useBasket } from '../../hooks/useBasket';
import DeliveryEstimate from '../../components/restaurant/DeliveryEstimate';
import { useGeolocation } from '../../hooks/useGeolocation';

export default function RestaurantDetailPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const { data: restaurant, isLoading, error } = useRestaurant(restaurantId);
  const { data: priceEvolution, isLoading: evolutionLoading } = usePriceEvolution(restaurantId);
  const { coordinates, getLocation } = useGeolocation();
  const [selectedType, setSelectedType] = useState<DishType | 'ALL'>('ALL');
  const [selectedTags, setSelectedTags] = useState<FoodTag[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name');
  const [basketOpen, setBasketOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  
  const { 
    addItem, 
    items, 
    currentRestaurantId, 
    updateItemAvailability 
  } = useBasket();

  useEffect(() => {
    getLocation();
  }, []);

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

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load restaurant" />;
  if (!restaurant) return <ErrorMessage message="Restaurant not found" />;

  const filteredDishes = restaurant.dishes
    .filter(dish => dish.isVisible && dish.published)
    .filter(dish => selectedType === 'ALL' || dish.published?.type === selectedType)
    .filter(dish => {
      if (selectedTags.length === 0) return true;
      const frontendTags = (dish.published?.foodTags ?? []).map(toFrontendFoodTag);
      return selectedTags.every(tag => frontendTags.includes(tag));
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return (a.published?.name || '').localeCompare(b.published?.name || '');
      }
      return (a.published?.price || 0) - (b.published?.price || 0);
    });

  const allTags: FoodTag[] = [
    'VEGAN', 
    'VEGETARIAN', 
    'GLUTEN_FREE', 
    'LACTOSE_FREE', 
    'NUT_FREE', 
    'SPICY', 
    'HALAL', 
    'KOSHER'
  ];

  const handleAddToBasket = (dishId: string, dishName: string, price: number) => {
    const result = addItem(dishId, dishName, price, restaurantId!);
    
    if (!result.success) {
      setSnackbarMessage(result.error!);
      setSnackbarOpen(true);
    } else {
      setBasketOpen(true);
    }
  };

  const isDifferentRestaurant = currentRestaurantId && currentRestaurantId !== restaurantId;
  const showPriceEvolution = priceEvolution && priceEvolution.length > 1;

  return (
    <Box>
      {isDifferentRestaurant && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          You have items from another restaurant in your basket. Please clear your basket 
          before adding items from this restaurant.
        </Alert>
      )}

      <Card sx={{ mb: 4 }}>
        <CardMedia
          component="img"
          height="300"
          image={restaurant.pictureUrls[0] || 'https://via.placeholder.com/1200x300'}
          alt={restaurant.name}
        />
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="start">
            <Box>
              <Typography variant="h4" gutterBottom>
                {restaurant.name}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {restaurant.address.street} {restaurant.address.number}, {restaurant.address.city}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {restaurant.contactEmail}
              </Typography>
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={restaurant.cuisine} />
                <Chip
                  label={restaurant.isOpen ? 'Open' : 'Closed'}
                  color={restaurant.isOpen ? 'success' : 'default'}
                />
                <DeliveryEstimate
                  restaurantId={restaurant.restaurantId}
                  latitude={coordinates?.latitude}
                  longitude={coordinates?.longitude}
                  variant="outlined"
                  size="medium"
                />
              </Box>
            </Box>
            <Button
              variant="contained"
              onClick={() => setBasketOpen(true)}
              disabled={items.length === 0}
            >
              View Basket ({items.length})
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Price Evolution Chart */}
      {showPriceEvolution && !evolutionLoading && (
        <Box sx={{ mb: 4 }}>
          <PriceEvolutionChart data={priceEvolution} />
        </Box>
      )}

      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Tabs value={selectedType} onChange={(_, val) => setSelectedType(val)}>
              <Tab label="All" value="ALL" />
              <Tab label="Starters" value="STARTER" />
              <Tab label="Mains" value="MAIN" />
              <Tab label="Desserts" value="DESSERT" />
            </Tabs>
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value as 'name' | 'price')}
              >
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="price">Price</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {allTags.map(tag => (
            <Chip
              key={tag}
              label={tag.replace('_', ' ')}
              onClick={() => {
                setSelectedTags(prev =>
                  prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                );
              }}
              color={selectedTags.includes(tag) ? 'primary' : 'default'}
            />
          ))}
        </Box>
      </Box>

      <Grid container spacing={3}>
        {filteredDishes.map(dish => (
          <Grid item xs={12} sm={6} md={4} key={dish.dishId}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={dish.published?.pictureUrl || 'https://via.placeholder.com/400x200'}
                alt={dish.published?.name}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {dish.published?.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {dish.published?.description}
                </Typography>
                <Typography variant="h6" color="primary">
                  €{dish.published?.price.toFixed(2)}
                </Typography>
                <Box sx={{ mt: 1, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {dish.published?.foodTags.map(tag => (
                    <Chip key={tag} label={tag.replace('_', ' ')} size="small" />
                  ))}
                </Box>
              </CardContent>
              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  disabled={!dish.isAvailableForOrder || isDifferentRestaurant}
                  onClick={() => handleAddToBasket(
                    dish.dishId,
                    dish.published?.name || '',
                    dish.published?.price || 0
                  )}
                >
                  {!dish.isAvailableForOrder 
                    ? 'Out of Stock' 
                    : isDifferentRestaurant
                    ? 'Clear Basket First'
                    : 'Add to Basket'}
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredDishes.length === 0 && (
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
          No dishes found
        </Typography>
      )}

      <BasketDrawer
        open={basketOpen}
        onClose={() => setBasketOpen(false)}
        restaurantId={restaurantId!}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </Box>
  );
}