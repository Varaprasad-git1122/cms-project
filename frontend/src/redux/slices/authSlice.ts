import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthState {
  user: User | null;
  hasCheckedSession: boolean;
}

const initialState: AuthState = {
  user: null,
  hasCheckedSession: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
      state.hasCheckedSession = true;
    },
    clearUser(state) {
      state.user = null;
      state.hasCheckedSession = true;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;