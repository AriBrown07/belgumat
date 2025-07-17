import React from 'react';
import { Container } from "@mui/material";
import { Home } from './pages/Home/Home'
import { AppRoutes } from './routes/AppRoutes';

const App: React.FC = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>

        <AppRoutes />

      </Container>
    </>
  );
}

export { App };