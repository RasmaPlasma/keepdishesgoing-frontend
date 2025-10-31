import { Alert, Paper, Typography } from '@mui/material';

interface DishesAlertsProps {
  canAddMore: boolean;
  maxDishes: number;
  availableDishesCount: number;
  pendingChangesCount: number;
}

export default function DishesAlerts({
  canAddMore,
  maxDishes,
  availableDishesCount,
  pendingChangesCount,
}: DishesAlertsProps) {
  return (
    <>
      {!canAddMore && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Maximum of {maxDishes} available dishes reached. 
          Unpublish or mark dishes out of stock to add new ones.
        </Alert>
      )}

      {pendingChangesCount > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          You have {pendingChangesCount} dish{pendingChangesCount !== 1 ? 'es' : ''} with pending changes.
          Changes will be visible to customers after publishing.
        </Alert>
      )}

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Available dishes: <strong>{availableDishesCount} / {maxDishes}</strong>
        </Typography>
      </Paper>
    </>
  );
}