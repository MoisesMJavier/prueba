import { m } from 'framer-motion';
import React, { useState } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Marker, GoogleMap, LoadScript } from '@react-google-maps/api';

import { Box, List, Card, ListItem, Typography, ListItemButton } from '@mui/material';

import Iconify from 'src/components/iconify';
import { varZoom, MotionViewport } from 'src/components/animate';

const Oficinas = () => {
  const [coordinates, setCoordinates] = useState({ lat: 20.588056, lng: -100.389167 }); // Coordenadas de Querétaro

  const mapStyles = {
    width: '100%',
    height: '100%',
  };

  // Ejemplo de direcciones
  const addresses = [
    {
      title: 'QUERÉTARO',
      oficina: '"Oficina Galindas"',
      ubicacion: 'Priv. Avenida de las Torres #121 (Piso 8)',
      mensaje: '(442) 8531176',
      cel: '(442) 8268870',
      coordinates: { lat: 20.585239, lng: -100.4166795 },
    },
    {
      title: 'SAN LUIS',
      oficina: '"Oficina Carranza"',
      ubicacion: 'Av. Venustiano Carranza #2425 Col. Los Filtros SLP (Piso 8)',
      mensaje: '(442) 8531176',
      cel: '(442) 8268870',
      coordinates: { lat: 22.1482455, lng: -101.0168093 },
    },
    {
      title: 'LEÓN',
      oficina: '"Torre Blanca"',
      ubicacion: 'Chapultepec #606 Col. Industrial (Piso 8)',
      mensaje: '(442) 8531176',
      cel: '(442) 8268870',
      coordinates: { lat: 21.1327665, lng: -101.6893984 },
    },
    {
      title: 'MÉRIDA',
      oficina: '"Montejo 1"',
      ubicacion: 'Calle 58-A 499D-X56A, Centro Montejo Casa 1',
      mensaje: '(442) 8531176',
      cel: '9997030632',
      coordinates: { lat: 20.9880219, lng: -89.6206085 },
    },
  ];

  const handleAddressClick = (index, address) => {
    setCoordinates(address);
    setSelectedIndex(index);
  };

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' }, // Columnas en pantallas pequeñas, filas en pantallas grandes
        height: { xs: 'auto', md: '80vh' }, // Ajusta la altura en pantallas pequeñas
      }}
      component={MotionViewport}
    >
      {/* Sección izquierda: Listado de direcciones */}
      <Box
        sx={{
          width: { xs: '100%', md: '40%' }, // 100% en pantallas pequeñas, 40% en grandes
          overflowY: 'auto',
          padding: 2,
          textAlign: 'center',
          height: { xs: 'auto', md: '100%' }, // Ajusta altura en pantallas pequeñas
          '::-webkit-scrollbar': {
            display: 'none',
          },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        <Typography variant="h3">
          <span style={{ color: '#BAA36B', fontWeight: 100 }}>NUESTRAS</span>{' '}
          <span style={{ fontWeight: 700 }}>OFICINAS</span>
        </Typography>

        <List
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            width: '100%',
          }}
        >
          <m.div variants={varZoom().inUp}>
            {addresses.map((address, index) => (
              <Card
                key={index}
                sx={{
                  backgroundColor: selectedIndex === index ? '#EDE5D2' : 'transparent',
                  border: '.5px solid #ccc',
                  borderRadius: '8px',
                  boxShadow: 'none',
                  margin: '10px 0',
                  width: { xs: '100%', sm: '90%', md: '500px' }, // Ajusta el ancho según el tamaño de pantalla
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton onClick={() => handleAddressClick(index, address.coordinates)}>
                    <Box
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 'bold',
                          color: '#BAA36B',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          textAlign: 'center',
                        }}
                      >
                        {address.title}
                      </Typography>

                      <Box display="flex" alignItems="center">
                        <Iconify color="text.secondary" icon="icomoon-free:office" />
                        <Box sx={{ ml: 2 }}>
                          <Typography
                            sx={{
                              color: 'text.secondary',
                            }}
                          >
                            {address.oficina}
                          </Typography>
                        </Box>
                      </Box>

                      <Box display="flex" alignItems="center">
                        <Iconify color="text.secondary" icon="bxs:map" />
                        <Box sx={{ ml: 2 }}>
                          <Typography
                            sx={{
                              color: 'text.secondary',
                            }}
                          >
                            {address.ubicacion}
                          </Typography>
                        </Box>
                      </Box>

                      <Box display="flex" alignItems="center">
                        <Iconify color="text.secondary" icon="mynaui:message-solid" />
                        <Box sx={{ ml: 2 }}>
                          <Typography
                            sx={{
                              color: 'text.secondary',
                            }}
                          >
                            {address.mensaje}
                          </Typography>
                        </Box>
                      </Box>

                      <Box display="flex" alignItems="center">
                        <Iconify icon="solar:phone-bold-duotone" />
                        <Box sx={{ ml: 2 }}>
                          <Typography
                            sx={{
                              color: 'text.secondary',
                            }}
                          >
                            {address.cel}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </ListItemButton>
                </ListItem>
              </Card>
            ))}
          </m.div>
        </List>
      </Box>

      {/* Sección derecha: Mapa */}
      <Box
        sx={{
          width: { xs: '100%', md: '60%' }, // 100% en pantallas pequeñas, 60% en grandes
          height: { xs: '300px', md: 'auto' }, // Altura fija en pantallas pequeñas
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: { xs: 2, md: 0 }, // Espaciado en pantallas pequeñas
        }}
      >
        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
          <GoogleMap mapContainerStyle={mapStyles} zoom={15} center={coordinates}>
            <Marker position={coordinates} />
          </GoogleMap>
        </LoadScript>
      </Box>
    </Box>
  );
};

export default Oficinas;
