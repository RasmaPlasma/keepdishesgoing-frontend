import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  Alert,
  Divider,
  Grid,
  Button,
} from '@mui/material';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LockIcon from '@mui/icons-material/Lock';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import type { Restaurant, OpeningHours } from '../../types/models';

interface RestaurantStatusCardProps {
  restaurant: Restaurant;
  todaySchedule: OpeningHours | null;
  hasManualOverride: boolean;
  onOpenManually: () => void;
  onCloseManually: () => void;
  onResetStatus: () => void;
  isLoading: boolean;
  hasError: boolean;
}

export default function RestaurantStatusCard({
  restaurant,
  todaySchedule,
  hasManualOverride,
  onOpenManually,
  onCloseManually,
  onResetStatus,
  isLoading,
  hasError,
}: RestaurantStatusCardProps) {
  const formatTime = (time: string) => time;

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Current Status</Typography>
          <Chip
            label={restaurant.isOpen ? 'OPEN' : 'CLOSED'}
            color={restaurant.isOpen ? 'success' : 'default'}
            size="large"
            sx={{ fontWeight: 'bold', fontSize: '1rem', px: 2 }}
          />
        </Box>

        {hasManualOverride && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="subtitle2">Manual Override Active</Typography>
            <Typography variant="body2">
              {restaurant.manuallyOpen && 'Restaurant is manually opened.'}
              {restaurant.manuallyClosed && 'Restaurant is manually closed.'}
              {' '}The opening hours schedule is currently being overridden.
            </Typography>
          </Alert>
        )}

        {!hasManualOverride && todaySchedule && (
          <Alert severity="info">
            <Typography variant="body2">
              Today's schedule: Open {formatTime(todaySchedule.openTime)} - {formatTime(todaySchedule.closeTime)}
            </Typography>
          </Alert>
        )}

        {!hasManualOverride && !todaySchedule && (
          <Alert severity="info">
            <Typography variant="body2">
              Restaurant is closed today according to the schedule.
            </Typography>
          </Alert>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" gutterBottom>
          Manual Controls
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Override the automatic schedule to manually open or close your restaurant. 
          Use "Reset" to return to automatic scheduling.
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant={restaurant.manuallyOpen ? 'contained' : 'outlined'}
              color="success"
              startIcon={<LockOpenIcon />}
              onClick={onOpenManually}
              disabled={isLoading || restaurant.manuallyOpen}
            >
              Open Manually
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant={restaurant.manuallyClosed ? 'contained' : 'outlined'}
              color="error"
              startIcon={<LockIcon />}
              onClick={onCloseManually}
              disabled={isLoading || restaurant.manuallyClosed}
            >
              Close Manually
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<RestartAltIcon />}
              onClick={onResetStatus}
              disabled={isLoading || !hasManualOverride}
            >
              Reset to Auto
            </Button>
          </Grid>
        </Grid>

        {hasError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Failed to update restaurant status. Please try again.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}