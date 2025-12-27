import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// -----------------------------
// ASYNC THUNKS
// -----------------------------

export const getAllBiodata = createAsyncThunk(
  "biodata/getDetails",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/profiles");
      // console.log(data);
      
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// 8️⃣ GET SINGLE BIODATA
export const getSingleBiodata = createAsyncThunk(
  "biodata/getSingle",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/api/v1/profile/${id}`);
      return data.profile; // IMPORTANT
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const filterBiodata = createAsyncThunk(
  "biodata/filter",
  async ({ minAge, maxAge, gender, division }, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        `/api/v1/profile?minAge=${minAge}&maxAge=${maxAge}&gender=${gender}`
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const createBiodata = createAsyncThunk(
  "biodata/createProfile",
  async (profileData, { rejectWithValue }) => {
    try {
      const config = { headers: { "Content-Type": "multipart/form-data" } };
      const { data } = await axios.post("/api/v1/profile", profileData, config);
      return data.profile;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateBiodata = createAsyncThunk(
  "biodata/updateProfile",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(`/api/v1/profile/${id}`, formData);
      return data.profile;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteBiodata = createAsyncThunk(
  "biodata/deleteProfile",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/v1/profile/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// 6️⃣ FETCH SIMILAR BIODATA (needed for BioDataDetails.jsx)
export const fetchSimilarBiodata = createAsyncThunk(
  "biodata/fetchSimilar",
  async (gender, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/api/v1/biodata/similar/${gender}`);
      return data.similar;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// 7️⃣ ADD FAVORITE
export const addFavorite = createAsyncThunk(
  "biodata/addFavorite",
  async (info, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`/api/v1/favorites`, info);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// -----------------------------
// SLICE
// -----------------------------

const profileSlice = createSlice({
  name: "biodata",
  initialState: {
    profiles: [],
    singleProfile: null,   

    profilesCount: 0,
    similar: [],
    favorites: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET ALL
      .addCase(getAllBiodata.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllBiodata.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = action.payload.profiles;

        state.profilesCount = action.payload.profilesCount;
      })
      .addCase(getAllBiodata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET SINGLE BIODATA
.addCase(getSingleBiodata.pending, (state) => {
  state.loading = true;
  state.singleProfile = null;
})
.addCase(getSingleBiodata.fulfilled, (state, action) => {
  state.loading = false;
  state.singleProfile = action.payload;
})
.addCase(getSingleBiodata.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})

     
      // CREATE
      .addCase(createBiodata.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBiodata.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles.push(action.payload);
      })
      .addCase(createBiodata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateBiodata.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateBiodata.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.profiles.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index !== -1) {
          state.profiles[index] = action.payload;
        }
      })
      .addCase(updateBiodata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteBiodata.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteBiodata.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = state.profiles.filter(
          (profile) => profile._id !== action.payload
        );
      })
      .addCase(deleteBiodata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

        // SIMILAR BIODATA
      .addCase(fetchSimilarBiodata.fulfilled, (state, action) => {
        state.similar = action.payload;
      })

      // ADD FAVORITE
      .addCase(addFavorite.fulfilled, (state, action) => {
        state.favorites.push(action.payload);
      });
      
  },
});

export default profileSlice.reducer;
