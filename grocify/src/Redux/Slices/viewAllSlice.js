import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  viewAll: false,
};

const viewAllSlice = createSlice({
  name: "viewAll",
  initialState,
  reducers: {
    toggleViewAll(state) {
      state.viewAll = !state.viewAll;
    },
  },
});

export const { toggleViewAll } = viewAllSlice.actions;
export const viewAllReducer = viewAllSlice.reducer;
