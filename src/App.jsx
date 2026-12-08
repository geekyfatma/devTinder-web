
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider, useSelector } from "react-redux";

import Body from "./layouts/Body";
import Login from "./pages/Login";
import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import appStore from "./utils/appStore";
import Connection from "./pages/Connection";
import Request from "./pages/Request";

const AppContent = () => {
    const theme = useSelector((store) => store.theme.mode);

    return (
        <div
            data-theme={`devtinder-${theme}`}
            className="min-h-screen bg-base-100 text-base-content"
        >
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Body />}>
                        <Route path="feed" element={<Feed />} />
                        <Route path="login" element={<Login />} />
                        <Route path="profile" element={<Profile />} />
                        <Route path="connection" element={<Connection />} />
                        <Route path="request" element={<Request />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
};

function App() {
    return (
        <Provider store={appStore}>
            <AppContent />
        </Provider>
    );
}

export default App;
