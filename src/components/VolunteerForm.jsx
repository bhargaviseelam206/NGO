import {
  Box,
  TextField,
  Typography,
  Button,
  Fade,
  Paper
} from '@mui/material';
import { useState, useEffect } from 'react';

const VolunteerForm = () => {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
  });

  useEffect(() => {
    setVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // You can add form processing logic or API calls here
  };

  return (
    <Fade in={visible} timeout={1000}>
      <Paper
        elevation={4}
        id="form"
        sx={{
          maxWidth: 600,
          mx: 'auto',
          my: 6,
          p: 4,
          borderRadius: 3,
          bgcolor: '#fffbe6',
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ textAlign: 'center', fontWeight: 'bold', color: '#d32f2f' }}
        >
          Volunteer With Us
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            variant="outlined"
            margin="normal"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            variant="outlined"
            margin="normal"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Why do you want to volunteer?"
            name="reason"
            multiline
            rows={3}
            variant="outlined"
            margin="normal"
            required
            value={formData.reason}
            onChange={handleChange}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: '#1976d2',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </Fade>
  );
};

export default VolunteerForm;
