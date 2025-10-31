import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dishService } from '../../services/dishService';
import { toBackendFoodTag, toFrontendFoodTag } from '../../types/models';
import type { Dish, DishType, FoodTag } from '../../types/models';

const dishSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  pictureUrl: z.string().url('Valid URL is required').optional().or(z.literal('')),
  type: z.enum(['STARTER', 'MAIN', 'DESSERT']),
  price: z.number().positive('Price must be positive'),
  foodTags: z.array(z.string()),
});

type DishFormData = z.infer<typeof dishSchema>;

interface DishFormProps {
  restaurantId: string;
  dish?: Dish;
  onSuccess: () => void;
  onCancel: () => void;
}

const dishTypes: DishType[] = ['STARTER', 'MAIN', 'DESSERT'];

const availableFoodTags: FoodTag[] = [
  'VEGAN',
  'VEGETARIAN',
  'GLUTEN_FREE',
  'LACTOSE_FREE',
  'NUT_FREE',
  'SPICY',
  'HALAL',
  'KOSHER',
];

export default function DishForm({ restaurantId, dish, onSuccess, onCancel }: DishFormProps) {
  const queryClient = useQueryClient();
  const isEditing = !!dish;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DishFormData>({
    resolver: zodResolver(dishSchema),
    defaultValues: dish ? {
      name: dish.draft.name,
      description: dish.draft.description,
      pictureUrl: dish.draft.pictureUrl,
      type: dish.draft.type,
      price: dish.draft.price,
      foodTags: dish.draft.foodTags.map(toFrontendFoodTag),
    } : {
      name: '',
      description: '',
      pictureUrl: '',
      type: 'MAIN',
      price: 0,
      foodTags: [],
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: DishFormData) => 
      dishService.createDish(restaurantId, {
        ...data,
        foodTags: data.foodTags.map(toBackendFoodTag),
        pictureUrl: data.pictureUrl || 'https://via.placeholder.com/400x200',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
      onSuccess();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: DishFormData) =>
      dishService.updateDish(restaurantId, dish!.dishId, {
        ...data,
        foodTags: data.foodTags.map(toBackendFoodTag),
        pictureUrl: data.pictureUrl || dish!.draft.pictureUrl || 'https://via.placeholder.com/400x200',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
      onSuccess();
    },
  });

  const onSubmit = (data: DishFormData) => {
    if (isEditing) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;
  const error = createMutation.error || updateMutation.error;

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Dish Name"
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                fullWidth
                multiline
                rows={3}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.type}>
                <InputLabel>Dish Type</InputLabel>
                <Select {...field} label="Dish Type">
                  {dishTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="price"
            control={control}
            render={({ field: { onChange, value, ...field } }) => (
              <TextField
                {...field}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                label="Price (€)"
                type="number"
                fullWidth
                error={!!errors.price}
                helperText={errors.price?.message}
                inputProps={{ step: 0.01 }}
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
                helperText={errors.pictureUrl?.message || 'Leave blank for placeholder'}
              />
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Controller
            name="foodTags"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Food Tags</InputLabel>
                <Select
                  {...field}
                  multiple
                  input={<OutlinedInput label="Food Tags" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip key={value} label={value.replace('_', ' ')} size="small" />
                      ))}
                    </Box>
                  )}
                >
                  {availableFoodTags.map((tag) => (
                    <MenuItem key={tag} value={tag}>
                      {tag.replace('_', ' ')}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Grid>
      </Grid>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Failed to {isEditing ? 'update' : 'create'} dish. Please try again.
        </Alert>
      )}

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
        <Button onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isPending}
        >
          {isPending ? (
            <CircularProgress size={24} />
          ) : isEditing ? (
            'Update Dish'
          ) : (
            'Create Dish'
          )}
        </Button>
      </Box>
    </Box>
  );
}