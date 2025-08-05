import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import FormGroup from '@mui/material/FormGroup';
import Badge, { badgeClasses } from '@mui/material/Badge';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useResponsive } from 'src/hooks/use-responsive';

import Logo from 'src/components/logo';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import NavMobile from './nav/mobile';
import NavDesktop from './nav/desktop';
import { HEADER } from '../config-layout';
import { navConfig } from './config-navigation';
import HeaderShadow from '../common/header-shadow';

// ----------------------------------------------------------------------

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
          '#fff',
        )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
      }
      ,
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#aab4be',
        /* ...theme.applyStyles('dark', {
          backgroundColor: '#8796A5',
        }), */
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
        '#fff',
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

export default function Header() {

  const settings = useSettingsContext();

  const mdUp = useResponsive('up', 'md');

  const offsetTop = useOffSetTop(HEADER.H_DESKTOP);

  return (
    <AppBar sx={{ backgroundColor: settings.themeMode === 'light' ? 'white' : '#181c23' }}>
      <Toolbar>
        <Container sx={{ height: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} maxWidth="xl">
          <Badge
            sx={{
              [`& .${badgeClasses.badge}`]: {
                top: 8,
                right: -16,
              },
            }}
          >
            <Logo />
          </Badge>

          <Stack direction="row" justifyContent="center" sx={{ flexGrow: 1 }}>
            {mdUp && <NavDesktop data={navConfig} />}
          </Stack>

          <Stack alignItems="flex-end" direction={{ xs: 'row', md: 'row-reverse' }} >
            <Stack direction="row" spacing={2} alignItems="center">
              <Box component="a" href="mailto:atencionclientes.cobranzamantenimiento@gph.mx">
                <Iconify
                  icon="famicons:mail-outline"
                  width={30}
                  sx={{
                    color: settings.themeMode === 'light' ? 'black' : 'white',
                  }}
                />
              </Box>
              <Box component="a" href="tel:4428531176">
                <Iconify
                  icon="iconamoon:phone-light"
                  width={30}
                  sx={{
                    color: settings.themeMode === 'light' ? 'black' : 'white',
                  }}
                />
              </Box>

            </Stack>
            <FormGroup>
              <FormControlLabel
                control={<MaterialUISwitch defaultChecked
                  onClick={() =>
                    settings.onUpdate('themeMode', settings.themeMode === 'light' ? 'dark' : 'light')
                  }
                />}
                label=""
                sx={{ ml: !mdUp ? 2 : 0 }}
              />
            </FormGroup>

            {!mdUp && <NavMobile data={navConfig} />}
          </Stack>
        </Container>
      </Toolbar>

      {offsetTop && <HeaderShadow />}
    </AppBar>

  );
}
