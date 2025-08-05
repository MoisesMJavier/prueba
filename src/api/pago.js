import useSWR from 'swr';
import { useMemo } from 'react';

import { endpoints, fetcherGet, fetcherPost, fetcherFormData } from 'src/utils/axios';

// ----------------------------------------------------------------------

export function useGetConceptos(object) {
  const params = new URLSearchParams(object).toString();
  const URL = `${endpoints.init_pagos}?${params}`;

  const { data, isLoading, error, isValidating, mutate } = useSWR([URL, {}], fetcherGet);

  const memoizedValue = useMemo(
    () => ({
      data: data || [],
      conceptosLoading: isLoading,
      conceptosError: error,
      conceptosValidating: isValidating,
      conceptosEmpty: !isLoading && !data?.length,
      getConceptos: mutate,
    }),
    [data, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}

export function useGetCondominios(desarrollo) {
  const URL = [endpoints.get_condominios];

  const shouldFetch = desarrollo !== '';

  const {
    data,
    mutate: revalidate,
    isLoading,
    error,
    isValidating,
  } = useSWR(shouldFetch ? [URL, desarrollo] : null, ([url, dev]) =>
    fetcherPost(url, 'desarrollo', dev)
  );

  const memoizedValue = useMemo(
    () => ({
      data: data || [],
      benefitsLoading: isLoading,
      benefitsError: error,
      benefitsValidating: isValidating,
      benefitsEmpty: !isLoading && !data?.data?.length,
      benefitsMutate: revalidate,
    }),
    [data, error, isLoading, isValidating, revalidate]
  );

  return memoizedValue;
}

export function getReferencia(datavalue) {
  const URL = [endpoints.get_referenciaCM];
  // Envía la referencia como texto plano
  return fetcherFormData(URL, datavalue);
}

export function usePostDataRef(datavalue) {
  const URL = [endpoints.plan_pagoGPH_online];

  const shouldFetch = datavalue !== '';

  const {
    data,
    mutate: revalidate,
    isLoading,
    error,
    isValidating,
  } = useSWR(shouldFetch ? [URL, datavalue] : null, ([url, dev]) => fetcherPost(url, null, dev));

  const memoizedValue = useMemo(
    () => ({
      data: data || [],
      benefitsLoading: isLoading,
      benefitsError: error,
      benefitsValidating: isValidating,
      benefitsEmpty: !isLoading && !data?.data?.length,
      benefitsMutate: revalidate,
    }),
    [data, error, isLoading, isValidating, revalidate]
  );

  return memoizedValue;
}

export function getPlanPagos(referencia) {
  const URL = [endpoints.plan_pagoGPH_online];
  return fetcherFormData(URL, referencia);
}
