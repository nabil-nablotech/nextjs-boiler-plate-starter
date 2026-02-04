import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/src/shared/base';
import { ISampleFeatureDto } from '../types/ISampleFeature';

// Define a service using a base URL and expected endpoints
export const sampleFeatureApi = createApi({
  reducerPath: 'sampleFeatureApi',
  baseQuery: axiosBaseQuery(),
  endpoints: (build) => ({
    getSampleFeatures: build.query<ISampleFeatureDto[], void>({
      query: () => ({ url: `sample-feature`, method: 'get' }),
    }),
    getSampleFeatureById: build.query<ISampleFeatureDto, string>({
      query: (data) => ({ url: `sample-feature/${data}`, method: 'get' }),
    }),
    saveSampleFeature: build.mutation<ISampleFeatureDto, ISampleFeatureDto>({
      query: (data) => ({ url: `sample-feature/${data.id}`, method: 'post' }),
    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetSampleFeatureByIdQuery, useGetSampleFeaturesQuery, useLazyGetSampleFeatureByIdQuery, useLazyGetSampleFeaturesQuery, useSaveSampleFeatureMutation } = sampleFeatureApi

