import { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useRestaurants } from '../../hooks/useRestaurants';
import type { Cuisine } from '../../types/models';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';

export default function RestaurantListPage() {
  const navigate = useNavigate();
  const { data: restaurants, isLoading, error } = useRestaurants();
  const [selectedCuisine, setSelectedCuisine] = useState<Cuisine | 'ALL'>('ALL');

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load restaurants" />;

  const filteredRestaurants = restaurants?.filter((restaurant) => {
    if (selectedCuisine === 'ALL') return true;
    return restaurant.cuisine === selectedCuisine;
  });

  const cuisines: Cuisine[] = [
    'ITALIAN',
    'FRENCH',
    'JAPANESE',
    'CHINESE',
    'INDIAN',
    'MEXICAN',
    'THAI',
    'GREEK',
    'SPANISH',
    'AMERICAN',
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Browse Restaurants
      </Typography>

      <Box sx={{ mb: 4 }}>
        <FormControl fullWidth sx={{ maxWidth: 300 }}>
          <InputLabel>Filter by Cuisine</InputLabel>
          <Select
            value={selectedCuisine}
            label="Filter by Cuisine"
            onChange={(e) => setSelectedCuisine(e.target.value as Cuisine | 'ALL')}
          >
            <MenuItem value="ALL">All Cuisines</MenuItem>
            {cuisines.map((cuisine) => (
              <MenuItem key={cuisine} value={cuisine}>
                {cuisine}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={3}>
        {filteredRestaurants?.map((restaurant) => (
          <Grid item xs={12} sm={6} md={4} key={restaurant.restaurantId}>
            <Card
              sx={{ cursor: 'pointer', height: '100%' }}
              onClick={() => navigate(`/customer/restaurants/${restaurant.restaurantId}`)}
            >
              <CardMedia
                component="img"
                height="200"
                image={restaurant.pictureUrls[0] || 'https://via.placeholder.com/400x200'}
                alt={restaurant.name}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {restaurant.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {restaurant.address.street} {restaurant.address.number}, {restaurant.address.city}
                </Typography>

                <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Chip label={restaurant.cuisine} size="small" />
                  <Chip
                    label={restaurant.isOpen ? 'Open' : 'Closed'}
                    size="small"
                    color={restaurant.isOpen ? 'success' : 'default'}
                  />
                </Box>

                <Typography variant="body2" sx={{ mt: 1 }}>
                  {restaurant.availableDishesCount} dishes available
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredRestaurants?.length === 0 && (
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
          No restaurants found
        </Typography>
      )}
    </Box>
  );
}