import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { Card } from '@mui/material';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { _clasificados } from 'src/_mock';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { varTranHover } from 'src/components/animate';
import Lightbox, { useLightBox } from 'src/components/lightbox';
// ----------------------------------------------------------------------

export default function DetalleClasificado({ id }) {

    const clasificado = _clasificados.filter((clas) => clas.id === id)[0];

    const { images } = clasificado;

    const slides = images.map((slide) => ({
        src: slide,
    }))

    const theme = useTheme();

    const {
        selected: selectedImage,
        open: openLightbox,
        onOpen: handleOpenLightbox,
        onClose: handleCloseLightbox,
    } = useLightBox(slides);

    const renderGallery = (
        <>
            <Box
                gap={1}
                display="grid"
                gridTemplateColumns={{
                    xs: '2fr 1fr',
                    md: '2fr 1fr',
                }}
                sx={{
                    mb: { xs: 3, md: 5 },
                }}
            >
                {/* Imagen izquierda (3/4 de ancho) */}
                <m.div
                    key={clasificado.images[0]}
                    whileHover="hover"
                    variants={{ hover: { opacity: 0.8 } }}
                    transition={varTranHover()}
                    style={{
                        gridColumn: '1 / 2',
                        gridRow: '1 / 3', // Ocupa ambas filas
                    }}
                >
                    <Image
                        alt={clasificado.images[0]}
                        src={clasificado.images[0]}
                        onClick={() => handleOpenLightbox(clasificado.images[0])}
                        sx={{
                            borderRadius: 2,
                            cursor: 'pointer',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover', // Para mantener la proporción
                        }}
                    />
                </m.div>

                {/* Imágenes derechas (1/4 de ancho y menos altura) */}
                {slides.slice(1, 3).map((image, index) => (
                    <m.div
                        key={index}
                        whileHover="hover"
                        variants={{ hover: { opacity: 0.8 } }}
                        transition={varTranHover()}
                        style={{
                            gridColumn: '2 / 3',
                            gridRow: index === 0 ? '1 / 2' : '2 / 3', // Distribuye en filas
                        }}
                    >
                        <Image
                            alt={index}
                            src={image.src}
                            onClick={() => handleOpenLightbox(image.src)}
                            sx={{
                                borderRadius: 2,
                                cursor: 'pointer',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover', // Mantiene la proporción sin deformar
                            }}
                        />
                    </m.div>
                ))}
            </Box>

            <Lightbox
                index={selectedImage}
                slides={slides}
                open={openLightbox}
                close={handleCloseLightbox}
            />
        </>
    );

    const renderHead = (
        <>
            <Stack direction="row" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ flexGrow: 1 }}>
                    {clasificado.titulo}
                </Typography>
            </Stack>

            <Stack spacing={3} direction="row" flexWrap="wrap" alignItems="center">
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ typography: 'body2' }}>
                    <Iconify icon="solar:phone-bold-duotone" sx={{ color: 'blue' }} />
                    <Box component="span" sx={{ typography: 'subtitle2' }}>
                        {clasificado.telefono}
                    </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ typography: 'body2' }}>
                    <Iconify icon="eva:email-fill" sx={{ color: 'gray' }} />
                    <Box component="span" sx={{ typography: 'subtitle2' }}>
                        corre@correo.com
                    </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ typography: 'body2' }}>
                    <Iconify icon="basil:location-solid" sx={{ color: 'green' }} />
                    <Box component="span" sx={{ typography: 'subtitle2' }}>
                        Qro, Qro
                    </Box>
                </Stack>
            </Stack>
        </>
    );

    const renderContent = (
        <>
            {/* <Markdown children={content} /> */}

            <Card sx={{ p: 3, backgroundColor: theme.palette.mode === 'light' ? '#fbfbfb' : '' }}>
                <Typography variant="body2">{clasificado.descripcion}</Typography>
            </Card>
        </>
    );

    return (
        <Container
            sx={{
                py: { xs: 2, md: 5 },
            }}
        >
            {renderGallery}

            <Stack sx={{ maxWidth: 720, mx: 'auto' }}>
                {renderHead}

                <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

                {renderContent}
            </Stack>
        </Container>
    );
}

DetalleClasificado.propTypes = {
    id: PropTypes.object,
};
