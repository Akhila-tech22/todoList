import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const userRegister = createAsyncThunk(
  "user/register",
  async (credential, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://localhost:3000/register", credential);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Internal server error");
    }
  }
);


export const userLogin = createAsyncThunk(
  "user/login",
  async (credential, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://localhost:3000/login", credential);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Internal server error");
    }
  }
);

const safeParse = (value) => {
  try {
    return value && value !== "undefined" ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const userSlice = createSlice({
  name: "user",
  initialState: {
   user: safeParse(localStorage.getItem("user")),
  token: safeParse(localStorage.getItem("token")),
  loading: false,
  error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder

      //  REGISTER
      .addCase(userRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        const { user, token } = action.payload;

        state.user = user;
        state.token = token;

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", JSON.stringify(token));

      })
      .addCase(userRegister.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //LOGIN 
      .addCase(userLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        const { user, token } = action.payload;

        state.user = user;
        state.token = token;

        
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", JSON.stringify(token));
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;