import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ISampleFeatureDto } from "../types/ISampleFeature";
import { RootState } from "@shared/store";

interface ISampleFeatureState {
  sampleFeatures: ISampleFeatureDto[],
}

const initialState: ISampleFeatureState = {
  sampleFeatures: [],
};

export const sampleFeatureSlice = createSlice({
  name: "sampleFeature",
  initialState: initialState,
  reducers: {
    addSampleFeatures: (state, action: PayloadAction<ISampleFeatureDto[]>) => {
      state.sampleFeatures = action.payload;
    },
  },
});

/* Export actions */
export const { addSampleFeatures } = sampleFeatureSlice.actions;

/*Export selectors */
export const selectSampleFeatures = (state: RootState) => state.sampleFeature.sampleFeatures;

/* export the reducer */
export default sampleFeatureSlice.reducer;