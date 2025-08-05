import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Table from '@mui/material/Table';
import Dialog from '@mui/material/Dialog';
import TableRow from '@mui/material/TableRow';
import FormGroup from '@mui/material/FormGroup';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import TableContainer from '@mui/material/TableContainer';
import FormControlLabel from '@mui/material/FormControlLabel';
import {
  Box,
  Card,
  Grid,
  AppBar,
  styled,
  Button,
  Switch,
  Select,
  Toolbar,
  Divider,
  useTheme,
  MenuItem,
  TextField,
  InputLabel,
  Typography,
  IconButton,
  FormControl,
  InputAdornment,
} from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { bgBlur } from 'src/theme/css';
import NavMobile from 'src/layouts/main/nav/mobile';
import { getPlanPagos, getReferencia, useGetConceptos, useGetCondominios } from 'src/api/pago';

import Iconify from 'src/components/iconify';
import { useSnackbar } from 'src/components/snackbar';
import { useSettingsContext } from 'src/components/settings';
import Carousel, { useCarousel } from 'src/components/carousel';

const navConfig = [
  {
    title: 'Home',
    path: '/',
  },
  {
    title: 'Servicios',
    path: '/servicios',
  },
  {
    title: '¿Quiénes somos?',
    path: '/acerca',
  },
  {
    title: 'Cultura condominal',
    path: '/cultura-condominal',
  },
  {
    title: 'Oficinas',
    path: '/oficinas',
  },
  {
    title: 'Clasificados',
    path: 'clasificados',
  },
  {
    title: 'Reserva',
    path: '/',
  },
  {
    title: 'App',
    path: 'app',
  },
];

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(2px)',
    '&.Mui-checked': {
      color: '#fff',
      transform: 'translateX(22px)',
      '& .MuiSwitch-thumb:before': {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          '#fff'
        )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
      },
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#aab4be',
      },
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: '#001e3c',
    width: 32,
    height: 32,
    '&::before': {
      content: "''",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        '#fff'
      )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
    },
    /* ...theme.applyStyles('dark', {
          backgroundColor: '#003892',
        }), */
  },
  '& .MuiSwitch-track': {
    opacity: 1,
    backgroundColor: '#aab4be',
    borderRadius: 20 / 2,
    /* ...theme.applyStyles('dark', {
          backgroundColor: '#8796A5',
        }), */
  },
}));

const columns = [
  { id: 'concepto', label: 'CONCEPTO', minWidth: 170 },
  { id: 'fecha', label: 'FECHA', minWidth: 100 },
  { id: 'dias', label: 'DÍAS VENCIDOS', minWidth: 25, align: 'center' },
  { id: 'cargo', label: 'CARGO', minWidth: 50, align: 'center' },
  { id: 'dec', label: 'MORATORIOS/ DESCUENTOS', minWidth: 100, align: 'center' },
  {
    id: 'total',
    label: 'TOTAL A PAGAR',
    minWidth: 100,
    align: 'right',
    format: (value) => value.toFixed(2),
  },
];

/**
 * @typedef {Object} Data
 * @property {string} name
 * @property {string} code
 * @property {number} population
 * @property {number} size
 * @property {number} density
 */

function createData(concepto, fecha, dias, cargo, dec, total) {
  return { concepto, fecha, dias, cargo, dec, total };
}

