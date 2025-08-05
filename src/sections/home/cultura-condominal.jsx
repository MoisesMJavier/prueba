import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

// import { useGetPosts } from 'src/api/blog';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';
import Carousel, { useCarousel, CarouselArrows } from 'src/components/carousel';

// ----------------------------------------------------------------------

export default function CulturaCondominal() {
  // const { posts, /* postsLoading */ } = useGetPosts();

  const theme = useTheme();

  const carousel = useCarousel({
    speed: 1500,
    autoplay: true,
    slidesToShow: 4,
    responsive: [
      {
        breakpoint: 1279,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 959,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 },
      },
    ],
  });

  return (
    <Container component={MotionViewport} sx={{ textAlign: 'center', py: { xs: 10, md: 10 } }}>
      <m.div variants={varFade().inDown}>
        <Typography
          variant="overline"
          sx={{ color: 'text.secondary', fontSize: '1.2rem', fontWeight: 'lighter' }}
        >
          CULTURA
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography variant="h2">CONDOMINAL</Typography>
      </m.div>

      <Box sx={{ position: 'relative' }}>
        <CarouselArrows
          filled
          shape="rounded"
          onNext={carousel.onNext}
          onPrev={carousel.onPrev}
          leftButtonProps={{
            sx: {
              left: -40,
              // ...(posts.length < 5 && { display: 'none' }),
              [theme.breakpoints.down('sm')]: {
                display: 'none', // Ocultar en pantallas pequeñas
              },
            },
          }}
          rightButtonProps={{
            sx: {
              right: -40,
              // ...(posts.length < 5 && { display: 'none' }),
              [theme.breakpoints.down('sm')]: {
                display: 'none', // Ocultar en pantallas pequeñas
              },
            },
          }}
        >
          <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
            {/* {posts.map((member) => (
              <Box
                key={member.id}
                component={m.div}
                variants={varFade().in}
                sx={{
                  px: 1.5,
                  py: { xs: 8, md: 10 },
                }}
              >
                <MemberCard member={member} />
              </Box>
            ))} */}
          </Carousel>
        </CarouselArrows>
      </Box>

      <Button
        size="large"
        color="inherit"
        variant="outlined"
        endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={24} />}
        sx={{ mx: 'auto' }}
        component={RouterLink}
        href={paths.cultura.list}
      >
        Ver todo
      </Button>
    </Container>
  );
}

// ----------------------------------------------------------------------

function MemberCard({ member }) {
  const { title, coverUrl } = member;

  return (
    <Card key={title} sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2 }}>
      {/* Imagen con texto superpuesto */}
      <Box sx={{ position: 'relative' }}>
        <Image
          alt={title}
          src={coverUrl}
          ratio="1/1"
          sx={{
            width: '100%',
            height: 'auto',
            objectFit: 'cover',
            filter: 'brightness(0.7)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: '#BAA36B',
            borderRadius: '50%',
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
          component={RouterLink}
          href={paths.cultura.details(title)}
        >
          <Iconify icon="streamline:definition-search-book-solid" width={24} />
        </Box>
        {/* Texto superpuesto */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            color: 'white',
            padding: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="subtitle1" sx={{ mb: 0.5, textAlign: 'left' }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ textAlign: 'left' }}>
            {title}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
}

MemberCard.propTypes = {
  member: PropTypes.object,
};
