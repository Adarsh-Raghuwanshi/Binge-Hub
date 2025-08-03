import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name: "app",
    initialState: {
        sidebarOpen: true,
        searchCache: {},
        videoList: null,
    },

    reducers: {
        setSidebarOpen: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
        setSearchCache: (state, action) => {
            state.searchCache = {...state.searchCache, ...action.payload};
        },
        setVideoList: (state, action) => {
            state.videoList = action.payload;
        }
    }
})

export const { setSidebarOpen, setSearchCache, setVideoList } = appSlice.actions;
export default appSlice.reducer;