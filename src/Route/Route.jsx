import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Featured from "../component/Featured ";
import FeaturedGardeners from "../component/FeaturedGardeners";
import TopTansingTips from "../pages/TopTansingTips";
import ExploreGarden from "../component/ExploreGarden";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../component/Login";
import Register from "../component/Register";
import ShareAGardenTips from "../component/ShareAGardenTips";
import BrowserTips from "../component/BrowserTips";
import TipsDetailPage from "../pages/TipsDetailPage";
import PrivateRoute from "../Provider/PrivateRoute";
import MyTips from "../component/MyTips";
import EditPage from "../pages/EditPage";

const route = createBrowserRouter([
  // 1st
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "",
        Component: Featured,
        children: [
          {
            index: true,
            Component: FeaturedGardeners,
            loader: () => fetch("http://localhost:3000/active-gardens"),
          },
          {
            path: "/topTandingTips",
            element: <TopTansingTips></TopTansingTips>,
            loader: () => fetch("http://localhost:3000/topTrendingTips"),
          },
        ],
      },
    ],
  },
  // 2nd
  {
    path: "/share-tip",
    element: <ShareAGardenTips></ShareAGardenTips>,
  },
  //   3rd
  {
    path: "/exploreGardenars",
    element: <ExploreGarden></ExploreGarden>,
    loader: ()=>fetch('http://localhost:3000/all-tips')
  },
  //  4th
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  // 5th
  {
    path: "/browser-tips",
    element: <BrowserTips></BrowserTips>,
    loader: () => fetch("http://localhost:3000/tips"),
  },
  // 6th
  {
    path: "/tips-detail-page/:id",
    element: <PrivateRoute><TipsDetailPage></TipsDetailPage></PrivateRoute>,
    loader: () => fetch("http://localhost:3000/tips"),
  },
  // 7th
  {
    path: '/my-tips',
    element: <MyTips></MyTips>,
    loader: ()=> fetch('http://localhost:3000/all-tips')
  },
  // 8th
  {
    path: '/edit/:id',
    element:<EditPage></EditPage>,
    loader: ({params})=> fetch(`http://localhost:3000/all-tips/${params.id}`)
  }
 
]);

export default route;
