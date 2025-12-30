import { configureStore } from "@reduxjs/toolkit";
import { viewAllReducer } from "./Slices/viewAllSlice";

export const store = configureStore({
  reducer: {
    viewAll: viewAllReducer,
  },
});
