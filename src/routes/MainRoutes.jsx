import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Recipes from "../pages/Recipes";
import About from "../pages/About";
import MainLayout from "../app/layouts/MainLayout";
import Create from "../pages/Create";
import RecipeDetail from "../pages/RecipeDetail";

export const routes = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/recipes",
        element: <Recipes />,
      },
      {
        path: "/recipes/:id",
        element: <RecipeDetail /> ,
      },
      {
        path: "/create",
        element: <Create />,
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
]);
