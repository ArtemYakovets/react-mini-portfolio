import { Routes, Route } from "react-router-dom";

import AboutMe from "./pages/AboutMe";
import MyCity from "./pages/MyCity";
import MyFuture from "./pages/MyFuture";

function AppRoutes() {

  return (

    <Routes>

      <Route
        path="/"
        element={<AboutMe />}
      />

      <Route
        path="/my-city"
        element={<MyCity />}
      />

      <Route
        path="/my-future"
        element={<MyFuture />}
      />

    </Routes>

  );
}

export default AppRoutes;