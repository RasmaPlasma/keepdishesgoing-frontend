import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import PublishIcon from '@mui/icons-material/Publish';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import InventoryIcon from '@mui/icons-material/Inventory';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import type { Dish, DishState } from '../../types/models';

interface DishCardProps {
  dish: Dish;
  canAddMore: boolean;
  onEdit: (dishId: string) => void;
  onPublish: (dishId: string) => void;
  onUnpublish: (dishId: string) => void;
  onMarkOutOfStock: (dishId: string) => void;
  onMarkInStock: (dishId: string) => void;
  isPublishing: boolean;
  isUnpublishing: boolean;
  isMarkingStock: boolean;
}

function getStateChip(state: DishState) {
  switch (state) {
    case 'PUBLISHED':
      return <Chip label="Published" color="success" size="small" />;
    case 'OUT_OF_STOCK':
      return <Chip label="Out of Stock" color="warning" size="small" />;
    case 'UNPUBLISHED':
      return <Chip label="Unpublished" color="default" size="small" />;
    case 'DRAFT':
      return <Chip label="Draft" color="info" size="small" />;
  }
}

export default function DishCard({
  dish,
  canAddMore,
  onEdit,
  onPublish,
  onUnpublish,
  onMarkOutOfStock,
  onMarkInStock,
  isPublishing,
  isUnpublishing,
  isMarkingStock,
}: DishCardProps) {
  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={dish.published?.pictureUrl || dish.draft.pictureUrl || 'https://via.placeholder.com/400x200'}
        alt={dish.published?.name || dish.draft.name}
      />
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="h6" sx={{ flex: 1 }}>
            {dish.published?.name || dish.draft.name}
          </Typography>
          {getStateChip(dish.state)}
        </Box>

        {dish.hasPendingChanges && (
          <Chip 
            label="Has Changes" 
            color="info" 
            size="small" 
            sx={{ mb: 1 }}
          />
        )}

        <Typography variant="body2" color="text.secondary" paragraph>
          {(dish.published?.description || dish.draft.description).substring(0, 100)}
          {(dish.published?.description || dish.draft.description).length > 100 ? '...' : ''}
        </Typography>

        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
          <Chip 
            label={dish.published?.type || dish.draft.type} 
            size="small" 
            variant="outlined" 
          />
          <Chip 
            label={`€${(dish.published?.price || dish.draft.price).toFixed(2)}`} 
            size="small" 
            color="primary" 
          />
        </Box>

        {dish.hasPendingChanges && (
          <Box sx={{ mb: 2, p: 1, bgcolor: 'info.light', borderRadius: 1 }}>
            <Typography variant="caption" color="info.dark" sx={{ display: 'block', fontWeight: 'bold' }}>
              Draft Changes:
            </Typography>
            <Typography variant="caption" color="info.dark">
              {dish.draft.name} - €{dish.draft.price.toFixed(2)}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => onEdit(dish.dishId)}
            title="Edit"
          >
            <EditIcon />
          </IconButton>

          {(dish.state === 'DRAFT' || dish.state === 'UNPUBLISHED') && (
            <IconButton
              size="small"
              color="success"
              onClick={() => onPublish(dish.dishId)}
              disabled={isPublishing || !canAddMore}
              title="Publish"
            >
              <PublishIcon />
            </IconButton>
          )}

          {dish.state === 'PUBLISHED' && (
            <>
              <IconButton
                size="small"
                color="warning"
                onClick={() => onUnpublish(dish.dishId)}
                disabled={isUnpublishing}
                title="Unpublish"
              >
                <UnpublishedIcon />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => onMarkOutOfStock(dish.dishId)}
                disabled={isMarkingStock}
                title="Mark Out of Stock"
              >
                <InventoryIcon />
              </IconButton>
            </>
          )}

          {dish.state === 'OUT_OF_STOCK' && (
            <>
              <IconButton
                size="small"
                color="success"
                onClick={() => onMarkInStock(dish.dishId)}
                disabled={isMarkingStock}
                title="Mark In Stock"
              >
                <CheckCircleIcon />
              </IconButton>
              <IconButton
                size="small"
                color="warning"
                onClick={() => onUnpublish(dish.dishId)}
                disabled={isUnpublishing}
                title="Unpublish"
              >
                <UnpublishedIcon />
              </IconButton>
            </>
          )}

          {dish.hasPendingChanges && dish.state !== 'DRAFT' && (
            <IconButton
              size="small"
              color="info"
              onClick={() => onPublish(dish.dishId)}
              disabled={isPublishing}
              title="Publish Changes"
            >
              <PublishIcon />
            </IconButton>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}