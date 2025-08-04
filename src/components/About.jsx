import { Box, Typography, Grow, List, ListItem, Grid, Divider } from '@mui/material';
import { useEffect, useState } from 'react';

const About = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <Grow in={visible} timeout={1000}>
      <Box
        id="about"
        sx={{
          px: { xs: 2, md: 6 },
          py: 6,
          bgcolor: '#fefefe',
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: 'bold', color: '#2e7d32', textAlign: 'center' }}
        >
          About Us
        </Typography>

        <Typography variant="body1" sx={{ color: '#444', mb: 3, textAlign: 'center' }}>
          Our NGO is committed to uplifting underserved communities through education,
          healthcare, and empowerment programs. We believe in collective effort to
          bring long-lasting change.
        </Typography>

        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <img
              src="/assets/team.jpg"
              alt="Our Team"
              style={{
                width: '100%',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              }}
            />
            <Typography variant="subtitle1" sx={{ mt: 1, textAlign: 'center' }}>Our Team in Action</Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <img
              src="/assets/donation.jpeg"
              alt="Donations"
              style={{
                width: '100%',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              }}
            />
            <Typography variant="subtitle1" sx={{ mt: 1, textAlign: 'center' }}>Donation Drives</Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <img
              src="/assets/helping.jpeg"
              alt="Helping Hands"
              style={{
                width: '100%',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              }}
            />
            <Typography variant="subtitle1" sx={{ mt: 1, textAlign: 'center' }}>Helping the Needy</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1b5e20', mb: 1 }}>
              Our Journey
            </Typography>
            <Typography variant="body2" sx={{ color: '#555' }}>
              Founded in 2015, we started with a small team passionate about education
              and grew into a nationally recognized NGO impacting over 20,000+ lives.
              We organize health camps, scholarship programs, and run food distribution during crises.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1b5e20', mb: 1 }}>
              Quick Facts
            </Typography>
            <List sx={{ color: '#444', fontSize: '1.1rem' }}>
              <ListItem disablePadding>📌 Founded: 2015</ListItem>
              <ListItem disablePadding>📍 Location: India</ListItem>
              <ListItem disablePadding>🌐 Reach: 20,000+ lives impacted</ListItem>
              <ListItem disablePadding>❤️ 5,000+ volunteers joined</ListItem>
              <ListItem disablePadding>🍱 100k+ meals distributed</ListItem>
              <ListItem disablePadding>🏫 80+ kids enrolled in school</ListItem>
            </List>
          </Grid>
        </Grid>
      </Box>
    </Grow>
  );
};

export default About;
