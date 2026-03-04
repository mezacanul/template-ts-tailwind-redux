import { createSlice } from "@reduxjs/toolkit";

export const defaultSlice = createSlice({
    name: "default",
    initialState: {
        value: 0,
    },
    reducers: {
        setValue: (state, action) => {
            state.value = action.payload;
        },
    },
});

export const { setValue } = defaultSlice.actions;

export default defaultSlice.reducer;
