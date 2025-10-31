import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';

interface RejectOrderDialogProps {
  open: boolean;
  rejectionReason: string;
  isLoading: boolean;
  hasError: boolean;
  onClose: () => void;
  onReasonChange: (reason: string) => void;
  onConfirm: () => void;
}

export default function RejectOrderDialog({
  open,
  rejectionReason,
  isLoading,
  hasError,
  onClose,
  onReasonChange,
  onConfirm,
}: RejectOrderDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Reject Order</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" paragraph>
          Please provide a reason for rejecting this order. The customer will be notified.
        </Typography>
        <TextField
          autoFocus
          fullWidth
          multiline
          rows={3}
          label="Rejection Reason"
          value={rejectionReason}
          onChange={(e) => onReasonChange(e.target.value)}
          error={rejectionReason.trim() === '' && hasError}
          helperText={
            rejectionReason.trim() === '' && hasError
              ? 'Reason is required'
              : ''
          }
        />
        {hasError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Failed to reject order. Please try again.
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          color="error"
          variant="contained"
          disabled={!rejectionReason.trim() || isLoading}
        >
          {isLoading ? <CircularProgress size={24} /> : 'Reject Order'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}