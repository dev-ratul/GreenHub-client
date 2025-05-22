import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import HomeLayout from "./Layout/HomeLayout";
import FeaturedGardeners from "./component/FeaturedGardeners";
import TopTansingTips from "./pages/TopTansingTips";
import Featured from "./component/Featured ";
import ExploreGarden from "./component/ExploreGarden";
import route from "./Route/Route";
import AuthProvider from "./Provider/AuthProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={route}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
