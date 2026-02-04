import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { sampleFeatureReducer,sampleFeatureApi } from "@features/sample-feature";
import { authReducer } from "@/src/features/auth";

export const store = configureStore({
    reducer: {
        //api
        [sampleFeatureApi.reducerPath]: sampleFeatureApi.reducer,
        //slices
        sampleFeature: sampleFeatureReducer,
        auth: authReducer,
    },
    // Adding the api middleware enables caching, invalidation, polling,
    // and other useful features of `rtk-query`.
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(sampleFeatureApi.middleware),
});

// Infer the `RootState` type from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Export the AppDispatch type for use in components
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector