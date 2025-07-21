import React from 'react';
import { Container } from "@mui/material";
import { AppRoutes } from './routes/AppRoutes';
import { SocialToggle } from './components/SocialToggle/SocialToggle';
import { Footer } from './components/Footer/Footer';
import { Navbar } from './components/Navbar/Navbar';

const App: React.FC = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>
        <Navbar />
        <AppRoutes />
        <SocialToggle />
        <Footer />
      </Container>
    </>
  );
}

export { App };