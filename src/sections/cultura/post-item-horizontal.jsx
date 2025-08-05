import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { fDate } from 'src/utils/format-time';

import Label from 'src/components/label';
import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';


// ----------------------------------------------------------------------

export default function PostItemHorizontal({ post }) {

  const tema = useTheme();

  const smUp = useResponsive('up', 'sm');

  const {
    title,
    publish,
    coverUrl,
    createdAt,
    description,
  } = post;

  return (
    <Stack component={Card} direction="row" sx={{ backgroundColor: tema.palette.mode !== 'dark' && '#F1F1F1' }}>
      <Stack
        sx={{
          p: (theme) => theme.spacing(3, 3, 2, 3),
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Label variant="soft" color={(publish === 'published' && 'info') || 'default'}>
            {publish}
          </Label>

          <Box component="span" sx={{ typography: 'caption', color: 'text.disabled' }}>
            {fDate(createdAt)}
          </Box>
        </Stack>

        <Stack spacing={1} flexGrow={1}>
          <Link color="inherit" component={RouterLink} href={paths.cultura.details(title)}>
            <TextMaxLine variant="subtitle2" line={2}>
              {title}
            </TextMaxLine>
          </Link>

          <TextMaxLine variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </TextMaxLine>
        </Stack>
      </Stack>

      {smUp && (
        <Box
          sx={{
            width: 220,
            height: 220,
            position: 'relative',
            flexShrink: 0,
            p: 1,
          }}
        >
          <Image alt={title} src={coverUrl} sx={{ height: 1, borderRadius: 1.5 }} />
        </Box>
      )}
    </Stack>
  );
}

PostItemHorizontal.propTypes = {
  post: PropTypes.shape({
    author: PropTypes.object,
    coverUrl: PropTypes.string,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
    description: PropTypes.string,
    publish: PropTypes.string,
    title: PropTypes.string,
    totalComments: PropTypes.number,
    totalShares: PropTypes.number,
    totalViews: PropTypes.number,
  }),
};