export default function Pago() {
  const theme = useTheme();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();
  const settings = useSettingsContext();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);

  const linkAvisos = () => {
    navigate('/avisoprivacidad');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProyecto('');
    setSelectedCondominio('');
    setDecodedReferencia('');
    setMsj(0);
  };

  const handleClose2 = () => {
    setOpen2(false);
    setRef('');
    setDataRefDecode([]);
  };

  const [page /* setPage */] = useState(0);
  const [rowsPerPage /* setRowsPerPage */] = useState(10);

  const navigate = useNavigate();

  const linkTerminos = () => {
    navigate('/terminoscondiciones');
  };

  const { data } = useGetConceptos();

  const [abono, setAbono] = useState();

  const handleChange = (event) => {
    // Eliminar cualquier carácter que no sea número
    const rawValue = event.target.value.replace(/[^0-9]/g, '');

    // Formatear el número con comas
    const formattedValue = new Intl.NumberFormat('en-US').format(rawValue);

    setAbono(formattedValue);
  };

  const [selectedProyecto, setSelectedProyecto] = useState('');
  const [selectedConcepto, setSelectedConcepto] = useState('');
  const [decodedReferencia, setDecodedReferencia] = useState('');
  const [selectedCondominio, setSelectedCondominio] = useState('');
  const [numeroLote, setNumeroLote] = useState('');
  const [titular, setTitular] = useState('');
  const [msj, setMsj] = useState(0);
  const [ref, setRef] = useState('');
  const [numRef, setNumRef] = useState('');
  const [dataRefDecode, setDataRefDecode] = useState([]);

  let sumaTotal = 0;

  const rows =
    dataRefDecode[0]?.id_contrato !== '0' && dataRefDecode !== undefined && dataRefDecode.length > 0
      ? dataRefDecode?.map((dt) => {
          const mensualidad = parseFloat(dt.mensualidad?.replace(/,/g, '')).toFixed(2);
          const moratorio = parseFloat(dt.moratorio?.replace(/,/g, '')).toFixed(2);

          const total = parseFloat(dt.mensualidad) + parseFloat(dt.moratorio);

          sumaTotal += total;

          return createData(
            dt.concepto,
            dt.fechaplan,
            dt.dias,
            `$ ${mensualidad}`,
            `$ ${moratorio}`,
            `$ ${total}`
          );
        })
      : [];

  const handleProyecto = (event) => {
    setSelectedProyecto(event.target.value);
  };

  const handleConcepto = (event) => {
    setSelectedConcepto(event.target.value);
  };

  const handleCondominio = (event) => {
    setSelectedCondominio(event.target.value);
  };

  const handleSubmit = async () => {
    setMsj(0);
    if (!selectedProyecto || !selectedCondominio || !numeroLote || !titular) {
      enqueueSnackbar('Todos los campos son requeridos', { variant: 'warning' });
      return;
    }

    const formData = {
      desarrollo: selectedProyecto,
      condominio: selectedCondominio,
      nlote: numeroLote,
      titular,
      gph: '1',
    };

    const jsonString = JSON.stringify(formData);

    const base64Encoded = btoa(jsonString);

    const resultado = await getReferencia(base64Encoded);

    const decoded = atob(resultado);

    const json = JSON.parse(decoded);

    setDecodedReferencia(json);
    setMsj(1);
  };

  const handleRef = async () => {
    if (!numRef) {
      enqueueSnackbar('Ingresa la referencia', { variant: 'warning' });
      return;
    }

    const formData = {
      type: '0',
      tipo_pago: '9',
      referencia: numRef,
      access: '1',
    };

    const jsonString = JSON.stringify(formData);

    const base64Encoded = btoa(jsonString);

    setRef(base64Encoded);

    // ESTO ESTA COMENTADO PORQUE ME RECHAZA LAS PETICIONES.
    const updateDetail = await getPlanPagos(base64Encoded);

    const decoded = atob(updateDetail);

    const json = JSON.parse(decoded);
    console.log('Resultado 1', decoded);

    // Condición mejorada para abrir el modal
    if (json[0].id_contrato === '0') {
      setDataRefDecode([]);
      setOpen2(true);
    } else {
      setOpen2(false);
      setDataRefDecode(json);
    }
  };

  const { data: conodminios } = useGetCondominios(selectedProyecto);

  const handleChangeRef = (event) => {
    const newValue = event.target.value.replace(/[^0-9]/g, '');
    setNumRef(newValue);
  };

  const handlePagar = () => {
    // Datos necesarios para la solicitud
    const dt = {
      dl_monto: abono,
      cl_concepto: selectedConcepto,
      cl_folio: ref,
      cl_referencia: selectedConcepto,
      cl_servicio: dataRefDecode[0]?.Observac,
    };

    alert(JSON.stringify(dt));

    // const popup = window.open(
    //   'about:blank',
    //   'Popup_Window',
    //   'width=870, height=600, menubar=no, scrollbars=yes, directories=no'
    // );

    // fetch('https://pagosciudadmaderas.com/BB/MigracionBBB.php', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/x-www-form-urlencoded',
    //   },
    //   body: new URLSearchParams(dt).toString(),
    // })
    //   .then((response) => {
    //     if (popup) {
    //       popup.location.href = response.url; // Redirigir la ventana emergente si el servidor redirige
    //     }
    //   })
    //   .catch((error) => {
    //     console.error('Error al realizar el pago:', error);
    //     if (popup) {
    //       popup.close(); // Cierra la ventana emergente en caso de error
    //     }
    //   });
  };

  const images = [
    '/assets/images/banner.png',
    '/assets/images/banner.png',
    '/assets/images/banner.png',
    '/assets/images/banner.png',
  ];

  const carousel = useCarousel({
    autoplay: true,
    autoplaySpeed: 3000,
    dots: false,
    arrows: false,
    infinite: true,
  });

  const StyledPolygon = styled('div')(({ opacity = 1, anchor = 'down', height }) => ({
    ...bgBlur({
      opacity,
      color: theme.palette.background.default,
    }),
    zIndex: 9,
    bottom: 0,
    height: '100%',
    width: 0.8 * height, // Ajusta el ancho para que sea proporcional al contenedor padre
    position: 'absolute',
    ...(anchor === 'down' && {
      bottom: 0,
      right: 0,
      clipPath: 'polygon(100% 50%, 100% 100%, 0% 100%)',
    }),
    ...(anchor === 'up' && {
      top: 0,
      right: 0,
      clipPath: 'polygon(100% 50%, 100% 0%, 0% 0%)', // Reflejo del inferior
    }),
  }));

  const renderPolygons = (
    <>
      <StyledPolygon height={mdUp ? 80 : 40} anchor="down" opacity={0.48} />
      <StyledPolygon height={mdUp ? 48 : 24} anchor="down" opacity={0.48} sx={{ zIndex: 10 }} />
      <StyledPolygon height={mdUp ? 24 : 12} anchor="down" sx={{ zIndex: 11 }} />

      <StyledPolygon height={mdUp ? 80 : 40} anchor="up" opacity={0.48} />
      <StyledPolygon height={mdUp ? 48 : 24} anchor="up" opacity={0.48} sx={{ zIndex: 10 }} />
      <StyledPolygon height={mdUp ? 24 : 14} anchor="up" sx={{ zIndex: 11 }} />
    </>
  );

  return (
    <>
      <Box
        display="flex"
        height="100vh"
        sx={{
          margin: 0,
          padding: 0,
          overflow: 'hidden', // Evita scrollbars inesperados
        }}
      >
        {/* Imagen a la izquierda */}
        {mdUp ? (
          <Box
            sx={{
              width: 'calc((9 / 16) * 100vh)', // Ancho proporcional a la altura
              minWidth: 'calc((9 / 16) * 100vh)', // Evita colapsar
              overflowY: 'hidden',
              position: 'relative',
              flexShrink: 0, // Importante: evita que se reduzca
            }}
          >
            <Carousel {...carousel.carouselSettings} ref={carousel.carouselRef}>
              {images.map((image, index) => (
                <Box
                  key={index}
                  sx={{
                    width: '100%',
                    height: '100vh', // Opcional: ajusta según necesidad
                    backgroundImage: `url(${image})`,
                    backgroundSize: 'contain', // Sin distorsión (o "cover" para recortar)
                    backgroundPosition: 'center center', // Centrado
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#f0f0f0', // Fondo si la imagen no cubre
                  }}
                />
              ))}
            </Carousel>
            {renderPolygons}
          </Box>
        ) : null}

        {/* Contenido a la derecha */}
        <Box
          sx={{
            width: { xs: 'auto', sm: 'auto' }, // Quita el 75% fijo para que sea flexible
            flexGrow: 1, // Ocupa todo el espacio restante
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          {mdUp ? (
            <AppBar
              position="static"
              color="default"
              sx={{ boxShadow: 'none', background: 'transparent', justifyContent: 'center' }}
            >
              <Toolbar sx={{ justifyContent: 'center', alignContent: 'center' }}>
                {navConfig.map((item, index) => (
                  <Button key={index} href={item.path} sx={{ marginRight: 4 }}>
                    {item.title}
                  </Button>
                ))}
                <FormGroup>
                  <FormControlLabel
                    control={
                      <MaterialUISwitch
                        defaultChecked
                        onClick={() =>
                          settings.onUpdate(
                            'themeMode',
                            settings.themeMode === 'light' ? 'dark' : 'light'
                          )
                        }
                      />
                    }
                    label=""
                  />
                </FormGroup>
              </Toolbar>
            </AppBar>
          ) : (
            <Box sx={{ display: 'flex', marginLeft: '80%', marginTop: 3 }}>
              <NavMobile data={navConfig} />
            </Box>
          )}

          {/* Título y Subtítulo */}
          <Box sx={{ px: { xs: 2, md: 12 }, mt: { xs: -6, md: 2 } }}>
            {dataRefDecode.length > 0 ? (
              <Typography variant="h2" sx={{ fontWeight: 100 }} gutterBottom>
                TU PAGO EN LÍNEA MÁS SENCILLO{' '}
                <Box component="span" sx={{ color: '#BAA36B' }}>
                  .
                </Box>
              </Typography>
            ) : (
              <>
                <Typography variant="h2" sx={{ fontWeight: 100 }} gutterBottom>
                  TU PAGO EN LÍNEA
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, marginTop: '-15px' }}>
                  <Typography variant="h1" gutterBottom>
                    MÁS SENCILLO
                  </Typography>
                  <Typography variant="h1" gutterBottom sx={{ color: '#BAA36B', ml: 2 }}>
                    .
                  </Typography>
                </Box>
              </>
            )}
          </Box>

          {/* Barra de búsqueda */}
          <Box sx={{ px: { xs: 2, md: 12 }, mt: { xs: 3, md: 2 } }}>
            <TextField
              fullWidth
              value={numRef}
              onChange={handleChangeRef}
              placeholder="Tu referencia..."
              InputProps={{
                endAdornment: (
                  <InputAdornment
                    position="end"
                    sx={{
                      padding: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer', // Agregamos cursor pointer para indicar que es clickeable
                    }}
                    onClick={handleRef} // Manejador de clic en el icono
                  >
                    <Iconify icon="lets-icons:search-duotone" />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 5,
                  backgroundColor: theme.palette.mode === 'dark' ? '#303945' : '#E0E0E0',
                  borderStyle: 'none',
                },
              }}
            />
            <Typography
              color="text.secondary"
              sx={{ mt: 1, display: 'block', fontSize: '1rem', fontWeight: 100 }}
            >
              ¿No sabes cuál es tu referencia? Da clic{' '}
              <Box
                component="span"
                sx={{ color: '#BAA36B', fontWeight: 'bold', cursor: 'pointer' }}
                onClick={handleClickOpen}
              >
                aquí
              </Box>
            </Typography>

            {dataRefDecode.length > 0 &&
              dataRefDecode !== undefined &&
              dataRefDecode[0]?.id_contrato !== '0' && (
                <Card
                  sx={{
                    px: 3,
                    py: 3,
                    mt: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: '#CEB67A',
                      textAlign: 'center',
                    }}
                  >
                    INFORMACIÓN
                  </Typography>

                  <Box sx={{ display: 'grid', gap: 1.5, mt: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1">Nombre:</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        {dataRefDecode[0]?.nombre}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1">Lote:</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        {dataRefDecode[0]?.cliente}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1">Referencia:</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        {dataRefDecode[0]?.referencia}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              )}
          </Box>

          {dataRefDecode.length > 0 &&
          dataRefDecode !== undefined &&
          dataRefDecode[0]?.id_contrato !== '0' ? (
            <>
              <Box sx={{ px: { xs: 2, md: 12 }, mt: 2 }}>
                <Card>
                  <TableContainer sx={{ maxHeight: 440 }}>
                    <Table stickyHeader aria-label="sticky table">
                      <TableHead>
                        <TableRow>
                          <TableCell align="center" colSpan={12}>
                            CONCEPTOS A PAGAR
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          {columns.map((column) => (
                            <TableCell
                              key={column.id}
                              align={column.align}
                              style={{ top: 57, minWidth: column.minWidth }}
                            >
                              {column.label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {rows
                          .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                          .map((row) => (
                            <TableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                              {columns.map((column) => {
                                const value = row[column.id];
                                return (
                                  <TableCell key={column.id} align={column.align}>
                                    {column.format && typeof value === 'number'
                                      ? column.format(value)
                                      : value}
                                  </TableCell>
                                );
                              })}
                            </TableRow>
                          ))}
                        <TableRow>
                          <TableCell colSpan={4} />
                          <TableCell colSpan={1} sx={{ fontWeight: 'bold' }}>
                            Saldo
                          </TableCell>
                          <TableCell align="right">${sumaTotal}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Card>
              </Box>

              <Box sx={{ px: { xs: 2, md: 12 }, mt: 2 }}>
                <Grid container spacing={2} alignItems="center">
                  {/* Input TextField */}
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      value={abono}
                      placeholder="CANTIDAD A ABONAR"
                      onChange={handleChange}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 5,
                          backgroundColor: theme.palette.mode === 'dark' ? '#303945' : '#E0E0E0',
                          borderStyle: 'none',
                        },
                        '.MuiOutlinedInput-notchedOutline': {
                          border: 'none',
                        },
                      }}
                    />
                  </Grid>

                  {/* Select Input */}
                  <Grid item xs={12} md={3}>
                    <Select
                      fullWidth
                      displayEmpty
                      value={selectedConcepto}
                      onChange={handleConcepto}
                      sx={{
                        borderRadius: 5,
                        backgroundColor: theme.palette.mode === 'dark' ? '#303945' : '#E0E0E0',
                        '.MuiOutlinedInput-notchedOutline': {
                          border: 'none',
                        },
                      }}
                    >
                      <MenuItem value="" disabled>
                        CONCEPTO
                      </MenuItem>
                      {data?.conceptos?.map((concepto) => (
                        <MenuItem key={concepto.id_concepto} value={concepto.nconcepto}>
                          {concepto.nconcepto}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Box />
                  </Grid>

                  {/* Botón */}
                  <Grid item xs={12} md={2} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                      variant="contained"
                      onClick={handlePagar}
                      sx={{
                        width: '100%',
                        height: '56px',
                        backgroundColor: '#CEB67A',
                        borderRadius: 5,
                        color: 'white',
                      }}
                    >
                      Pagar
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </>
          ) : (
            <Box mb={10} />
          )}

          {/* Footer */}
          {mdUp ? (
            <Box sx={{ px: 0, py: 2, mt: 2 }}>
              <Box
                component="footer"
                sx={{
                  textAlign: 'center',
                  position: 'relative',
                }}
              >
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
                      textAlign: 'center', // Cambiado a 'center'
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center', // Cambiado a 'center' para alinear verticalmente
                      alignItems: 'center',
                    }}
                  >
                    <Button
                      variant="outlined"
                      sx={{ borderRadius: 5, mt: 2, width: '70%' }}
                      href="tel:4428531176"
                    >
                      <Iconify icon="iconamoon:phone-light" />
                      Comunicate con nosotros
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{ borderRadius: 5, mt: 2, width: '70%' }}
                      href="mailto:atencionclientes.cobranzamantenimiento@gph.mx"
                    >
                      <Iconify icon="famicons:mail-outline" />O escribenos
                    </Button>
                  </Grid>

                  {/* Logo al centro */}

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
                      onClick={linkTerminos}
                      style={{ cursor: 'pointer' }}
                    >
                      Términos y condiciones
                    </Typography>
                    <Typography variant="body2" style={{ cursor: 'pointer' }}>
                      Aviso de privacidad
                    </Typography>
                  </Grid>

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
                      src={`/assets/images/${
                        theme.palette.mode === 'dark' ? 'logo' : 'logo_dark'
                      }.png`}
                      alt="Logo"
                      sx={{ width: 120, height: 'auto' }}
                    />
                  </Grid>
                </Grid>
              </Box>
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  margin: 5,
                  borderRadius: 5,
                }}
              >
                <Carousel {...carousel.carouselSettings} ref={carousel.carouselRef}>
                  {images.map((image, index) => (
                    <Box
                      key={index}
                      sx={{
                        borderRadius: 2,
                        width: '100%',
                        height: '50vh', // Ajusta la altura del carrusel
                        backgroundImage: `url(${image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  ))}
                </Carousel>
              </Box>
              <Box sx={{ px: 0, py: 2, mt: 2 }}>
                <Box
                  component="footer"
                  sx={{
                    textAlign: 'center',
                    position: 'relative',
                    px: 2,
                  }}
                >
                  <Grid
                    container
                    direction="column" // Cambia a columna para móviles
                    alignItems="center"
                    spacing={2} // Espaciado uniforme entre los elementos
                  >
                    {/* Botones de contacto */}
                    <Grid item xs={12}>
                      <Button
                        variant="outlined"
                        sx={{
                          borderRadius: 5,
                          width: '100%', // Ocupa todo el ancho en móviles
                          maxWidth: 300, // Limita el ancho para pantallas más grandes
                          mb: 1,
                        }}
                      >
                        <Iconify icon="iconamoon:phone-light" />
                        Comunícate con nosotros
                      </Button>
                      <Button
                        variant="outlined"
                        sx={{
                          borderRadius: 5,
                          width: '100%',
                          maxWidth: 300,
                        }}
                      >
                        <Iconify icon="famicons:mail-outline" />O escríbenos
                      </Button>
                    </Grid>

                    {/* Logo */}
                    <Grid item xs={12}>
                      <Box
                        component="img"
                        src={`/assets/images/${
                          theme.palette.mode === 'dark' ? 'logo' : 'logo_dark'
                        }.png`}
                        alt="Logo"
                        sx={{
                          width: 100, // Reduce el tamaño del logo
                          height: 'auto',
                        }}
                      />
                    </Grid>

                    {/* Términos y aviso */}
                    <Grid item xs={12}>
                      <Typography
                        variant="body2"
                        onClick={linkTerminos}
                        sx={{ cursor: 'pointer', mb: 1 }}
                      >
                        Términos y condiciones
                      </Typography>
                      <Typography variant="body2" sx={{ cursor: 'pointer' }} onClick={linkAvisos}>
                        Aviso de privacidad
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </>
          )}
        </Box>
      </Box>

      <Dialog
        fullWidth="sm"
        maxWidth="sm"
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{
          '& .MuiDialog-paper': {
            width: { xs: '90%', sm: '500px', md: '600px' }, // Ajusta según necesidad
            maxWidth: 'none', // Desactiva el maxWidth por defecto
          },
        }}
      >
        <Box
          sx={{
            backgroundColor: theme.palette.mode === 'dark' ? '#D3C8AB' : 'white',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            },
            backgroundImage:
              theme.palette.mode === 'dark'
                ? 'url("/assets/images/app/Pattern-w.png")'
                : 'url("/assets/images/app/Group.png")',
            backgroundSize: 'cover', // Agranda la imagen un 2% estaba en cover
            backgroundPosition: 'center', // Centra la imagen
            backgroundRepeat: 'no-repeat',
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <DialogTitle
              id="alert-dialog-title"
              sx={{
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              <IconButton
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  top: { xs: 4, sm: 8 }, // Responsive
                  right: { xs: 4, sm: 8 },
                  backgroundColor: 'transparent',
                  color: theme.palette.mode === 'dark' ? 'white' : 'black',
                  '&:hover': {
                    backgroundColor:
                      theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    transform: 'scale(1.1)',
                    transition: 'all 0.2s ease-in-out',
                    '& svg': {
                      color: theme.palette.mode === 'dark' ? 'white' : '#181C23', // Color acento
                    },
                  },
                  '& svg': {
                    // Estilo específico para el icono
                    width: 30, // Tamaño del icono
                    height: 30, // Tamaño del icono
                  },
                }}
              >
                <Iconify icon="mdi:close" />
              </IconButton>
              <Box
                component="img"
                src={
                  theme.palette.mode !== 'dark'
                    ? '/assets/images/buscarref_casa 1.png'
                    : '/assets/images/buscarref_casa 2.png'
                }
                alt="Logo"
                sx={{
                  py: { xs: 2, sm: 3 }, // Ajusta el padding vertical
                  px: { xs: 1, sm: 2 }, // Ajusta el padding horizontal
                  maxWidth: '80%', // Evita que la imagen sea demasiado grande
                }}
              />
              <Typography
                sx={{ mt: 2, fontSize: { xs: '1.5rem', sm: '1.75rem' }, fontWeight: 100 }}
              >
                CONSULTA DE REFERENCIA
              </Typography>
            </DialogTitle>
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
              <DialogContent>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: { xs: 1, sm: 2 },
                    px: '1.5dvw',
                  }}
                >
                  <Box mb={1} />
                  <FormControl
                    fullWidth
                    variant="outlined"
                    sx={{
                      backgroundColor: '#E5E5E5', // Fondo
                      borderRadius: 5,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 5,
                      },
                    }}
                  >
                    <InputLabel
                      id="proyecto-label"
                      sx={{
                        '&.MuiInputLabel-shrink': {
                          color: 'black',
                        },
                      }}
                    >
                      Proyecto
                    </InputLabel>
                    <Select
                      labelId="proyecto-label"
                      value={selectedProyecto}
                      onChange={handleProyecto}
                      label="Proyecto"
                      sx={{
                        width: '100%',
                        borderRadius: 5,
                        backgroundColor: theme.palette.mode === 'dark' ? '#F2EEE3' : '#E0E0E0',
                        color: 'black',
                      }}
                    >
                      <MenuItem value="" disabled>
                        Selecciona una opción
                      </MenuItem>
                      {data?.desarrollos?.map((desarrollos) => (
                        <MenuItem key={desarrollos.id_proy} value={desarrollos.id_proy}>
                          {desarrollos.nproyecto}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <FormControl
                    fullWidth
                    variant="outlined"
                    sx={{
                      backgroundColor: '#E5E5E5',
                      borderRadius: 5,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 5,
                      },
                    }}
                  >
                    <InputLabel id="proyecto-label">Condominio</InputLabel>
                    <Select
                      labelId="proyecto-label"
                      value={selectedCondominio}
                      onChange={handleCondominio}
                      label="Condominio"
                      sx={{
                        width: '100%',
                        borderRadius: 5,
                        backgroundColor: theme.palette.mode === 'dark' ? '#F2EEE3' : '#E0E0E0',
                        color: 'black',
                      }}
                    >
                      <MenuItem value="" disabled>
                        Selecciona una opción
                      </MenuItem>
                      {Array.from(new Set(conodminios?.map((con) => con.idCondominio))).map(
                        (idCondominio) => {
                          const con = conodminios.find((c) => c.idCondominio === idCondominio);
                          return (
                            <MenuItem key={con.idCondominio} value={con.idProyCond}>
                              {con.Nombre}
                            </MenuItem>
                          );
                        }
                      )}
                    </Select>
                  </FormControl>

                  <TextField
                    fullWidth
                    variant="outlined"
                    label="Número de lote"
                    inputProps={{
                      maxLength: 3,
                      inputMode: 'numeric',
                      pattern: '[0-9]*',
                      style: { textAlign: 'center' }, // Centra el texto dentro del input
                    }}
                    onChange={(event) => {
                      const value = event.target.value.replace(/\D/g, ''); // Filtra no-números
                      setNumeroLote(value);
                      event.target.value = value; // Actualiza el valor del input
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 5,
                        backgroundColor: theme.palette.mode === 'dark' ? '#F2EEE3' : '#E0E0E0',
                        color: 'black',
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    variant="outlined"
                    label="Nombre o apellido del titular del lote"
                    onChange={(event) => setTitular(event.target.value)}
                    inputProps={{
                      style: { textAlign: 'center' }, // Centra el texto dentro del input
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 5,
                        backgroundColor: theme.palette.mode === 'dark' ? '#F2EEE3' : '#E0E0E0',
                        color: 'black',
                      },
                    }}
                  />

                  <Button
                    fullWidth
                    onClick={handleSubmit}
                    variant="contained"
                    sx={{
                      mt: 4,
                      borderRadius: 5,
                      backgroundColor: '#181C23',
                      color: 'white',
                      padding: 1.5,
                    }}
                  >
                    CONSULTAR
                  </Button>
                </Box>
                <Box mb={4} />
                {msj === 1 && (
                  <Divider
                    sx={{
                      borderWidth: 1,
                      borderColor: theme.palette.mode === 'dark' ? 'white' : 'lightgray',
                      mx: 3,
                    }}
                  />
                )}
              </DialogContent>

              <Box
                sx={{
                  padding: 2,
                  flexDirection: 'column',
                  maxWidth: 5000,
                }}
              >
                {msj === 1 && (
                  <>
                    {!decodedReferencia || decodedReferencia?.data?.length === 0 ? (
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 2,
                          fontWeight: 'bold',
                          textAlign: 'center',
                          width: '100%',
                          color: theme.palette.mode === 'dark' ? '#A30000' : '#DB0000',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        No se ha encontrado ninguna referencia con {'\n'} los datos proporcionados,
                        verifíquelos o {'\n'} comuniquese al{' '}
                        <Box
                          component="a"
                          href="tel:4428531176"
                          sx={{
                            color: 'black',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          (442 853 1176)
                        </Box>
                      </Typography>
                    ) : (
                      <Box sx={{ mx: 5 }}>
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            width: '100%',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                            }}
                          >
                            <Typography sx={{ color: 'black' }}>Referencia</Typography>
                            <Typography sx={{ color: 'black' }}>Cliente</Typography>
                          </Box>

                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-end',
                            }}
                          >
                            <Typography sx={{ fontWeight: 'bold', color: 'black' }}>
                              {decodedReferencia?.data?.length > 0
                                ? decodedReferencia.data[0].RefMantenimiento
                                : null}
                            </Typography>
                            <Typography sx={{ fontWeight: 'bold', color: 'black' }}>
                              {decodedReferencia?.data?.length > 0
                                ? decodedReferencia.data[0].ncliente
                                : null}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Dialog>

      <Dialog
        fullWidth="sm"
        maxWidth="sm"
        open={open2}
        onClose={handleClose2}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <Box
          sx={{
            backgroundColor: theme.palette.mode === 'dark' ? '#D3C8AB' : 'white',
            padding: '30px 30px 15px 30px',
          }}
        >
          <DialogTitle
            id="alert-dialog-title"
            sx={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <IconButton
              onClick={handleClose2}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                '&:hover': {
                  backgroundColor: '#ccc',
                },
                '& svg': {
                  // Estilo específico para el icono
                  width: 30, // Tamaño del icono
                  height: 30, // Tamaño del icono
                },
              }}
            >
              <Iconify icon="mdi:close" />
            </IconButton>
            <Box
              component="img"
              src={
                theme.palette.mode === 'dark'
                  ? '/assets/images/caja 2.png'
                  : '/assets/images/caja.png'
              }
              alt="Logo"
            />
            <Typography sx={{ mt: 7, whiteSpace: 'pre-line', fontSize: '30px', fontWeight: 100 }}>
              ¡Esta referencia no se encuentra {'\n'} dada de alta en nuestro sistema!
            </Typography>
          </DialogTitle>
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
            <Divider
              sx={{
                borderWidth: 2,
                color: theme.palette.mode === 'dark' ? 'white' : 'gray',
                margin: 2,
              }}
            />
            <Box
              sx={{
                padding: 0,
                flexDirection: 'column',
                maxWidth: 5000,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  mb: 2,
                  textAlign: 'center',
                  width: '100%',
                  color: theme.palette.mode === 'dark' ? 'white' : 'black',
                }}
              >
                Para solucionar por favor comunicate al{' '}
                <Box
                  component="a"
                  href="tel:4428531176"
                  sx={{
                    color: theme.palette.mode === 'dark' ? 'white' : 'black',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  (442) 8531176
                </Box>{' '}
                o al correo
                <Box
                  component="a"
                  href="mailto:atencionclientes.cobranzamantenimiento@gph.mx"
                  sx={{
                    color: theme.palette.mode === 'dark' ? 'white' : 'black',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {' '}
                  atencionclientes.cobranzamantenimiento@gph.mx
                </Box>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}
