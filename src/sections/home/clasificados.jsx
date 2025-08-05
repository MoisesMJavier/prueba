import { m } from 'framer-motion';
import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { _clasificados } from 'src/_mock';

import Image from 'src/components/image';
import { varFade, MotionViewport } from 'src/components/animate';
import Carousel, { useCarousel, CarouselArrows } from 'src/components/carousel';

// ----------------------------------------------------------------------

const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
};

export default function Clasificados() {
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
        <Card sx={{ backgroundColor: '#181c23', borderRadius: 0 }}>
            <Box mb={5} />
            <Container component={MotionViewport} sx={{ textAlign: 'center', py: { md: 1 } }}>
                <m.div variants={varFade().inDown}>
                    <Typography variant="h3" sx={{ color: 'white' }} >
                        CLASIFICADOS
                    </Typography>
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
                                ...(_clasificados.length < 5 && { display: 'none' }),
                                [theme.breakpoints.down('sm')]: {
                                    display: 'none', // Ocultar en pantallas pequeñas
                                },
                                backgroundColor: 'white',
                                color: 'black'
                            },
                        }}
                        rightButtonProps={{
                            sx: {
                                right: -40,
                                ...(_clasificados.length < 5 && { display: 'none' }),
                                [theme.breakpoints.down('sm')]: {
                                    display: 'none', // Ocultar en pantallas pequeñas
                                },
                                backgroundColor: 'white',
                                color: 'black'
                            },
                        }}
                    >
                        <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
                            {_clasificados.map((member) => (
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
                            ))}
                        </Carousel>
                    </CarouselArrows>
                </Box>
            </Container>
        </Card >
    );
}

// ----------------------------------------------------------------------

function MemberCard({ member }) {

    const {
        id,
        titulo,
        images,
        telefono,
        descripcion
    } = member;

    const [showFullText] = useState(false);
    const maxLength = 70;
    const resumen = truncateText(descripcion, maxLength);

    const router = useRouter();

    const handleView = useCallback(
        (itemId) => {
            router.push(paths.clasificados.details(itemId));
        },
        [router]
    );

    return (
        <Card
            key={titulo}
            sx={{
                position: 'relative',
                overflow: 'hidden',
                width: '100%',
            }}
        >
            {/* imagenPrincipal con texto superpuesto */}
            <Box sx={{ position: 'relative' }}>
                <Image
                    alt={titulo}
                    src={images[0]}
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
                        right: 8,
                        backgroundColor: '#BAA36B',
                        borderRadius: '999px', // Forma de cápsula
                        padding: '2px 16px', // Espaciado interno para lograr la forma
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        whiteSpace: 'nowrap', // Evita que el texto se divida en varias líneas
                    }}
                >
                    <Typography variant="body2" sx={{ textAlign: 'center' }}>
                        {telefono}
                    </Typography>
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
                        {titulo}
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ textAlign: 'left', cursor: 'pointer' }}
                        onClick={() => handleView(id)}
                    >
                        {showFullText ? descripcion : resumen}
                    </Typography>
                </Box>
            </Box>
        </Card>
    );
}

MemberCard.propTypes = {
    member: PropTypes.object,
};
