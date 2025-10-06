import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { Box, Stack, Typography, Button } from '@mui/material';
import HeroBannerImage from '../assets/images/banner.png';
import Logo from './Logo';

const HeroBanner = () => {
  return (
    <Box
      sx={{
        mt: { lg: '20px', xs: '80px' },
        ml: { sm: '50px' },
        display: 'flex',
        alignItems: 'center',
        flexDirection: { lg: 'row', xs: 'column' },
        minHeight: '80vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderRadius: { lg: '24px', xs: '16px' },
        p: { lg: '60px', xs: '30px' },
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
          zIndex: 1,
        }
      }}
    >
      <Box 
        flex="1" 
        sx={{ 
          zIndex: 2, 
          position: 'relative',
          pr: { lg: 4, xs: 0 }
        }}
      >
        <Box sx={{ mb: 2 }}>
          <Logo size="large" color="inherit" />
        </Box>
        <Typography 
          fontWeight={700} 
          sx={{ 
            fontSize: { lg: '56px', xs: '36px' },
            lineHeight: 1.2,
            color: '#1e293b',
            mb: 3,
            background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Transform Your <br /> Fitness Journey <br /> Today
        </Typography>
        <Typography 
          sx={{ 
            fontSize: { lg: '20px', xs: '16px' },
            color: '#64748b',
            mb: 4,
            lineHeight: 1.6,
            maxWidth: '500px'
          }}
        >
          Track workouts, monitor nutrition, calculate BMR, and achieve your health goals with our comprehensive fitness platform.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button 
            variant="contained" 
            component={Link}
            to="../pages/features"
            sx={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: 3,
              px: 4,
              py: 2,
              fontSize: '16px',
              fontWeight: 600,
              boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: '0 12px 35px rgba(99, 102, 241, 0.4)',
              }
            }}
          >
            Explore Features
          </Button>
          <Button 
            variant="outlined" 
            component={Link}
            to="../pages/register"
            sx={{
              borderColor: '#6366f1',
              color: '#6366f1',
              borderRadius: 3,
              px: 4,
              py: 2,
              fontSize: '16px',
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#6366f1',
                color: 'white',
                transform: 'translateY(-3px)',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)',
              }
            }}
          >
            Get Started
          </Button>
        </Stack>
      </Box>
      <Box 
        flex="1" 
        sx={{ 
          zIndex: 2, 
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Box
          sx={{
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              right: '-20px',
              bottom: '-20px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: '24px',
              opacity: 0.1,
              zIndex: -1,
            }
          }}
        >
          <img
            src={HeroBannerImage}
            alt="banner"
            style={{ 
              maxWidth: '100%',
              height: 'auto',
              borderRadius: '16px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default HeroBanner;
