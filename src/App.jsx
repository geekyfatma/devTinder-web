import { BrowserRouter, Route, Routes } from "react-router-dom";


import React from "react";
import Body from "./layouts/Body";
import Login from "./pages/Login";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Body />}
          >
            <Route
              path="/login"
              element={<Login />}
            >
            </Route>

          </Route>
        </Routes>
      </BrowserRouter>

    </>
  );
}

export default App;