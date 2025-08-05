import React from 'react';

import { Box, Grid, Card, useTheme, Container, Typography }
    from '@mui/material';

export default function Terminos() {

    const theme = useTheme();

    return (
        <>
            <Box sx={{ backgroundColor: theme.palette.mode === 'light' ? 'white' : '#181c23' }}>
                <Container
                    sx={{
                        py: { xs: 2, md: 5 },
                    }}
                >
                    <Grid container columnSpacing={{ md: 3 }} alignItems="flex-start">

                        <Grid xs={12}>
                            <Typography variant="h3" sx={{ mb: 0, textAlign: "center", color: '#BAA36B' }}>
                                TÉRMINOS Y CONDICIONES
                            </Typography>
                            <Typography variant="h2" sx={{ mb: 3, textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                GPH SERVICIOS CONDOMINALES
                            </Typography>

                            <Card sx={{ backgroundColor: theme.palette.mode === 'light' ? '#f6f7f8' : '#323439', }}>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, marginTop: 8, textAlign: 'center',
                                        mb: 2
                                    }}
                                >
                                    Bienvenido a{' '}
                                    <span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”,</span>{' '} este instrumento establece los términos y condiciones generales (en adelante, los Términos y Condiciones) aplicables al acceso y uso de los servicios ofrecidos por medio del Portal “GPH SERVICIOS CONDOMINALES” (en adelante el Portal), propiedad de GPH SERVICIOS CONDOMINALES S.C. en el sitio web https://www.gph.mx/ (en adelante el sitio web), con domicilio ubicado en Blvd. Bernardo Quintana 149, Loma Dorada, 76060, Santiago de Querétaro, Qro. Al ingresar y utilizar este sitio web, cuyo nombre de dominio es https://www.gph.mx/, propiedad de “GPH SERVICIOS CONDOMINALES”, usted se reconoce como USUARIO del mismo por lo que aprueba que ha leído, entendido y aceptado estar sujeto a estos Términos y Condiciones. Si el USUARIO no acepta en forma absoluta los términos y condiciones de este instrumento, deberá abstenerse de usar y ver https://www.gph.mx/. Para el caso que el USUARIO continúe con el uso de https://www.gph.mx/ dicha acción se considerará como su aceptación.
                                </Typography>
                                <Typography variant="h4" sx={{ textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                    I. GENERALES
                                </Typography>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, textAlign: 'center',
                                        mb: 2
                                    }}>
                                    El Portal es un servicio privado ofrecido por <span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”,</span>{' '} para uso exclusivo de todas aquellas personas que hayan adquirido y/o habiten una vivienda ubicada dentro de los condominios administrados por
                                    “GPH SERVICIOS CONDOMINALES”.Este portal es un servicio complementario, enfocado a servir como apoyo en el proceso de administración de los condominios.
                                    Para hacer uso del Portal, así como de la información y servicios que este proporciona, el USUARIO debe tener al menos 18 (dieciocho) años de edad y poseer la autoridad legal, el derecho y la libertad para participar en estos Términos y Condiciones como un acuerdo vinculante
                                </Typography>
                                <Typography variant="h4" sx={{ textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                    II. INFORMACIÓN CONTENIDA Y SERVICIOS
                                </Typography>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, textAlign: 'center',
                                        mb: 2
                                    }}>
                                    El Portal ofrece a los usuarios de manera enunciativa mas no limitativa, información general relacionada con avisos, convocatorias, reglamentos internos, promociones vigentes y demás relativos a cada condominio.
                                    La página también ofrece a los USUARIOS un medio de comunicación con el administrador de condominio y ejecutivo de cobranza, de mantenimiento, a través de una forma de contacto contenida dentro del mismo Portal que funciona mediante mensajes de correo electrónico y WhatsApp. De igual forma se ofrece a los USUARIOS acceso a la aplicación para dispositivo móvil, para desde ahí poder efectuar los pagos correspondientes.
                                    Para acceder a determinados servicios, deberá haber leído el aviso de privacidad correspondiente y registrar sus datos personales. Los USUARIOS reconocen que al proporcionar la información de carácter personal requerida en alguno de los servicios que se prestan en este sitio web, otorgan a{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}la autorización expresa para hacer uso de los mismos en los términos del aviso de privacidad. En el momento en que usted se registra en nuestro servidor seguro, sus datos personales, domiciliarios, y los relativos a su forma de pago, son incorporados a nuestra base de datos, utilizándose únicamente para tramitar el servicio requerido, así como para enviar información sobre ofertas y servicios que puedan resultar de su interés; si es que usted así lo solicita.
                                </Typography>
                                <Typography variant="h4" sx={{ textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                    III. CUMPLIMIENTO DE PROTECCIÓN DE DATOS PERSONALES
                                </Typography>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, textAlign: 'center',
                                        mb: 2
                                    }}>
                                    Conforme a nuestra garantía de seguridad y confidencialidad, en {' '}<a href='https://www.gph.mx/' style={{ fontWeight: 'bold', textDecoration: 'none', color: theme.palette.mode === 'light' ? 'black' : 'gray' }}>https://www.gph.mx/</a>{' '} estamos especialmente interesados en ofrecer a nuestros clientes el más alto nivel de seguridad y proteger la confidencialidad de los datos que nos aportan. Por ello, las transacciones comerciales son realizadas en un entorno de servidor seguro bajo protocolo SSL (Secure Socket Layer) y todas las comunicaciones se transmiten encriptadas. Para efectos de validación y seguridad de la operación,{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}podrá solicitar en cualquier momento los documentos que avalen la autenticidad de la identidad del usuario (identificación oficial, comprobante de domicilio, entre otros documentos).
                                </Typography>
                                <Typography variant="h4" sx={{ textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                    IV. DE LAS OFERTAS Y PROMOCIONES
                                </Typography>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, textAlign: 'center',
                                        mb: 2, wordWrap: 'break-word',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                    }}>
                                    Los precios expuestos de todos los servicios de{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}son sin IVA, así mismo dichos precios están sujetos a actualizaciones conforme a los valores comerciales y la corrida financiera final en plazos otorgados por{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}para la liquidación total de sus servicios. Las ofertas y promociones no incluyen impuestos ni pagos administrativos requeridos, por lo que el USUARIO se sujeta al proceso de formalización de compra venta donde{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}le requerirá información y documentación necesaria en apego a la legislación civil y la Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita, así como la suscripción del contrato correspondiente, por lo que en caso de que el USUARIO no acepte dichos términos se tendrá por no formalizada la operación.
                                    Las promociones y ofertas publicadas en el sitio web de{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}pueden variar respecto de las publicitadas en nuestras oficinas físicas. Así mismo{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}hará del conocimiento del USUARIO la vigencia de cada oferta o campaña publicitaria correspondiente y las restricciones y condiciones.
                                    El USUARIO entiende y acepta que en virtud de la aceptación de estas Condiciones Generales igualmente acepta recibir información comercial de{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}vía correo electrónico. De igual manera, el Usuario puede a{' '}<span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}para el caso de que desee dejar de recibir información de promociones y publicidad de productos y servicios enviando su solicitud al área de “AVISO DE PRIVACIDAD”, a través de la cuenta de correo electrónico
                                    atencionclientes.cobranzamantenimiento@gph.mx.
                                </Typography>
                                <Typography variant="h4" sx={{ textAlign: "center", color: theme.palette.mode === 'light' ? '#00152E' : 'white' }}>
                                    V. DE LOS PAGOS EN LÍNEA
                                </Typography>
                                <Typography
                                    sx={{
                                        color: theme.palette.mode === 'light' ? '#00152E' : 'white',
                                        marginLeft: 8, marginRight: 8, textAlign: 'center',
                                        mb: 10
                                    }}>
                                    <span style={{ fontWeight: 'bold' }}>“GPH SERVICIOS CONDOMINALES”</span>{' '}proporciona el acceso a una plataforma dinámica y fácil de usar para efectuar el pago de cuotas.
                                </Typography>
                            </Card>
                            <Box />
                        </Grid>
                    </Grid>
                </Container>
            </Box >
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
