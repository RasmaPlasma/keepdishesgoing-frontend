import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Typography,
  Paper,
  Button,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { restaurantService } from '../../services/restaurantService';
import type { Cuisine, DayOfWeek } from '../../types/models';
import OpeningHoursForm from '../../components/forms/OpeningHoursForm';
import CreateRestaurantBasicInfo from '../../components/restaurant/CreateRestaurantBasicInfo';
import CreateRestaurantAddress from '../../components/restaurant/CreateRestaurantAddress';
import SecurityContext from '../../context/SecurityContext';
import { useGeolocation } from '../../hooks/useGeolocation';
import { basicInfoSchema, addressSchema, type BasicInfoFormData, type AddressFormData } from '../../schemas/restaurantSchemas';

const steps = ['Basic Information', 'Address', 'Opening Hours'];

export default function CreateRestaurantPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { loggedInUser } = useContext(SecurityContext);
  const [activeStep, setActiveStep] = useState(0);
  const { coordinates, error: locationError, getLocation } = useGeolocation();
  
  const [basicInfo, setBasicInfo] = useState<BasicInfoFormData | null>(null);
  const [addressInfo, setAddressInfo] = useState<AddressFormData | null>(null);
  const [openingHours, setOpeningHours] = useState<Record<DayOfWeek, { openTime: string; closeTime: string } | null>>({
    MONDAY: null,
    TUESDAY: null,
    WEDNESDAY: null,
    THURSDAY: null,
    FRIDAY: null,
    SATURDAY: null,
    SUNDAY: null,
  });

  const {
    control: basicControl,
    handleSubmit: handleBasicSubmit,
    formState: { errors: basicErrors },
  } = useForm<BasicInfoFormData>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: {
      name: '',
      cuisine: '',
      contactEmail: '',
      pictureUrl: '',
      defaultPreparationTimeMinutes: 30,
    },
  });

  const {
    control: addressControl,
    handleSubmit: handleAddressSubmit,
    formState: { errors: addressErrors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      street: '',
      number: '',
      postalCode: '',
      city: '',
      country: 'Belgium',
    },
  });

  const createRestaurantMutation = useMutation({
    mutationFn: restaurantService.createRestaurant,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant', 'owner'] });
      navigate('/owner');
    },
  });

  const onBasicInfoSubmit = (data: BasicInfoFormData) => {
    setBasicInfo(data);
    setActiveStep(1);
  };

  const onAddressSubmit = (data: AddressFormData) => {
    setAddressInfo(data);
    setActiveStep(2);
  };

  const handleFinalSubmit = () => {
    if (!basicInfo || !addressInfo || !coordinates || !loggedInUser) {
      return;
    }

    const validOpeningHours = Object.entries(openingHours).reduce((acc, [day, hours]) => {
      if (hours && hours.openTime && hours.closeTime) {
        acc[day] = hours;
      }
      return acc;
    }, {} as Record<string, { openTime: string; closeTime: string }>);

    createRestaurantMutation.mutate({
      ownerIdString: loggedInUser.id,
      name: basicInfo.name,
      street: addressInfo.street,
      number: addressInfo.number,
      postalCode: addressInfo.postalCode,
      city: addressInfo.city,
      country: addressInfo.country,
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      contactEmail: basicInfo.contactEmail,
      pictureUrls: basicInfo.pictureUrl ? [basicInfo.pictureUrl] : ['https://via.placeholder.com/400x200'],
      cuisine: basicInfo.cuisine as Cuisine,
      defaultPreparationTimeMinutes: basicInfo.defaultPreparationTimeMinutes,
      openingHours: validOpeningHours,
    });
  };

  if (!loggedInUser) {
    return <Alert severity="error">You must be logged in to create a restaurant</Alert>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Create Your Restaurant
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && (
          <form onSubmit={handleBasicSubmit(onBasicInfoSubmit)}>
            <CreateRestaurantBasicInfo control={basicControl} errors={basicErrors} />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="contained" type="submit">
                Next
              </Button>
            </Box>
          </form>
        )}

        {activeStep === 1 && (
          <form onSubmit={handleAddressSubmit(onAddressSubmit)}>
            <CreateRestaurantAddress
              control={addressControl}
              errors={addressErrors}
              coordinates={coordinates}
              locationError={locationError}
              onGetLocation={getLocation}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button onClick={() => setActiveStep(0)}>Back</Button>
              <Button variant="contained" type="submit" disabled={!coordinates}>
                Next
              </Button>
            </Box>
          </form>
        )}

        {activeStep === 2 && (
          <Box>
            <OpeningHoursForm value={openingHours} onChange={setOpeningHours} />

            {createRestaurantMutation.isError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                Failed to create restaurant: {createRestaurantMutation.error?.message || 'Please try again'}
              </Alert>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button onClick={() => setActiveStep(1)}>Back</Button>
              <Button
                variant="contained"
                onClick={handleFinalSubmit}
                disabled={createRestaurantMutation.isPending}
              >
                {createRestaurantMutation.isPending ? (
                  <CircularProgress size={24} />
                ) : (
                  'Create Restaurant'
                )}
              </Button>
            </Box>
          </Box>
        )}
      </Paper>
    </Box>
  );
}