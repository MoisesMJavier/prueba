import { useScroll } from 'framer-motion';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

import ScrollProgress from 'src/components/scroll-progress';

import Acerca from '../acerca';
import Valores from '../valores';
import Oficinas from '../oficinas';
import HomeHero from '../home-hero';
import Servicios from '../servicios';
import Testimonial from '../testimonial';
import Clasificados from '../clasificados';
import AppComponent from '../app-component';
import CulturaCondominal from '../cultura-condominal';

// ----------------------------------------------------------------------

export default function HomeView() {
  const { scrollYProgress } = useScroll();

  const theme = useTheme();

  return (
    <>
      <ScrollProgress scrollYProgress={scrollYProgress} />
      <HomeHero />

      <Box
        sx={{
          overflow: 'hidden',
          position: 'relative',
          bgcolor: theme.palette.mode === 'dark' ? '#161c24' : 'white',
        }}
      >
        <Servicios />

        <Acerca />

        <Box
          sx={{
            position: 'relative',
            textAlign: 'center',
            backgroundImage: `url('/assets/images/app/Group.png')`,
            backgroundSize: 'contain',
            backgroundPosition: 'bottom', // Ajusta el segundo valor (vertical)
            backgroundRepeat: 'round',
            pb: '20px', // Ajusta este valor según necesites
          }}
        >
          <Valores />
        </Box>

        <CulturaCondominal />

        <Oficinas />

        <Box
          sx={{
            position: 'relative',
            textAlign: 'center',
            backgroundImage: `url('/assets/images/app/Group.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <AppComponent />
        </Box>
        {/* <TourListView /> */}

        <Testimonial />

        <Clasificados />
      </Box>
    </>
  );
}
