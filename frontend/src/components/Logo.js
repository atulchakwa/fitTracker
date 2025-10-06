import React from 'react';
import { Box, Typography } from '@mui/material';

const Logo = ({ size = 'medium', color = 'inherit' }) => {
  const getSize = () => {
    switch (size) {
      case 'small':
        return { fontSize: '18px', fontWeight: 600 };
      case 'large':
        return { fontSize: '32px', fontWeight: 700 };
      default:
        return { fontSize: '24px', fontWeight: 700 };
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        cursor: 'pointer',
      }}
    >
      <Box
        sx={{
          width: size === 'small' ? '24px' : size === 'large' ? '40px' : '32px',
          height: size === 'small' ? '24px' : size === 'large' ? '40px' : '32px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: size === 'small' ? '12px' : size === 'large' ? '20px' : '16px',
        }}
      >
        FT
      </Box>
      <Typography
        sx={{
          ...getSize(),
          color: color,
          background: color === 'inherit' ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : 'none',
          backgroundClip: color === 'inherit' ? 'text' : 'none',
          WebkitBackgroundClip: color === 'inherit' ? 'text' : 'none',
          WebkitTextFillColor: color === 'inherit' ? 'transparent' : 'inherit',
        }}
      >
        FitTracker
      </Typography>
    </Box>
  );
};

export default Logo;

