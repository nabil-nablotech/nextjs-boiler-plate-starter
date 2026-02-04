/* eslint-disable */
// @ts-nocheck
// Remove this in real case to enable linting
import { useEffect, useState } from "react";
import { useLazyGetSampleFeaturesQuery, useSaveSampleFeatureMutation } from "../api/sample.api";
import { addSampleFeatures, selectSampleFeatures } from "../store/sampleFeatureSlice";
import { useAppDispatch, useAppSelector } from "@/src/shared/store";
import { useLazyQuery, useMutation } from "@apollo/client/react";
import { QUERY_GET_SAMPLE_FEATURES, SAVE_SAMPLE_FEATURE } from "../api/sample.gql";


export const useSampleFeatures = () => {

    //#region STATE
    const [count, setCount] = useState(0);
    //#endregion

    //#region REDUX STATE
    const dispatch = useAppDispatch();
    const sampleFeatures = useAppSelector(selectSampleFeatures);
    //#endregion

    //#region RTK_QUERY
    const [getSampleFeatures, { data: sampleFeaturesData, isFetching: isLoadingSampleFeatures, isSuccess: isSampleFeaturesDataFetched }]
        = useLazyGetSampleFeaturesQuery();
    const [saveSampleFeatureRestAPI, { data: sampleFeatureData, isLoading: isLoadingSaveSampleFeature, isSuccess: isSaveSampleFeatureSuccess }] = useSaveSampleFeatureMutation();
    //#endregion

    //#region GRAPHQL_QUERY
    const [getSampleFeaturesGQL, { loading: isLoadingSampleFeaturesGQL, data: sampleFeaturesDataGQL, error: isErrorSampleFeaturesGQL }] = useLazyQuery(QUERY_GET_SAMPLE_FEATURES, {
        variables: { limit: { top: 10, skip: 0 } },
    });
    const [saveSampleFeatureGQL, { data, loading, error }] = useMutation(SAVE_SAMPLE_FEATURE);
    //#endregion

    //#region FUNCTIONS
    const loadSampleFeatures = (isGraphQL: boolean = false) => {
        if (isGraphQL) {
            getSampleFeaturesGQL();
        } else {
            getSampleFeatures();
        }
    }

    const saveSampleFeature = async (isGraphQL: boolean = false) => {
        if (isGraphQL) {
            try {
                const result = await saveSampleFeatureGQL({ variables: { sampleFeature: { id: "1", name: "Test" } } });
                console.log("result", result);
            } catch (error) {
                console.error("error", error);
            }
        } else {
            saveSampleFeatureRestAPI({ id: "1", name: "Test" });
        }
    }
    //#endregion


    //#region LIFECYCLE
    useEffect(() => {
        loadSampleFeatures(false);
        loadSampleFeatures(true);
    }, []);

    useEffect(() => {
        if (sampleFeaturesData && isSampleFeaturesDataFetched && !isLoadingSampleFeatures) {
            dispatch(addSampleFeatures(sampleFeaturesData));
        }
    }, [sampleFeaturesData, isLoadingSampleFeatures, isSampleFeaturesDataFetched]);

    useEffect(() => {
        if (sampleFeaturesDataGQL && !isErrorSampleFeaturesGQL && !isLoadingSampleFeatures) {
            dispatch(addSampleFeatures(sampleFeaturesDataGQL));
        }
    }, [sampleFeaturesDataGQL, isLoadingSampleFeaturesGQL, isErrorSampleFeaturesGQL]);
    //#endregion



    return { sampleFeaturesData, saveSampleFeature };
}
