import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ReferenceDot } from 'recharts';
import { Paper, Box, Typography, Chip, Alert } from '@mui/material';
import type { PriceRangeEvolutionPoint, PriceRange } from '../../types/models';
import { format } from 'date-fns';

const PRICE_RANGE_COLORS: Record<PriceRange, string> = {
  CHEAP: '#4caf50',
  REGULAR: '#2196f3',
  EXPENSIVE: '#ff9800',
  PREMIUM: '#9c27b0',
};

interface PriceEvolutionChartProps {
  data: PriceRangeEvolutionPoint[];
}

export default function PriceEvolutionChart({ data }: PriceEvolutionChartProps) {
  if (!data.length) {
    return (
      <Alert severity="info">
        No price history data available for this restaurant yet.
      </Alert>
    );
  }

  const sortedData = [...data].sort((a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime());

  const currentRange = sortedData[sortedData.length - 1];
  const previousRange = sortedData.length > 1 ? sortedData[sortedData.length - 2] : null;
  const hasChangedRange = previousRange && previousRange.priceRange !== currentRange.priceRange;

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Price Range Evolution</Typography>
        <Chip 
          label={`Current: ${currentRange.priceRangeSymbol}`}
          sx={{ 
            bgcolor: PRICE_RANGE_COLORS[currentRange.priceRange],
            color: 'white',
            fontWeight: 'bold',
          }}
        />
      </Box>

      {hasChangedRange && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Price range changed from {previousRange.priceRangeSymbol} to {currentRange.priceRangeSymbol}
        </Alert>
      )}

      <Typography variant="body2" color="text.secondary" gutterBottom>
        Average menu price over time (adjusted for current price criteria)
      </Typography>

      <Box sx={{ width: '100%', height: 300, mb: 2 }}>
        <ResponsiveContainer>
          <LineChart data={sortedData}>
            <XAxis 
              dataKey="recordedAt"
              tickFormatter={date => format(new Date(date), 'dd/MM/yyyy')}
              minTickGap={20}
            />
            <YAxis 
              dataKey="averageMenuPrice"
              tickFormatter={v => `€${v}`}
            />
            <Tooltip 
              labelFormatter={date => format(new Date(date), 'dd/MM/yyyy')}
              formatter={(value: number, name: string, props: any) => [`€${value}`, 'Avg. Price']}
            />
            <Line 
              type="monotone"
              dataKey="averageMenuPrice"
              stroke={PRICE_RANGE_COLORS[currentRange.priceRange]}
              strokeWidth={3}
              dot={({ payload }) => (
                <ReferenceDot
                  x={payload.recordedAt}
                  y={payload.averageMenuPrice}
                  r={6}
                  fill={PRICE_RANGE_COLORS[payload.priceRange]}
                  stroke="#fff"
                  strokeWidth={2}
                />
              )}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
        {(['CHEAP', 'REGULAR', 'EXPENSIVE', 'PREMIUM'] as PriceRange[]).map(range => (
          <Box key={range} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                bgcolor: PRICE_RANGE_COLORS[range],
              }}
            />
            <Typography variant="caption">
              {range.charAt(0) + range.slice(1).toLowerCase()}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}