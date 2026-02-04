import { User } from "@/src/domain/models";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@shared/store";

interface AuthState {
  isLoggedIn: boolean,
  user: User | null,
}

const initialState: AuthState = {
  isLoggedIn: false,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setIsLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
  },
});

/* Export actions */
export const { setIsLoggedIn, setUser } = authSlice.actions;

/*Export selectors */
export const selectIsLoggedIn = (state: RootState) => state.auth.isLoggedIn;
export const selectUser = (state: RootState) => state.auth.user;

/* export the reducer */
export default authSlice.reducer;