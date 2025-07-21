import React from 'react';
import { Container } from "@mui/material";
import { AppRoutes } from './routes/AppRoutes';
import { SocialToggle } from './components/SocialToggle/SocialToggle';
import { Footer } from './components/Footer/Footer';

const App: React.FC = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>

        <AppRoutes />
        <SocialToggle />
        <Footer />
      </Container>
    </>
  );
}

export { App };