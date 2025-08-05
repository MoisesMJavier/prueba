import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { usePathname } from 'src/routes/hooks';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function Footer() {
  const pathname = usePathname();

  const homePage = pathname === '/';

  const navigate = useNavigate();

  const linkTerminos = () => {
    navigate('/terminoscondiciones');
  };

  const linkAvisos = () => {
    navigate('/avisoprivacidad');
  };

  const linkPreguntas = () => {
    navigate('/preguntasfrecuentes');
  };

  useEffect(() => {
    const addChatWidget = () => {
      const BASE_URL = 'https://app.chatwoot.com';
      const script = document.createElement('script');
      script.src = `${BASE_URL}/packs/js/sdk.js`;
      script.defer = true;
      script.async = true;

      script.onload = () => {
        window.chatwootSDK.run({
          websiteToken: '7i6o3u34KXgCMPBojCktxvr8',
          baseUrl: BASE_URL,
        });
      };

      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(script, firstScript);
    };

    addChatWidget();
  }, []);

  const simpleFooter = (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        position: 'relative',
        backgroundColor: '#181c23',
      }}
    >
      <Button
        variant="contained"
        sx={{
          position: 'fixed',
          bottom: '100px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          zIndex: 1000,
          padding: 1,
          backgroundColor: '#51CE70',
        }}
        component="a"
        href="https://wa.me/4428531176?text=¡Hola!%20Estoy%20interesado%20en%20más%20información."
        target="_blank"
      >
        <Iconify icon="ic:baseline-whatsapp" width={50} color="white" />
      </Button>
      <Container sx={{ height: '100%' }}>
        <Grid
          container
          alignItems="stretch" // Asegura que los items ocupen toda la altura disponible
          justifyContent="space-between"
          sx={{ height: '100%' }}
        >
          {/* Texto izquierdo */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            <Typography
              variant="body2"
              color="white"
              onClick={linkTerminos}
              style={{ cursor: 'pointer' }}
            >
              Términos y condiciones
            </Typography>
            <Typography
              variant="body2"
              color="white"
              onClick={linkAvisos}
              style={{ cursor: 'pointer' }}
            >
              Aviso de privacidad
            </Typography>
          </Grid>

          {/* Logo al centro */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <Box
              component="img"
              src="/assets/images/logo.png"
              alt="Logo"
              sx={{ width: 250, height: 'auto' }}
            />
            <Typography variant="body2" color="white" sx={{ mt: 1 }}>
              © 2025. Todos los derechos reservados
            </Typography>
          </Grid>

          {/* Texto derecho */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end', // Alinea el contenido al final
            }}
          >
            <Typography
              variant="body2"
              color="white"
              onClick={linkPreguntas}
              style={{ cursor: 'pointer' }}
            >
              Preguntas frecuentes
            </Typography>
            <Typography
              variant="body2"
              color="white"
              component="a"
              href="tel:4428531176"
              style={{ textDecoration: 'none' }}
            >
              Línea de atención al cliente
            </Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ height: '40px', backgroundColor: '#181c23' }} />
    </Box>
  );

  const mainFooter = (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        position: 'relative',
        backgroundColor: '#181c23',
      }}
    >
      <Button
        variant="contained"
        sx={{
          position: 'fixed',
          bottom: '100px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          zIndex: 1000,
          padding: 0,
          backgroundColor: '#51CE70',
          '&:hover': {
            backgroundColor: 'white',
            color: '#51CE70',
          },
        }}
        component="a"
        href="https://wa.me/4428531176?text=¡Hola!%20Estoy%20interesado%20en%20más%20información."
        target="_blank"
      >
        <Iconify icon="ic:baseline-whatsapp" width={50} />
      </Button>
      <Container sx={{ height: '100%' }}>
        <Grid
          container
          alignItems="stretch" // Asegura que los items ocupen toda la altura disponible
          justifyContent="space-between"
          sx={{ height: '100%' }}
        >
          {/* Texto izquierdo */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            <Typography
              variant="body2"
              color="white"
              onClick={linkTerminos}
              style={{ cursor: 'pointer' }}
            >
              Términos y condiciones
            </Typography>
            <Typography
              variant="body2"
              color="white"
              onClick={linkAvisos}
              style={{ cursor: 'pointer' }}
            >
              Aviso de privacidad
            </Typography>
          </Grid>

          {/* Logo al centro */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <Box
              component="img"
              src="/assets/images/logo.png"
              alt="Logo"
              sx={{ width: 250, height: 'auto' }}
            />
            <Typography variant="body2" color="white" sx={{ mt: 1 }}>
              © 2025. Todos los derechos reservados
            </Typography>
          </Grid>

          {/* Texto derecho */}
          <Grid
            item
            xs={4}
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end', // Alinea el contenido al final
            }}
          >
            <Typography
              variant="body2"
              color="white"
              onClick={linkPreguntas}
              style={{ cursor: 'pointer' }}
            >
              Preguntas frecuentes
            </Typography>
            <Typography variant="body2" color="white">
              Línea de atención al cliente
            </Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ height: '40px', backgroundColor: '#181c23' }} />
    </Box>
  );

  return homePage ? simpleFooter : mainFooter;
}
