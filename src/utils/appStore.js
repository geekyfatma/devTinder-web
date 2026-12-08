
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import themeReducer from "./themeSlice";
import feedReducer from "./feedSlice"
import connectionReducer from "./connectionSlice";

const appStore = configureStore({
    reducer: {
        user: userReducer,
        theme: themeReducer,
        feed: feedReducer,
        connections: connectionReducer
    },
});

export default appStore;
