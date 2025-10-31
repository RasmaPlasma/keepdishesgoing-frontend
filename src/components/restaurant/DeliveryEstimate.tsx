import { Chip, CircularProgress, Tooltip } from '@mui/material';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import { useDeliveryEstimate } from '../../hooks/useDeliveryEstimate';

interface DeliveryEstimateProps {
  restaurantId: string;
  latitude?: number;
  longitude?: number;
  variant?: 'default' | 'outlined';
  size?: 'small' | 'medium';
}

export default function DeliveryEstimate({ 
  restaurantId, 
  latitude, 
  longitude,
  variant = 'default',
  size = 'small'
}: DeliveryEstimateProps) {
  const { data, isLoading, error } = useDeliveryEstimate(restaurantId, latitude, longitude);

  if (!latitude || !longitude) {
    return (
      <Tooltip title="Enable location to see delivery estimate">
        <Chip
          icon={<DeliveryDiningIcon />}
          label="Location needed"
          variant="outlined"
          size={size}
          disabled
        />
      </Tooltip>
    );
  }

  if (isLoading) {
    return (
      <Chip
        icon={<CircularProgress size={16} />}
        label="Calculating..."
        variant={variant}
        size={size}
      />
    );
  }

  if (error || !data) {
    return (
      <Chip
        icon={<DeliveryDiningIcon />}
        label="Estimate unavailable"
        variant="outlined"
        size={size}
        color="default"
      />
    );
  }

  return (
    <Tooltip title={`Prep: ${data.preparationTimeMinutes}min | Delivery: ${data.deliveryTimeMinutes}min | Busyness: ${data.busynessFactor.toFixed(1)}x`}>
      <Chip
        icon={<DeliveryDiningIcon />}
        label={`~${data.totalEstimatedMinutes} min`}
        variant={variant}
        size={size}
        color="primary"
      />
    </Tooltip>
  );
}