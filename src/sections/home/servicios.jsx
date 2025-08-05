import { m } from 'framer-motion';
import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import useMediaQuery from '@mui/material/useMediaQuery';
import { styled, useTheme } from '@mui/material/styles';
import { Box, CardMedia, Typography } from '@mui/material';

// import { useResponsive } from 'src/hooks/use-responsive';

import { bgBlur } from 'src/theme/css';

import Iconify from 'src/components/iconify';
import { MotionViewport } from 'src/components/animate';
// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'jardineria',
    label: '',
    icon: <Iconify icon="solar:scissors-broken" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Jardinería',
    description:
      'Ofrecemos servicios profesionales de jardinería, cuidando y embelleciendo las áreas verdes de su condominio. Nos encargamos de podar, regar, fertilizar y mantener todos los espacios exteriores, creando un entorno agradable para todos los residentes.',
    image: '/assets/images/services/1280x720px_1.png',
  },
  {
    value: 'limpieza',
    label: '',
    icon: <Iconify icon="bi:stars" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Limpieza de Áreas Comunes',
    description:
      'Garantizamos que todas las áreas comunes de su condominio estén siempre limpias y en perfecto estado. Nuestros equipos de limpieza trabajan diariamente para asegurar la higiene y el orden de las áreas comunes.',
    image: '/assets/images/services/1280x720_3.png',
  },
  {
    value: 'alberca',
    label: '',
    icon: <Iconify icon="fluent:swimming-pool-24-regular" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Mantenimiento de Alberca',
    description:
      'Nos encargamos del mantenimiento preventivo y correctivo de la alberca, asegurando que esté siempre en condiciones óptimas para su uso. Esto incluye la limpieza del agua, verificación de los sistemas de filtración y mantenimiento general.',
    image: '/assets/images/services/1280x720_10.png',
  },
  {
    value: 'seguridad',
    label: '',
    icon: <Iconify icon="wpf:security-checked" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Seguridad y Control de Acceso',
    description:
      'Proporcionamos sistemas de seguridad y control de acceso avanzados para garantizar la protección y tranquilidad de los residentes. \n\nNuestro personal está capacitado para gestionar las entradas y salidas, asegurando un entorno seguro en todo momento.',
    image: '/assets/images/services/1280x720_7.png',
  },
  {
    value: 'pagos',
    label: '',
    icon: <Iconify icon="uil:bill" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Pago de Servicios de Luz y Agua en Áreas Comunes',
    description:
      'Gestionamos el pago oportuno de los servicios de luz y agua para las áreas comunes del condominio, asegurando que no haya interrupciones en el suministro y contribuyendo a la correcta administración de los recursos.',
    image: '/assets/images/services/1280x720_21.png',
  },
  {
    value: 'personal',
    label: '',
    icon: <Iconify icon="solar:hand-money-broken" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Personal de Cobranza',
    description:
      'Contamos con personal especializado en la gestión de cobros, asegurando el cumplimiento de las cuotas de mantenimiento de forma eficiente y respetuosa. Mantenemos una comunicación constante con los propietarios, resolviendo cualquier inconveniente relacionado con los pagos.',
    image: '/assets/images/services/1280x720_11.png',
  },
  {
    value: 'administrador',
    label: '',
    icon: <Iconify icon="clarity:administrator-solid" width={60} sx={{ color: '#9C9C9C' }} />,
    title: 'Administrador de Condominio',
    description:
      'Nuestro administrador de condominio es el encargado de coordinar todas las actividades relacionadas con la administración y gestión de Egresos de los condominios. Además, supervisa la correcta ejecución de los servicios y actúa como punto de contacto entre los residentes y la administración.',
    image: '/assets/images/services/1280x720_5.png',
  },
];

// ----------------------------------------------------------------------

