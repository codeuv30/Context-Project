import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Recipes from "../pages/Recipes";
import About from "../pages/About";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/recipes",
        element: <Recipes />
    },
    {
        path: "/about",
        element: <About />
    }
])