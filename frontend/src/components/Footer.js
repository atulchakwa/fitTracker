import React from 'react';
import { Link } from "react-router-dom";
import { Box, Container, Typography, Stack, IconButton } from '@mui/material';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  LinkedIn,
  FitnessCenter,
  Restaurant,
  Calculate,
  SportsGymnastics
} from '@mui/icons-material';
import Logo from './Logo';

const Footer = () => {
  const footerLinks = [
    { label: "About", path: "/pages/about", icon: <FitnessCenter /> },
    { label: "Features", path: "/pages/features", icon: <SportsGymnastics /> },
    { label: "Workouts", path: "/pages/workouts", icon: <FitnessCenter /> },
    { label: "Nutrition", path: "/pages/nutrition-checker", icon: <Restaurant /> },
    { label: "BMR Calculator", path: "/pages/bmr-calculator", icon: <Calculate /> },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: "#", label: "Facebook" },
    { icon: <Twitter />, href: "#", label: "Twitter" },
    { icon: <Instagram />, href: "#", label: "Instagram" },
    { icon: <LinkedIn />, href: "#", label: "LinkedIn" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderTop: '1px solid rgba(99, 102, 241, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.02) 0%, rgba(139, 92, 246, 0.02) 100%)',
          zIndex: 1,
        }
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: 6 }}>
        <Stack spacing={4}>
          {/* Main Footer Content */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
              gap: 4,
              alignItems: 'start'
            }}
          >
            {/* Brand Section */}
            <Box>
              <Box sx={{ mb: 3 }}>
                <Logo size="large" color="inherit" />
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: '#64748b',
                  lineHeight: 1.7,
                  maxWidth: '400px',
                  mb: 3
                }}
              >
                Your comprehensive fitness companion for tracking workouts, monitoring nutrition, 
                and achieving your health goals with cutting-edge technology.
              </Typography>
              <Stack direction="row" spacing={1}>
                {socialLinks.map((social, index) => (
                  <IconButton
                    key={index}
                    href={social.href}
                    sx={{
                      color: '#64748b',
                      backgroundColor: 'rgba(99, 102, 241, 0.05)',
                      border: '1px solid rgba(99, 102, 241, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderColor: 'rgba(99, 102, 241, 0.2)',
                        transform: 'translateY(-2px)',
                      }
                    }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>
            </Box>

            {/* Quick Links */}
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#1e293b',
                  fontWeight: 600,
                  mb: 3,
                  fontSize: '18px'
                }}
              >
                Quick Links
              </Typography>
              <Stack spacing={2}>
                {footerLinks.map((link, index) => (
                  <Box
                    key={index}
                    component={Link}
                    to={link.path}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      color: '#64748b',
                      textDecoration: 'none',
                      fontWeight: 500,
                      transition: 'all 0.3s ease',
                      borderRadius: 2,
                      p: 1,
                      '&:hover': {
                        color: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.05)',
                        transform: 'translateX(4px)',
                      }
                    }}
                  >
                    <Box sx={{ 
                      color: 'inherit',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '20px'
                    }}>
                      {link.icon}
                    </Box>
                    {link.label}
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Contact Info */}
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#1e293b',
                  fontWeight: 600,
                  mb: 3,
                  fontSize: '18px'
                }}
              >
                Get Started
              </Typography>
              <Stack spacing={2}>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#64748b',
                    lineHeight: 1.6
                  }}
                >
                  Ready to transform your fitness journey? Join thousands of users who are already achieving their goals.
                </Typography>
                <Box
                  component={Link}
                  to="/pages/register"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: 3,
                    py: 1.5,
                    backgroundColor: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: 2,
                    fontWeight: 600,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)',
                    }
                  }}
                >
                  Start Your Journey
                </Box>
              </Stack>
            </Box>
          </Box>

          {/* Bottom Bar */}
          <Box
            sx={{
              borderTop: '1px solid rgba(99, 102, 241, 0.1)',
              pt: 4,
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: '#94a3b8',
                fontSize: '14px'
              }}
            >
              © 2024 FitTracker. All Rights Reserved.
            </Typography>
            <Stack direction="row" spacing={3}>
              <Typography
                variant="body2"
                sx={{
                  color: '#94a3b8',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5
                }}
              >
                Built with ❤️ for fitness enthusiasts
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
