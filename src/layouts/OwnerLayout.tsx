import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Tabs,
  Tab,
  Button,
  IconButton,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import LogoutIcon from '@mui/icons-material/Logout';
import { useThemeContext } from '../context/ThemeContext';
import SecurityContext from '../context/SecurityContext.ts'
import { useContext } from 'react';

export default function OwnerLayout() {
  const location = useLocation();
  const { mode, toggleColorMode } = useThemeContext();
  const { logout, loggedInUser } = useContext(SecurityContext)

  const getCurrentTab = () => {
    if (location.pathname === '/owner') return 0;
    if (location.pathname.includes('/restaurant')) return 1;
    if (location.pathname.includes('/dishes')) return 2;
    if (location.pathname.includes('/orders')) return 3;
    return 0;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            color="inherit"
            component={RouterLink}
            to="/"
            edge="start"
            sx={{ mr: 2 }}
          >
            <HomeIcon />
          </IconButton>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Owner Dashboard
          </Typography>

          <Typography variant="body2" sx={{ mr: 2 }}>
            {loggedInUser?.name}
          </Typography>

          <IconButton onClick={toggleColorMode} color="inherit" sx={{ mr: 1 }}>
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>

          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={logout}
          >
            Logout
          </Button>
        </Toolbar>

        <Tabs value={getCurrentTab()} textColor="inherit" indicatorColor="secondary">
          <Tab label="Dashboard" component={RouterLink} to="/owner" />
          <Tab label="Restaurant" component={RouterLink} to="/owner/restaurant" />
          <Tab label="Dishes" component={RouterLink} to="/owner/dishes" />
          <Tab label="Orders" component={RouterLink} to="/owner/orders" />
        </Tabs>
      </AppBar>

      <Container component="main" sx={{ flex: 1, py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}