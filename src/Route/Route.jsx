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
import GardeningToolsSection from "../pages/GardeningToolsSection";
import WorkshopsSection from "../pages/WorkshopsSection";
import Error404 from "../pages/error404";

const route = createBrowserRouter([
  // 1st
  {
    path: "/",
    Component: HomeLayout,
    errorElement: <Error404></Error404>,
    children: [
      {
        path: "",
        Component: Featured,
        children: [
          {
            index: true,
            Component: FeaturedGardeners,
            loader: () => fetch("https://gardening-community-and-resource-hub-server.vercel.app/active-gardens"),
          },
          {
            path: "/topTandingTips",
            element: <TopTansingTips></TopTansingTips>,
            loader: () => fetch("https://gardening-community-and-resource-hub-server.vercel.app/topTrendingTips"),
          },
          {
            path:'/gardeninggtools-section',
            element:<GardeningToolsSection></GardeningToolsSection>
          },
          {
            path:'/Workshops-section',
            element: <WorkshopsSection></WorkshopsSection>
          }
        ],
      },
    ],
  },
  // 2nd
  {
    path: "/share-tip",
    element: <PrivateRoute><ShareAGardenTips></ShareAGardenTips></PrivateRoute>,
    errorElement: <Error404></Error404>, 
  },
  //   3rd
  {
    path: "/exploreGardenars",
    element: <ExploreGarden></ExploreGarden>,
    errorElement: <Error404></Error404>,
    loader: ()=>fetch('https://gardening-community-and-resource-hub-server.vercel.app/all-tips')
  },
  //  4th
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    errorElement: <Error404></Error404>,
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
    errorElement: <Error404></Error404>,
    loader: () => fetch("https://gardening-community-and-resource-hub-server.vercel.app/tips"),
  },
  // 6th
  {
    path: "/tips-detail-page/:id",
    element: <PrivateRoute><TipsDetailPage></TipsDetailPage></PrivateRoute>,
    errorElement: <Error404></Error404>,
    loader: () => fetch("https://gardening-community-and-resource-hub-server.vercel.app/tips"),
  },
  // 7th
  {
    path: '/my-tips',
    element: <PrivateRoute><MyTips></MyTips></PrivateRoute>,
    errorElement: <Error404></Error404>,
    loader: ()=> fetch('https://gardening-community-and-resource-hub-server.vercel.app/all-tips')
  },
  // 8th
  {
    path: '/edit/:id',
    element:<EditPage></EditPage>,
    errorElement: <Error404></Error404>,
    loader: ({params})=> fetch(`https://gardening-community-and-resource-hub-server.vercel.app/all-tips/${params.id}`)
  }
 
]);

export default route;
