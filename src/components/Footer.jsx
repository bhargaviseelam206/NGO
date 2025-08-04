import { Box, Typography, Link, Grid, IconButton } from '@mui/material';
import { Facebook, Instagram, Twitter, YouTube } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#0d47a1', // deep blue
        color: 'white',
        pt: 6,
        pb: 3,
        mt: 10,
      }}
    >
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>About Us</Typography>
          <Typography variant="body2">
            We are a non-profit organization empowering communities through education,
            health care, and sustainability programs across India.
          </Typography>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>Quick Links</Typography>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link href="#home" color="inherit" underline="hover">Home</Link></li>
            <li><Link href="#about" color="inherit" underline="hover">About</Link></li>
            <li><Link href="#form" color="inherit" underline="hover">Volunteer</Link></li>
          </ul>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>Connect With Us</Typography>
          <Box>
            <IconButton href="https://facebook.com" target="_blank" sx={{ color: 'white' }}>
              <Facebook />
            </IconButton>
            <IconButton href="https://twitter.com" target="_blank" sx={{ color: 'white' }}>
              <Twitter />
            </IconButton>
            <IconButton href="https://instagram.com" target="_blank" sx={{ color: 'white' }}>
              <Instagram />
            </IconButton>
            <IconButton href="https://youtube.com" target="_blank" sx={{ color: 'white' }}>
              <YouTube />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      <Box textAlign="center" mt={5}>
        <Typography variant="body2" color="white">
          © {new Date().getFullYear()} NGO Foundation. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
