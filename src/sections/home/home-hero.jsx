import PropTypes from 'prop-types';
import { m, useScroll } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { useResponsive } from 'src/hooks/use-responsive';

import { HEADER } from 'src/layouts/config-layout';
import { bgBlur, bgGradient } from 'src/theme/css';

import { varFade, varSlide, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

const StyledRoot = styled('div')(({ theme }) => ({
  ...bgGradient({
    color: alpha('#111', theme.palette.mode === 'light' ? 0.4 : 0.4),
    imgUrl:
      theme.palette.mode === 'light'
        ? '/assets/images/family-dia.png'
        : '/assets/images/family-noche.png',
    // '/assets/images/main-bk.png',
  }),
  width: '100%',
  height: '100vh',
  position: 'relative',
  [theme.breakpoints.up('md')]: {
    top: 0,
    left: 0,
    position: 'fixed',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '20%', // Ajusta este valor según el tamaño del difuminado
    background: `linear-gradient(
      to bottom,
      ${alpha(theme.palette.background.default, 1)} 65%, 
      ${alpha(theme.palette.background.default, 0)} 100%
    )`,
    zIndex: 1,
  },
}));

const StyledWrapper = styled('div')(({ theme }) => ({
  height: '100%',
  overflow: 'hidden',
  position: 'relative',
  [theme.breakpoints.up('md')]: {
    marginTop: HEADER.H_DESKTOP_OFFSET,
  },
}));

const StyledEllipseTop = styled('div')(({ theme }) => ({
  top: -80,
  width: 480,
  right: -80,
  height: 480,
  borderRadius: '50%',
  position: 'absolute',
  filter: 'blur(100px)',
  WebkitFilter: 'blur(100px)',
  backgroundColor: alpha(theme.palette.primary.dark, 0.12),
}));

const StyledEllipseBottom = styled('div')(({ theme }) => ({
  height: 400,
  bottom: -200,
  left: '10%',
  right: '10%',
  borderRadius: '50%',
  position: 'absolute',
  filter: 'blur(100px)',
  WebkitFilter: 'blur(100px)',
  backgroundColor: alpha(theme.palette.primary.darker, 0.12),
}));

const StyledPolygon = styled('div')(({ opacity = 1, anchor = 'left', height, theme }) => ({
  ...bgBlur({
    opacity,
    color: theme.palette.background.default,
  }),
  zIndex: 9,
  bottom: 0,
  height,
  width: '50%',
  position: 'absolute',
  clipPath: 'polygon(0% 0%, 100% 100%, 0% 100%)',
  ...(anchor === 'left' && {
    left: 0,
    transform: 'scaleX(1)',
    ...(theme.direction === 'rtl' && {
      transform: 'scale(-1, 1)',
    }),
  }),
  ...(anchor === 'right' && {
    right: 0,
    transform: 'scaleX(-1)',
    ...(theme.direction === 'rtl' && {
      transform: 'scaleX(1)',
    }),
  }),
}));

// ----------------------------------------------------------------------

export default function HomeHero() {
  const mdUp = useResponsive('up', 'md'); // true si pantalla >= md

  const heroRef = useRef(null);

  const { scrollY } = useScroll();

  const [percent, setPercent] = useState(0);

  const getScroll = useCallback(() => {
    let heroHeight = 0;

    if (heroRef.current) {
      heroHeight = heroRef.current.offsetHeight;
    }

    scrollY.on('change', (scrollHeight) => {
      const scrollPercent = (scrollHeight * 100) / heroHeight;

      setPercent(Math.floor(scrollPercent));
    });
  }, [scrollY]);

  useEffect(() => {
    getScroll();
  }, [getScroll]);

  const hide = percent > 120;

  const renderPolygons = (
    <>
      <StyledPolygon height={mdUp ? 80 : 40} anchor="left" opacity={0.48} />
      <StyledPolygon height={mdUp ? 80 : 40} anchor="left" opacity={0.48} />
      <StyledPolygon height={mdUp ? 48 : 24} anchor="left" opacity={0.48} sx={{ zIndex: 10 }} />
      <StyledPolygon height={mdUp ? 24 : 12} anchor="left" sx={{ zIndex: 11 }} />

      <StyledPolygon height={mdUp ? 80 : 40} anchor="right" opacity={0.48} />
      <StyledPolygon height={mdUp ? 80 : 40} anchor="right" opacity={0.48} />
      <StyledPolygon height={mdUp ? 48 : 24} anchor="right" opacity={0.48} sx={{ zIndex: 10 }} />
      <StyledPolygon height={mdUp ? 24 : 14} anchor="right" sx={{ zIndex: 11 }} />
    </>
  );

  const renderEllipses = (
    <>
      {mdUp && <StyledEllipseTop />}
      <StyledEllipseBottom />
    </>
  );

  return (
    <>
      <StyledRoot
        ref={heroRef}
        sx={{
          ...(hide && {
            opacity: 0,
          }),
        }}
      >
        <StyledWrapper>{renderEllipses}</StyledWrapper>

        {/* Texto sobre la imagen */}
        <Box
          sx={{
            position: 'absolute',
            top: '25%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 2,
            color: 'white', // Asegúrate de que sea visible
            textAlign: 'center',
          }}
          component={MotionViewport}
        >
          <m.div variants={varFade().inRight}>
            <Typography variant="h3" sx={{ mt: 2, color: 'white', fontWeight: 100 }}>
              ADMINISTRAMOS
            </Typography>

            <Typography variant="h2" sx={{ mt: 2, color: '#BAA36B', fontWeight: 800 }}>
              TU CONDOMINIO
            </Typography>
          </m.div>
        </Box>
      </StyledRoot>

      {renderPolygons}

      <Box sx={{ height: { md: '100vh' } }} />
    </>
  );
}

function TextAnimate({ text, variants, sx, ...other }) {
  return (
    <Box
      component={m.div}
      sx={{
        color: 'black',
        typography: 'h2',
        overflow: 'hidden',
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      {text.split('').map((letter, index) => (
        <m.span key={index} variants={variants || varSlide().inDown}>
          {letter}
        </m.span>
      ))}
    </Box>
  );
}

TextAnimate.propTypes = {
  sx: PropTypes.object,
  text: PropTypes.string,
  variants: PropTypes.object,
};
