import {Box, Button, Container, Typography, Stack} from '@mui/material';
import {useNavigate} from 'react-router-dom';
import {useContext} from 'react';
import SecurityContext from '../context/SecurityContext';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import StorefrontIcon from '@mui/icons-material/Storefront';

export default function LandingPage() {
    const navigate = useNavigate();
    const {login, isAuthenticated} = useContext(SecurityContext);

    const handleOwnerClick = () => {
        if (isAuthenticated()) {
            navigate('/owner');
        } else {
            login();
        }
    };

    return (
        <Container maxWidth="md">
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                minHeight="100vh"
                gap={4}
            >
                <Typography variant="h2" component="h1" gutterBottom align="center">
                    Keep Dishes Going
                </Typography>
                <Typography variant="h2" component="h1" gutterBottom align="center">
                    Food Delivery Platform
                </Typography>

                <Typography variant="h5" color="text.secondary" align="center">
                    Welcome! Choose how you want to continue:
                </Typography>

                <Stack direction={{xs: 'column', sm: 'row'}} spacing={3} width="100%">
                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<RestaurantIcon/>}
                        onClick={() => navigate('/customer')}
                        sx={{flex: 1, py: 3}}
                    >
                        Continue as Customer
                    </Button>

                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<StorefrontIcon/>}
                        onClick={handleOwnerClick}
                        sx={{flex: 1, py: 3}}
                    >
                        Continue as Owner
                    </Button>
                </Stack>
            </Box>
        </Container>
    );
}