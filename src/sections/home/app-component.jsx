import React from 'react';
import { m } from 'framer-motion';

import { Box, Button, useTheme, CardMedia, Typography } from '@mui/material';

import { varFade, MotionViewport } from 'src/components/animate';

import './style.css';

function AppComponent() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        position: 'relative',
        textAlign: 'center',
      }}
      component={MotionViewport}
    >
      <Box mb={5} />
      {/* Título centrado */}
      <m.div variants={varFade().in}>
        <Typography variant="h3" sx={{ fontWeight: 300 }}>
          ¿Conoces ya nuestra APP?
        </Typography>
      </m.div>
      <Typography variant="h3">
        <span style={{ color: '#BAA36B', fontWeight: 800 }}>¡DESCÁRGALA!</span>
      </Typography>
      <Box mb={10} />

      <Box display="flex" justifyContent="center" alignItems="center" gap={2}>
        <Button
          className="playstore-button"
          href="https://play.google.com/store/apps/details?id=com.gph.mantto&pcampaignid=web_share"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            backgroundColor: 'rgb(15, 15, 15)',
            transition: 'background-color 0.3s ease',
            padding: '10px 24px',
            '&:hover': {
              backgroundColor: 'rgb(255, 255, 255)',
            },
          }}
        >
          <svg viewBox="30 336.7 120.9 129.2" className="w-5 sm:w-7">
            <path
              d="M119.2,421.2c15.3-8.4,27-14.8,28-15.3c3.2-1.7,6.5-6.2,0-9.7  c-2.1-1.1-13.4-7.3-28-15.3l-20.1,20.2L119.2,421.2z"
              fill="#FFD400"
            />
            <path
              d="M99.1,401.1l-64.2,64.7c1.5,0.2,3.2-0.2,5.2-1.3  c4.2-2.3,48.8-26.7,79.1-43.3L99.1,401.1L99.1,401.1z"
              fill="#FF3333"
            />
            <path
              d="M99.1,401.1l20.1-20.2c0,0-74.6-40.7-79.1-43.1  c-1.7-1-3.6-1.3-5.3-1L99.1,401.1z"
              fill="#48FF48"
            />
            <path
              d="M99.1,401.1l-64.3-64.3c-2.6,0.6-4.8,2.9-4.8,7.6  c0,7.5,0,107.5,0,113.8c0,4.3,1.7,7.4,4.9,7.7L99.1,401.1z"
              fill="#3BCCFF"
            />
          </svg>

          <span className="playstore-text">
            <span className="top-text-playstore">Disponible en</span>
            <span className="bottom-text-playstore">Google Play</span>
          </span>
        </Button>

        <Button
          className="appstore-button"
          href="https://apps.apple.com/mx/app/mantenimiento-gph/id1589080781"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            backgroundColor: 'rgb(15, 15, 15)',
            transition: 'background-color 0.3s ease',
            padding: '10px 24px',
            '&:hover': {
              backgroundColor: 'rgb(255, 255, 255)',
            },
          }}
        >
          <svg viewBox="0 0 24 24">
            <g id="SVGRepo_bgCarrier" strokeWidth="0" />
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" />
            <g id="SVGRepo_iconCarrier">
              <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
            </g>
          </svg>
          <span className="button-text">
            <span className="top-text">Disponible en</span>
            <span className="bottom-text">App Store</span>
          </span>
        </Button>
      </Box>

      <Box mb={25} />
      {/* Contenedor de imágenes */}
      <m.div variants={varFade().inUp}>
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            maxWidth: '2000px', // Limita el ancho máximo para evitar escalado excesivo
            margin: '0 auto', // Centra el contenedor
          }}
        >
          <CardMedia
            component="img"
            src={
              theme.palette.mode === 'light'
                ? '/assets/images/app/phone.png'
                : '/assets/images/app/phone-dark.png'
            }
            alt="Imagen 1"
            sx={{
              width: '100%',
              objectFit: 'contain', // Mejor que 'cover' para mantener proporciones
            }}
          />

          {/* Contenedor para textos */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            {/* Texto izquierdo - Usando porcentajes para posición */}
            <Box
              sx={{
                position: 'absolute',
                top: '-5%',
                left: '17.8%',
                transform: 'translate(-50%, -50%)', // Centra el texto respecto al punto
                textAlign: 'center',
                width: { xs: '30%', md: '25%' },
              }}
            >
              <Typography
                variant="h4"
                component="div"
                sx={{
                  color: theme.palette.mode === 'light' ? 'black' : 'white',
                  fontWeight: 100,
                  lineHeight: 1.2,
                  whiteSpace: 'pre-line',
                  fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem', lg: '1.75rem' }, // Tamaño responsive
                }}
              >
                Paga tu mantenimiento sin filas,{'\n'}fácil y rápido.
              </Typography>
            </Box>

            {/* Texto derecho - Usando porcentajes para posición */}
            <Box
              sx={{
                position: 'absolute',
                top: '-5%',
                right: '17.8%',
                transform: 'translate(50%, -50%)', // Centra el texto respecto al punto
                textAlign: 'center',
                width: { xs: '30%', md: '25%' },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  color: theme.palette.mode === 'light' ? 'black' : 'white',
                  fontWeight: 100,
                  whiteSpace: 'pre-line',
                  fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem', lg: '1.75rem' }, // Tamaño responsive
                }}
              >
                Activa recordatorios, guarda tus{'\n'}referencias y mucho más.
              </Typography>
            </Box>
          </Box>
        </Box>
      </m.div>
    </Box>
  );
}

export default AppComponent;
