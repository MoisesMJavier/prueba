import React from 'react';

import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { Box, Grid, useTheme, Container, }
    from '@mui/material';

import Iconify from 'src/components/iconify';

export default function Preguntas() {

    const theme = useTheme();

    const faqs = [
        { question: '¿Qué servicios cubre la cuota de mantenimiento?', answer: 'sdfsdsdsdf' },
        { question: '¿Qué es el Fondo de reserva y para qué sirve?', answer: 'sdfsdsdsdf' },
        { question: '¿Cuándo debo realizar mis pagos de mantenimiento?', answer: 'sdfsdsdsdf' },
        { question: '¿Cómo y dónde puedo realizar el pago de las cuotas mantenimiento de mi lote?', answer: 'sdfsdsdsdf' },
        { question: '¿Con quién puedo solicitar el reglamento de mi condominio?', answer: 'sdfsdsdsdf' },
        { question: '¿Cómo puedo contactar a mi administrador de condominio?', answer: 'sdfsdsdsdf' },
        { question: '¿Cómo puedo hacer uso de las áreas comunes de la casa club?', answer: 'sdfsdsdsdf' },
        { question: '¿Con quién puedo solicitar una constancia de no adeudo, mi estado de cuenta y factura?', answer: 'sdfsdsdsdf' },
        { question: '¿Cuándo debo realizar la limpieza de mi lote?', answer: 'sdfsdsdsdf' },
        { question: '¿Por qué se genera una multa?', answer: 'sdfsdsdsdf' },
        { question: '¿Qué es el inicio de administración y deslinde?', answer: 'sdfsdsdsdf' },
        { question: '¿Cuáles son las áreas comunes?', answer: 'sdfsdsdsdf' },
    ];

    return (
        <>
            <Box sx={{
                backgroundColor: theme.palette.mode === 'light' ? 'white' : '#181c23', display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
            }}>
                <Container
                    sx={{
                        py: { xs: 2, md: 5 },
                    }}
                >
                    <Typography variant="h3" sx={{ mb: 0, textAlign: "center", color: '#BAA36B' }}>
                        FAQS
                    </Typography>
                    <Typography variant="h2" sx={{ mb: 3, textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                        PREGUNTAS FRECUENTES
                    </Typography>
                    <Grid container spacing={2} justifyContent="center" alignItems="center">
                        <Grid item xs={12} md={8} >
                            {faqs.map((faq, index) => (
                                <Accordion
                                    key={index}
                                    disableGutters
                                    sx={{
                                        '&:hover': {
                                            backgroundColor: theme.palette.mode === 'light' ? '#f6f7f8' : '00152E',
                                        },
                                        '&.Mui-expanded': {
                                            backgroundColor: theme.palette.mode === 'light' ? '#f6f7f8' : '00152E',
                                        },
                                        boxShadow: 'none',
                                        border: 'none',
                                        '&:before': {
                                            display: 'none', // Elimina la línea divisoria predeterminada
                                        },
                                        padding: 2,
                                        minHeight: 'auto',
                                        borderRadius: 2,
                                        marginTop: 2
                                    }}
                                >
                                    <AccordionSummary
                                        expandIcon={<Iconify icon="lucide:plus" />}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            '&.Mui-expanded': {
                                                minHeight: '0',
                                            },
                                            borderBottom: 'none',
                                        }}
                                    >
                                        <Typography variant="subtitle1">
                                            {faq.question}
                                        </Typography>
                                    </AccordionSummary>
                                    <AccordionDetails sx={{ marginLeft: 5, marginRight: 5 }} >
                                        <Typography>{faq.answer}</Typography>
                                    </AccordionDetails>
                                </Accordion>
                            ))}
                        </Grid>
                    </Grid>

                </Container>
            </Box>
            <Box
                sx={{
                    backgroundColor: theme.palette.mode === 'light' ? 'white' : '#181c23',
                    position: "relative",
                    bottom: 0,
                    width: "100%",
                    height: "120px",
                    backgroundImage: `url('/assets/images/section_change${theme.palette.mode === 'light' ? '' : '(1)'}.png')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />
        </>
    )
}