export default function Servicios() {
  const theme = useTheme();

  // const mdUp = useResponsive('up', 'md');

  const isMobile = useMediaQuery('(max-width: 960px)');

  const [currentTab, setCurrentTab] = useState('seguridad');

  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
  }, []);

  const StyledPolygonInverted = styled('div')(({ opacity = 1, anchor = 'left', size = 1 }) => ({
    ...bgBlur({
      opacity,
      color: theme.palette.mode === 'dark' ? '#383838' : '#f4f1eb',
    }),
    zIndex: 9,
    top: 0,
    height: `${100 * size}px`,
    width: '50%', // Controlamos el ancho en lugar de la altura
    position: 'absolute',
    clipPath: 'polygon(0% 100%, 100% 0%, 0% 0%)',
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

  const renderPolygons = (
    <Box sx={{ position: 'relative', width: '100%', height: '80px' }}>
      <StyledPolygonInverted opacity={0.3} anchor="left" size={1} />
      <StyledPolygonInverted opacity={0.6} anchor="left" size={0.75} />
      <StyledPolygonInverted opacity={1} anchor="left" size={0.5} />

      {/* Triángulos derechos */}
      <StyledPolygonInverted opacity={0.3} anchor="right" size={1} />
      <StyledPolygonInverted opacity={0.6} anchor="right" size={0.75} />
      <StyledPolygonInverted opacity={1} anchor="right" size={0.5} />
    </Box>
  );

  const selectedTab = TABS.find((tab) => tab.value === currentTab);

  return (
    <>
      <Box mb={15} />
      <Box sx={{ zIndex: 1, position: 'relative' }} component={MotionViewport}>
        {/* Tabs */}
        <Tabs
          value={currentTab}
          onChange={handleChangeTab}
          sx={{
            width: '100vw',
            zIndex: 10,
            bgcolor: 'transparent',
            position: 'absolute',
            top: { xs: -115, sm: -180, md: -168 },
            [`& .${tabsClasses.flexContainer}`]: {
              pr: { md: 3 },
              justifyContent: {
                sm: 'center',
                md: 'flex-center',
              },
            },
            [`& .${tabsClasses.indicator}`]: {
              display: 'none', // To remove it completely
              [theme.breakpoints.down('sm')]: {
                display: 'none',
              },
            },
          }}
        >
          {TABS.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              icon={
                <Box
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // Estilos para móvil (seleccionado)
                    ...(isMobile &&
                      currentTab === tab.value && {
                        width: 100, // Más grande en móvil cuando está seleccionado
                        height: 100,
                        marginTop: 40,
                      }),
                    // Estilos para móvil (no seleccionado)
                    ...(isMobile &&
                      currentTab !== tab.value && {
                        width: 60,
                        height: 60,
                        marginTop: 30,
                      }),
                    // Estilos para desktop/tablet
                    ...(!isMobile && {
                      width: currentTab === tab.value ? 160 : 100,
                      height: currentTab === tab.value ? 160 : 100,
                      marginTop: currentTab === tab.value ? 50 : 30,
                    }),
                    borderRadius: '50%',
                    backgroundColor:
                      // eslint-disable-next-line no-nested-ternary
                      currentTab === tab.value
                        ? theme.palette.mode === 'dark'
                          ? '#161c24' // '#161c24'
                          : '#ffffff' // '#ffffff'
                        : 'transparent', // 'transparent',
                    transition: 'all 0.4s ease',
                    // eslint-disable-next-line no-nested-ternary
                    marginTop: !isMobile ? (currentTab === tab.value ? 50 : 30) : 30,
                    marginBottom: isMobile ? 35 : 35,
                  }}
                >
                  <Iconify
                    icon={tab.icon.props.icon}
                    // eslint-disable-next-line no-nested-ternary
                    width={!isMobile ? (currentTab === tab.value ? 100 : 60) : 50}
                    sx={{
                      color: currentTab === tab.value ? '#BAA36B' : '#9C9C9C',
                      transition: 'color 0.3s',
                    }}
                  />
                </Box>
              }
              label={tab.label}
              sx={{
                mx: isMobile ? 4 : 6,
                p: 0,
                minHeight: 80,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                '&.Mui-selected': {
                  color: 'inherit', // Mantén el color del texto como está
                },
              }}
            />
          ))}
        </Tabs>
        {/* Card */}
        <Box
          sx={{
            width: '99.4dvw',
            height: isMobile ? 'auto' : '82dvh',
            backgroundColor: theme.palette.mode === 'dark' ? '#383838' : '#f4f1eb',
            color: 'black',
            boxShadow: 'none',
            borderRadius: '40px 40px 0 0',
            zIndex: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: `url('/assets/images/app/background_pattern.png')`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: isMobile ? '80%' : 'inherit',
              margin: isMobile ? '5dvh 0dvh' : '0dvh 10dvh',
              gap: '40px',
            }}
          >
            {/* Contenido de texto */}
            <Box
              sx={{
                textAlign: 'center',
                flex: '1 1 50%', // equivalente a tu flex: 6
                maxWidth: '800px', // para que no se expanda demasiado el texto
              }}
            >
              <Typography
                sx={{ color: '#BAA36B', fontWeight: '800', fontSize: '25px', mb: '50px' }}
              >
                NUESTROS SERVICIOS
              </Typography>
              <Box mb={1} />
              <Typography
                sx={{
                  color: theme.palette.mode === 'dark' ? 'white' : 'black',
                  mb: '20px',
                  fontWeight: '800',
                  fontSize: { xs: '2rem', sm: '2.4rem' },
                }}
              >
                {selectedTab?.title}
              </Typography>
              <Box sx={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.mode === 'dark' ? 'white' : 'black',
                    fontSize: { xs: '1.1rem', sm: '1.3rem' },
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 100,
                    letterSpacing: '0%',
                    textAlign: { xs: 'left', sm: 'center' },
                    whiteSpace: 'pre-line',
                  }}
                >
                  {selectedTab?.description}
                </Typography>
              </Box>
            </Box>

            {/* Imagen */}
            <Box
              sx={{
                flex: isMobile ? 'none' : '0 0 50%',
                width: isMobile ? '100%' : '50%',
                height: isMobile ? 'auto' : '100%',
                overflow: 'hidden',
                mt: isMobile ? 10 : 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: isMobile ? '3%' : '4% 1% 5% 8%',
                aspectRatio: '1 / 1',
              }}
            >
              <m.div
                key={currentTab} // Esto es importante para que la animación se ejecute al cambiar de tab
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CardMedia
                  component="img"
                  image={selectedTab?.image}
                  alt="Nuestros servicios"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    borderRadius: '5%',
                  }}
                />
              </m.div>
            </Box>
          </Box>
        </Box>
        {renderPolygons}
      </Box>
      <Box mb={3} />
    </>
  );
}
