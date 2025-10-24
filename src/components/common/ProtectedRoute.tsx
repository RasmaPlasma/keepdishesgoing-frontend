import {type PropsWithChildren, useContext, useEffect} from 'react'
import SecurityContext from '../../context/SecurityContext.ts'
import { Box, CircularProgress } from '@mui/material';

export default function ProtectedRoute({ children }: PropsWithChildren) {
  const {isInitialised, isAuthenticated, login} = useContext(SecurityContext)

  useEffect(() => {
    if (isInitialised && !isAuthenticated) {
      login();
    }
  }, [isAuthenticated, login])

  if (!isInitialised) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}