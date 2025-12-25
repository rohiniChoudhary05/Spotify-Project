import { createSlice } from "@reduxjs/toolkit";
const AuthSlice = createSlice({
  name: "Auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("log user")) || null,
  },
  reducers: {
    UserAdd: (state, action) => {
      state.user = action.payload;
    },
    RemoveUser: (state) => {
      state.user = null;
      localStorage.removeItem("log user");
    },
  },
});

export const { UserAdd, RemoveUser } = AuthSlice.actions;

export default AuthSlice.reducer;
