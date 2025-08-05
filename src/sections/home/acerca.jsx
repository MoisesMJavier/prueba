import { useState } from 'react';
import { m } from 'framer-motion';

import Fab from '@mui/material/Fab';
import Box from '@mui/material/Box';
import { CardMedia } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export const SKILLS = [...Array(3)].map((_, index) => ({
  label: ['Development', 'Design', 'Marketing'][index],
  value: [20, 40, 60][index],
}));

// ----------------------------------------------------------------------

export default function Acerca() {
  const theme = useTheme();

  const [showVideo, setShowVideo] = useState(false);

  const handlePlayClick = () => {
    setShowVideo(true);
  };

  return (
    <Box
      component={MotionViewport}
      sx={{
        py: { xs: 5, md: 5 },
        textAlign: { xs: 'center', md: 'unset' },
        // backgroundColor: 'yellow',
        margin: '0dvh 12dvh',
      }}
    >
      {/* TEXTO Y DESC */}
      <Grid container columnSpacing={{ md: 3 }}>
        <Grid xs={12}>
          <m.div variants={varFade().inRight}>
            <Typography sx={{ textAlign: 'center', fontWeight: '100', fontSize: '33px' }}>
              ¿QUIÉNES SOMOS?
            </Typography>
          </m.div>
          <m.div variants={varFade().inRight}>
            <Typography
              variant="h2"
              sx={{
                mb: 4,
                textAlign: 'center',
                justifyContent: 'center',
                whiteSpace: 'pre-line',
                lineHeight: 1,
                fontSize: '42px !important',
              }}
            >
              SERVICIOS{'\n'}CONDOMINALES GPH
            </Typography>
          </m.div>
          <m.div variants={varFade().inRight}>
            <Typography
              sx={{
                color: theme.palette.mode === 'light' ? 'text.secondary' : 'common.white',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '20px',
                mb: 1,
              }}
            >
              En GPH Servicios Condominales, nos dedicamos a ofrecer soluciones integrales de
              administración y mantenimiento residencial. Somos una empresa con más de 30 años de
              experiencia, nuestro equipo se especializa en gestionar de manera eficiente todos los
              aspectos relacionados con la operación legal, administrativa y operativa, para un
              manejo eficiente de los recursos. {'\n'}Administramos más de 380 condominios,
              brindamos atención a más de 46,000 clientes y operamos en los siguientes estados:
              Querétaro, Guanajuato, San Luis Potosí, Yucatán y próximamente Quintana Roo. {'\n'}En
              GPH Servicios Condominales, nuestro objetivo es proporcionar un servicio completo y de
              calidad para que los residentes de su condominio disfruten de un entorno ordenado,
              seguro y bien gestionado.
            </Typography>
            <Typography
              sx={{
                color: theme.palette.mode === 'light' ? 'black' : 'common.white',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontWeight: '800',
                fontSize: '20px',
              }}
            >
              ¡Confíe en nosotros para el mantenimiento integral de su comunidad!
            </Typography>
          </m.div>
        </Grid>
      </Grid>
      <Box mb={5} />
      {/* VIDEO */}
      <Box
        sx={{
          '&:before': {
            top: 0,
            left: 0,
            width: 1.2,
            content: "''",
            position: 'absolute',
            height: { xs: 88, md: 132 },
            bgcolor: 'background.default',
          },
        }}
      >
        <Box
          sx={{
            borderRadius: 2,
            display: 'flex',
            overflow: 'hidden',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: 'auto',
            backgroundColor: 'black',
            mb: 2,
          }}
        >
          {showVideo ? (
            <CardMedia
              component="iframe" // Esto hace que CardMedia renderice un iframe
              sx={{
                width: '100%',
                height: {
                  xs: '500px', // Mobile pequeño (opcional, si lo necesitas)
                  sm: '500px', // Mobile grande
                  md: '600px', // Tablet
                  lg: '700px', // Laptop
                  xl: '750px', // Pantalla grande
                },
              }}
              src="https://www.youtube.com/embed/OIwwACB85Ok?autoplay=1&mute=1"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              <CardMedia
                component="img" // Renderiza como <img>
                image="https://img.youtube.com/vi/OIwwACB85Ok/hqdefault.jpg"
                alt="Video thumbnail"
                sx={{
                  width: '100%',
                  height: {
                    xs: '400px', // Mobile pequeño (opcional, si lo necesitas)
                    sm: '400px', // Mobile grande
                    md: '500px', // Tablet
                    lg: '650px', // Laptop
                    xl: '690px', // Pantalla grande
                  },
                  objectFit: 'cover',
                  objectPosition: '0% 40%',
                }}
              />
              <Fab
                sx={{
                  position: 'absolute',
                  zIndex: 9,
                  backgroundColor: '#BAA36B',
                  '&:hover': { backgroundColor: '#A9925D' },
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 0,
                }}
                onClick={handlePlayClick}
              >
                <Iconify icon="solar:play-broken" width={24} />
              </Fab>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}
