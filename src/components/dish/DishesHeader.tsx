import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PublishIcon from '@mui/icons-material/Publish';
import ScheduleIcon from '@mui/icons-material/Schedule';

interface DishesHeaderProps {
  pendingChangesCount: number;
  canAddMore: boolean;
  onAddDish: () => void;
  onScheduleChanges: () => void;
  onPublishAll: () => void;
  isPublishing: boolean;
  isScheduling: boolean;
}

export default function DishesHeader({
  pendingChangesCount,
  canAddMore,
  onAddDish,
  onScheduleChanges,
  onPublishAll,
  isPublishing,
  isScheduling,
}: DishesHeaderProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      <Typography variant="h4">
        Manage Dishes
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        {pendingChangesCount > 0 && (
          <>
            <Button
              variant="outlined"
              color="primary"
              startIcon={<ScheduleIcon />}
              onClick={onScheduleChanges}
              disabled={isScheduling}
            >
              Schedule Changes
            </Button>
            <Button
              variant="contained"
              color="success"
              startIcon={<PublishIcon />}
              onClick={onPublishAll}
              disabled={isPublishing}
            >
              Publish All Changes
            </Button>
          </>
        )}
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddDish}
          disabled={!canAddMore}
        >
          Add Dish
        </Button>
      </Box>
    </Box>
  );
}