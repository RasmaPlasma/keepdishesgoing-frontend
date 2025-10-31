import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';
import { Controller, type FieldErrors, type Control } from 'react-hook-form';
import type { Cuisine } from '../../types/models';

interface BasicInfoFormData {
  name: string;
  cuisine: string;
  contactEmail: string;
  pictureUrl: string;
  defaultPreparationTimeMinutes: number;
}

interface CreateRestaurantBasicInfoProps {
  control: Control<BasicInfoFormData>;
  errors: FieldErrors<BasicInfoFormData>;
}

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

export default function CreateRestaurantBasicInfo({ control, errors }: CreateRestaurantBasicInfoProps) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Restaurant Name"
              fullWidth
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <Controller
          name="cuisine"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.cuisine}>
              <InputLabel>Cuisine</InputLabel>
              <Select {...field} label="Cuisine">
                {cuisines.map((cuisine) => (
                  <MenuItem key={cuisine} value={cuisine}>
                    {cuisine}
                  </MenuItem>
                ))}
              </Select>
              {errors.cuisine && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 2 }}>
                  {errors.cuisine.message}
                </Typography>
              )}
            </FormControl>
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <Controller
          name="contactEmail"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Contact Email"
              type="email"
              fullWidth
              error={!!errors.contactEmail}
              helperText={errors.contactEmail?.message}
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="pictureUrl"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Picture URL (Optional)"
              fullWidth
              error={!!errors.pictureUrl}
              helperText={errors.pictureUrl?.message || 'Leave blank to use a placeholder image'}
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="defaultPreparationTimeMinutes"
          control={control}
          render={({ field: { onChange, value, ...field } }) => (
            <TextField
              {...field}
              value={value}
              onChange={(e) => onChange(parseInt(e.target.value) || 0)}
              label="Default Preparation Time (minutes)"
              type="number"
              fullWidth
              error={!!errors.defaultPreparationTimeMinutes}
              helperText={errors.defaultPreparationTimeMinutes?.message}
            />
          )}
        />
      </Grid>
    </Grid>
  );
}