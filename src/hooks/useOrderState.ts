import { useState, useEffect } from 'react';
import { Chip } from '@mui/material';
import type { OrderState } from '../types/models';
import { createElement } from 'react';

export function useOrderState() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStateChip = (state: OrderState) => {
    const stateConfig: Record<OrderState, { label: string; color: 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info' }> = {
      PENDING_DECISION: { label: 'Pending Decision', color: 'warning' },
      ACCEPTED: { label: 'Accepted', color: 'primary' },
      REJECTED: { label: 'Rejected', color: 'error' },
      READY_FOR_PICKUP: { label: 'Ready for Pickup', color: 'success' },
      PICKED_UP: { label: 'Picked Up', color: 'info' },
      DELIVERED: { label: 'Delivered', color: 'success' },
      CANCELLED: { label: 'Auto Declined', color: 'error' },
    };

    const config = stateConfig[state];
    return createElement(Chip, { label: config.label, color: config.color, size: 'small' });
  };

  const getTimeRemaining = (deadline: string): { text: string; isUrgent: boolean } => {
    const deadlineDate = new Date(deadline + 'Z');
    const diffMs = deadlineDate.getTime() - currentTime.getTime();
    
    if (diffMs <= 0) {
      return { text: 'Expired', isUrgent: true };
    }

    const diffSeconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(diffSeconds / 60);
    const seconds = diffSeconds % 60;
    const isUrgent = diffSeconds <= 120;

    return {
      text: `${minutes}:${seconds.toString().padStart(2, '0')}`,
      isUrgent,
    };
  };

  return { getStateChip, getTimeRemaining };
}