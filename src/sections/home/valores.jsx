import { m } from 'framer-motion';

import { useTheme } from '@mui/material/styles';
import { Box, Card, Grid, CardMedia, Typography } from '@mui/material';

import Image from 'src/components/image';
import Carousel, { useCarousel } from 'src/components/carousel';
import { varFade, MotionViewport } from 'src/components/animate';

const values = [
  { icon: 'compromiso', title: 'COMPROMISO' },
  { icon: 'calidad', title: 'CALIDAD' },
  { icon: 'transparencia', title: 'TRANSPARENCIA' },
  { icon: 'respeto', title: 'RESPETO' },
  { icon: 'inovacion', title: 'INOVACIÓN' },
  { icon: 'seguridad', title: 'SEGURIDAD' },
  { icon: 'sostentabilidad', title: 'SOSTENIBILIDAD' },
];

// ----------------------------------------------------------------------

export default function Valores() {
  const theme = useTheme();

  const carousel = useCarousel({
    speed: 1000,
    autoplay: true,
    slidesToShow: 6,
    responsive: [
      {
        breakpoint: theme.breakpoints.values.lg,
        settings: {
          slidesToShow: 6,
        },
      },
      {
        breakpoint: theme.breakpoints.values.md,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  });

  return (
    <>
      {/* CARROUSEL DE VALORES */}
      <Card
        sx={{
          backgroundColor: theme.palette.mode === 'dark' ? '#383838' : '#f4f1eb',
          boxShadow: 'none',
          borderRadius: 0,
        }}
        component={MotionViewport}
      >
        <m.div variants={varFade().inDown}>
          <Grid
            item
            xs={12}
            sm={5}
            sx={{
              my: { xs: 2, sm: 5 },
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h3">
              <span style={{ color: '#BAA36B', fontWeight: 100 }}>NUESTROS</span>{' '}
              <span
                style={{
                  color: theme.palette.mode === 'dark' ? 'white' : 'black',
                  fontWeight: 700,
                }}
              >
                VALORES
              </span>
            </Typography>
          </Grid>
          <Grid item xs={12} sx={{ my: { xs: 2, sm: 5 }, flex: 1 }}>
            <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
              {values.map((item, index) => (
                <Grid
                  key={index}
                  container
                  spacing={2}
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    position: 'relative',
                    flexDirection: 'row',
                    width: '100%', // Asegura que el contenedor ocupe todo el ancho disponible
                    textAlign: 'center', // Centra el texto
                  }}
                >
                  <Grid
                    item
                    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Image
                      alt={item.icon}
                      src={`${import.meta.env.BASE_URL}assets/images/valores/${item.icon}.png`}
                      style={{
                        objectFit: 'contain', // Ajuste de tamaño y proporciones
                        maxWidth: '100%', // Asegura que la imagen no exceda el ancho del contenedor
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{ color: '#BAA36B', display: 'inline-block', marginLeft: 2 }}
                    >
                      {item.title}
                    </Typography>
                  </Grid>
                </Grid>
              ))}
            </Carousel>
          </Grid>
        </m.div>
      </Card>

      {/* SECCIÓN DE MISIÓN Y VISIÓN */}
      <Box sx={{ margin: '0dvh 12dvh', mt: 10, mb: 5 }}>
        {/* Contenedor para los márgenes */}
        <Grid container spacing={3} component={MotionViewport}>
          {/* PRIMERA FILA: MISIÓN */}
          <Grid container>
            {/* TEXTO MISIÓN */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                px: { xs: 0, md: 2 }, // Padding lateral en desktop
              }}
            >
              <m.div variants={varFade().inLeft} style={{ width: '100%' }}>
                <Box
                  sx={{
                    maxWidth: '500px',
                    margin: '0 auto',
                    textAlign: 'center',
                    px: { xs: 2, md: 0 }, // Ajuste de padding para mobile
                  }}
                >
                  <Typography variant="h3" gutterBottom>
                    MISIÓN
                  </Typography>
                  <Typography>
                    En GPH Servicios Condominales, nos comprometemos a ofrecer una administración
                    eficiente y un mantenimiento de calidad para los condominios de Ciudad Maderas.
                    Nuestro objetivo es garantizar un entorno seguro, limpio y ordenado, promoviendo
                    la satisfacción y bienestar de los residentes mediante soluciones integrales que
                    cubren todas las necesidades.
                  </Typography>
                </Box>
              </m.div>
            </Grid>

            {/* IMAGEN MISIÓN */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                px: { xs: 0, md: 2 }, // Padding lateral en desktop
              }}
            >
              <Box
                sx={{
                  width: { xs: '100%', md: '100%', lg: '100%' }, // Ajuste para ocupar el espacio disponible
                  height: { xs: '250px', md: '500px' },
                  borderRadius: '3%',
                  overflow: 'hidden',
                }}
              >
                <CardMedia
                  component="img"
                  image="/assets/images/about/what_1.png"
                  alt="Imagen de misión"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    // Puedes agregar más estilos MUI aquí:
                    borderRadius: '3%', // Si necesitas bordes redondeados
                    // boxShadow: 3, // Sombra opcional
                    transition: 'transform 0.3s ease', // Efecto hover opcional
                    '&:hover': {
                      transform: 'scale(1.02)', // Efecto hover opcional
                    },
                  }}
                />
              </Box>
            </Grid>
          </Grid>

          {/* SEGUNDA FILA: VISIÓN */}
          <Grid container item xs={12} spacing={3} sx={{ mt: { xs: 3, md: 5 } }}>
            {/* IMAGEN VISIÓN */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                order: { xs: 2, md: 1 },
                px: { xs: 0, md: 2 }, // Padding lateral en desktop
              }}
            >
              <Box
                sx={{
                  width: { xs: '100%', md: '100%', lg: '100%' }, // Ajuste para ocupar el espacio disponible
                  height: { xs: '250px', md: '500px' },
                  borderRadius: '3%',
                  overflow: 'hidden',
                }}
              >
                <CardMedia
                  component="img"
                  image="/assets/images/about/what_1.png"
                  alt="Imagen de misión"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    // Puedes agregar más estilos MUI aquí:
                    borderRadius: '3%', // Si necesitas bordes redondeados
                    // boxShadow: 3, // Sombra opcional
                    transition: 'transform 0.3s ease', // Efecto hover opcional
                    '&:hover': {
                      transform: 'scale(1.02)', // Efecto hover opcional
                    },
                  }}
                />
              </Box>
            </Grid>

            {/* TEXTO VISIÓN */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                order: { xs: 1, md: 2 },
                px: { xs: 0, md: 2 }, // Padding lateral en desktop
              }}
            >
              <m.div variants={varFade().inRight} style={{ width: '100%' }}>
                <Box
                  sx={{
                    maxWidth: '500px',
                    margin: '0 auto',
                    textAlign: 'center',
                    px: { xs: 2, md: 0 }, // Ajuste de padding para mobile
                  }}
                >
                  <Typography variant="h3" gutterBottom>
                    VISIÓN
                  </Typography>
                  <Typography>
                    Ser la empresa líder en la administración y mantenimiento de condominios en
                    Ciudad Maderas, destacándonos por la excelencia en el servicio, la innovación en
                    la gestión y el compromiso con la comunidad. Buscamos contribuir al desarrollo y
                    calidad de vida de los residentes, creando espacios funcionales, seguros y
                    sostenibles.
                  </Typography>
                </Box>
              </m.div>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
