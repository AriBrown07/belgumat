import React from 'react';
import { Container } from "@mui/material";
import { AppRoutes } from './routes/AppRoutes';
import { SocialToggle } from './components/SocialToggle/SocialToggle';

const App: React.FC = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>

        <AppRoutes />
        <SocialToggle />
      </Container>
    </>
  );
}

export { App };