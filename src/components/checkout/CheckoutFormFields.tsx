import { Grid, TextField, Typography, Box, Button, Alert } from '@mui/material';
import { Controller, type Control, type FieldErrors } from 'react-hook-form';

interface CheckoutFormData {
  customerName: string;
  customerEmail: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  country: string;
}

interface CheckoutFormFieldsProps {
  control: Control<CheckoutFormData>;
  errors: FieldErrors<CheckoutFormData>;
  coordinates: { latitude: number; longitude: number } | null;
  locationError: string | null;
  onGetLocation: () => void;
}

export default function CheckoutFormFields({
  control,
  errors,
  coordinates,
  locationError,
  onGetLocation,
}: CheckoutFormFieldsProps) {
  return (
    <>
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
          onClick={onGetLocation}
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
    </>
  );
}