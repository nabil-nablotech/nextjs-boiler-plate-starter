import { gql } from "@apollo/client";


export const QUERY_GET_SAMPLE_FEATURES = gql`
  query GetSampleFeatures($limit: PaginationInput) {
    sampleFeatures(limit: $limit) {
      id
      name
    }
  }
`;

export const SAVE_SAMPLE_FEATURE = gql`
mutation saveSampleFeature($sampleFeature: ISampleFeatureDto!) {
	saveSampleFeature (sampleFeature: $sampleFeature) {
		id
		name
	}
}
`;
