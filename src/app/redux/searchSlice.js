import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchedLocation: "", // e.g. "Agra, India"
  latitude: null,
  longitude: null,
  attractions: [], // array of tourist attraction objects
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchResults: (state, action) => {
      const { searchedLocation, latitude, longitude, attractions } = action.payload;
      state.searchedLocation = searchedLocation;
      state.latitude = latitude;
      state.longitude = longitude;
      state.attractions = attractions;
      state.loading = false;
      state.error = null;
    },
    clearSearch: (state) => {
      state.searchedLocation = "";
      state.latitude = null;
      state.longitude = null;
      state.attractions = [];
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setLoading, setError, setSearchResults, clearSearch } =
  searchSlice.actions;

export default searchSlice.reducer;
