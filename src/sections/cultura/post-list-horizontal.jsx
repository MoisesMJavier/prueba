import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import Pagination from '@mui/material/Pagination';

import { PostItemSkeleton } from './post-skeleton';
import PostItemHorizontal from './post-item-horizontal';

// ----------------------------------------------------------------------

export default function PostListHorizontal({ posts, loading }) {

  const [page, setPage] = useState(1);
  const [searchTerm] = useState('');
  const itemsPerPage = 6;

  // Filtrar la lista por el título basado en el término de búsqueda
  const filteredList = posts.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcular cuántas páginas necesitas para la lista filtrada
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  // Obtener los elementos para la página actual de la lista filtrada
  const currentItems = filteredList.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const renderSkeleton = (
    <>
      {[...Array(16)].map((_, index) => (
        <PostItemSkeleton key={index} variant="horizontal" />
      ))}
    </>
  );

  const renderList = (
    <>
      {
        currentItems.map((post) => (
          <PostItemHorizontal key={post.id} post={post} />
        ))
      }

    </>
  );

  return (
    <>
      <Typography
        p={3}
        variant="h4"
        align="center"
        gutterBottom
        style={{ marginBottom: '16px' }}
      >
        CULTURA CONDOMINAL
      </Typography>
      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        }}
      >
        {loading ? renderSkeleton : renderList}
      </Box>

      {filteredList.length > 0 && (
        <Grid item xs={12} p={5} style={{ display: 'flex', justifyContent: 'center' }} >
          <Pagination count={totalPages} page={page} onChange={handlePageChange} />
        </Grid>
      )}
    </>
  );
}

PostListHorizontal.propTypes = {
  loading: PropTypes.bool,
  posts: PropTypes.array,
};
