
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import themeReducer from "./themeSlice";
import feedReducer from "./feedSlice"

const appStore = configureStore({
    reducer: {
        user: userReducer,
        theme: themeReducer,
        feed: feedReducer
    },
});

export default appStore;
