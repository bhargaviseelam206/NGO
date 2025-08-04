import { AppBar, Toolbar, Typography, Button, Slide, useScrollTrigger, Box } from '@mui/material';
import { useState, useEffect } from 'react';

const sections = [
  { label: 'Home', href: '#home' },
  { label: 'Volunteer', href: '#form' },
  { label: 'About', href: '#about' },
];

const Navbar = () => {
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      <AppBar position="sticky" sx={{ bgcolor: '#1a237e' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#fff' }}>
            NGO
          </Typography>

          <Box sx={{ display: 'flex', gap: 2 }}>
            {sections.map((section) => (
              <Button
                key={section.label}
                href={section.href}
                sx={{
                  color: '#fff',
                  fontWeight: 500,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: '#3949ab',
                    color: '#ffeb3b',
                    transition: '0.3s',
                  },
                }}
              >
                {section.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
    </Slide>
  );
};

export default Navbar;
