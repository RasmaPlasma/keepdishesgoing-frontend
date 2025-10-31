import { Paper, Typography, Grid } from '@mui/material';
import type { Restaurant } from '../../types/models';

interface RestaurantInfoCardProps {
  restaurant: Restaurant;
}

export default function RestaurantInfoCard({ restaurant }: RestaurantInfoCardProps) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Restaurant Information
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" color="text.secondary">Name</Typography>
          <Typography variant="body1">{restaurant.name}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" color="text.secondary">Cuisine</Typography>
          <Typography variant="body1">{restaurant.cuisine}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" color="text.secondary">Contact Email</Typography>
          <Typography variant="body1">{restaurant.contactEmail}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" color="text.secondary">Default Preparation Time</Typography>
          <Typography variant="body1">{restaurant.defaultPreparationTimeMinutes} minutes</Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="body2" color="text.secondary">Address</Typography>
          <Typography variant="body1">
            {restaurant.address.street} {restaurant.address.number}
          </Typography>
          <Typography variant="body1">
            {restaurant.address.postalCode} {restaurant.address.city}
          </Typography>
          <Typography variant="body1">{restaurant.address.country}</Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}