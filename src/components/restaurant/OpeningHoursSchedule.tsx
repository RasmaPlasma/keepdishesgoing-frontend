import {
  Paper,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from '@mui/material';
import type { Restaurant, DayOfWeek } from '../../types/models';

interface OpeningHoursScheduleProps {
  restaurant: Restaurant;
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

export default function OpeningHoursSchedule({ restaurant }: OpeningHoursScheduleProps) {
  const formatTime = (time: string) => time;

  const isToday = (day: DayOfWeek) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    return today === day;
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Opening Hours Schedule
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        This is your regular weekly schedule. The restaurant automatically opens and closes 
        according to these hours unless manually overridden.
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Day</strong></TableCell>
              <TableCell><strong>Opening Time</strong></TableCell>
              <TableCell><strong>Closing Time</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {daysOfWeek.map((day) => {
              const schedule = restaurant.openingHours[day];
              const todayRow = isToday(day);
              
              return (
                <TableRow 
                  key={day}
                  sx={{ bgcolor: todayRow ? 'action.hover' : 'transparent' }}
                >
                  <TableCell>
                    {day.charAt(0) + day.slice(1).toLowerCase()}
                    {todayRow && (
                      <Chip label="Today" size="small" color="primary" sx={{ ml: 1 }} />
                    )}
                  </TableCell>
                  <TableCell>
                    {schedule ? formatTime(schedule.openTime) : '-'}
                  </TableCell>
                  <TableCell>
                    {schedule ? formatTime(schedule.closeTime) : '-'}
                  </TableCell>
                  <TableCell>
                    {schedule ? (
                      <Chip label="Open" color="success" size="small" />
                    ) : (
                      <Chip label="Closed" color="default" size="small" />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}