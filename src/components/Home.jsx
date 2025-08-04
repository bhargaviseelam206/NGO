import { Box, Typography, Zoom } from '@mui/material';
import { useEffect, useState } from 'react';

const Home = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

  return (
    <Zoom in={visible} timeout={1000}>
      <Box
        id="home"
        sx={{
          py: 10,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #d0f0fd, #ffffff)',
          color: '#1b5e20',
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: '#004d40',
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
          }}
        >
          Welcome to Our NGO
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: '#00695c',
            fontSize: '1.25rem',
            maxWidth: 600,
            mx: 'auto',
          }}
        >
          We’re on a mission to make the world better. Join us!
        </Typography>
      </Box>
    </Zoom>
  );
};

export default Home;
