import {
  Grid,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import { Controller, type Control, type FieldErrors } from 'react-hook-form';

interface AddressFormData {
  street: string;
  number: string;
  postalCode: string;
  city: string;
  country: string;
}

interface CreateRestaurantAddressProps {
  control: Control<AddressFormData>;
  errors: FieldErrors<AddressFormData>;
  coordinates: { latitude: number; longitude: number } | null;
  locationError: string | null;
  onGetLocation: () => void;
}

export default function CreateRestaurantAddress({
  control,
  errors,
  coordinates,
  locationError,
  onGetLocation,
}: CreateRestaurantAddressProps) {
  return (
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
          name="number"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Number"
              fullWidth
              error={!!errors.number}
              helperText={errors.number?.message}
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

      <Grid item xs={12}>
        <Button
          variant="outlined"
          onClick={onGetLocation}
          fullWidth
          sx={{ mb: 2 }}
        >
          Get Location from Browser
        </Button>
        {coordinates && (
          <Alert severity="success">
            Location captured: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
          </Alert>
        )}
        {locationError && <Alert severity="error">{locationError}</Alert>}
      </Grid>
    </Grid>
  );
}