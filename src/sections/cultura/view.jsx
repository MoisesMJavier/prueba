import { useState } from 'react';
import orderBy from 'lodash/orderBy';

import Container from '@mui/material/Container';

import { useGetPosts } from 'src/api/blog';

// import { useSettingsContext } from 'src/components/settings';

import PostListHorizontal from './post-list-horizontal';

// ----------------------------------------------------------------------

const defaultFilters = {
  publish: 'all',
};

// ----------------------------------------------------------------------

export default function CulturaView() {
  // const settings = useSettingsContext();

  const [sortBy /* setSortBy */] = useState('latest');

  const [filters /* setFilters */] = useState(defaultFilters);

  const { posts, postsLoading } = useGetPosts();

  const dataFiltered = applyFilter({
    inputData: posts,
    filters,
    sortBy,
  });

  return (
    <Container maxWidth="lg">
      <PostListHorizontal posts={dataFiltered} loading={postsLoading} />
    </Container>
  );
}

// ----------------------------------------------------------------------

const applyFilter = ({ inputData, filters, sortBy }) => {
  const { publish } = filters;

  if (sortBy === 'latest') {
    inputData = orderBy(inputData, ['createdAt'], ['desc']);
  }

  if (sortBy === 'oldest') {
    inputData = orderBy(inputData, ['createdAt'], ['asc']);
  }

  if (sortBy === 'popular') {
    inputData = orderBy(inputData, ['totalViews'], ['desc']);
  }

  if (publish !== 'all') {
    inputData = inputData.filter((post) => post.publish === publish);
  }

  return inputData;
};
