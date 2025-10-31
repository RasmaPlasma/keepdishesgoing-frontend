import {
  Box,
  Typography,
  Grid,
  TextField,
  Switch,
  FormControlLabel,
  Paper,
} from '@mui/material';
import type { DayOfWeek } from '../../types/models';

interface OpeningHoursFormProps {
  value: Record<DayOfWeek, { openTime: string; closeTime: string } | null>;
  onChange: (value: Record<DayOfWeek, { openTime: string; closeTime: string } | null>) => void;
}

const daysOfWeek: DayOfWeek[] = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

export default function OpeningHoursForm({ value, onChange }: OpeningHoursFormProps) {
  const handleDayToggle = (day: DayOfWeek, enabled: boolean) => {
    onChange({
      ...value,
      [day]: enabled ? { openTime: '09:00', closeTime: '17:00' } : null,
    });
  };

  const handleTimeChange = (
    day: DayOfWeek,
    field: 'openTime' | 'closeTime',
    time: string
  ) => {
    const currentDay = value[day];
    if (!currentDay) return;

    onChange({
      ...value,
      [day]: {
        ...currentDay,
        [field]: time,
      },
    });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Opening Hours
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Set the opening hours for each day. Leave unchecked for closed days.
      </Typography>

      <Grid container spacing={2}>
        {daysOfWeek.map((day) => {
          const isOpen = value[day] !== null;
          const hours = value[day];

          return (
            <Grid item xs={12} key={day}>
              <Paper sx={{ p: 2 }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={3}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={isOpen}
                          onChange={(e) => handleDayToggle(day, e.target.checked)}
                        />
                      }
                      label={day.charAt(0) + day.slice(1).toLowerCase()}
                    />
                  </Grid>

                  {isOpen && hours && (
                    <>
                      <Grid item xs={6} sm={4}>
                        <TextField
                          label="Open Time"
                          type="time"
                          value={hours.openTime}
                          onChange={(e) => handleTimeChange(day, 'openTime', e.target.value)}
                          fullWidth
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>

                      <Grid item xs={6} sm={4}>
                        <TextField
                          label="Close Time"
                          type="time"
                          value={hours.closeTime}
                          onChange={(e) => handleTimeChange(day, 'closeTime', e.target.value)}
                          fullWidth
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                    </>
                  )}

                  {!isOpen && (
                    <Grid item xs={12} sm={8}>
                      <Typography variant="body2" color="text.secondary">
                        Closed
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}