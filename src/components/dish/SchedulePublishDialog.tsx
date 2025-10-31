import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
} from '@mui/material';

interface SchedulePublishDialogProps {
  open: boolean;
  dishCount: number;
  scheduledDateTime: string;
  isLoading: boolean;
  error: boolean;
  onClose: () => void;
  onDateTimeChange: (value: string) => void;
  onConfirm: () => void;
}

export default function SchedulePublishDialog({
  open,
  dishCount,
  scheduledDateTime,
  isLoading,
  error,
  onClose,
  onDateTimeChange,
  onConfirm,
}: SchedulePublishDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Schedule Dish Publishing</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" paragraph>
            Schedule when pending changes for {dishCount} dish{dishCount !== 1 ? 'es' : ''} should be published.
          </Typography>
          
          <TextField
            label="Scheduled Date & Time"
            type="datetime-local"
            fullWidth
            value={scheduledDateTime}
            onChange={(e) => onDateTimeChange(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{
              min: new Date().toISOString().slice(0, 16),
            }}
          />

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Failed to schedule publishing. Please try again.
            </Alert>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>
        <Button 
          onClick={onConfirm}
          variant="contained"
          disabled={isLoading || !scheduledDateTime}
        >
          Schedule
        </Button>
      </DialogActions>
    </Dialog>
  );
}