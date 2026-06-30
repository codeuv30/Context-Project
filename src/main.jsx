import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { routes } from "./routes/MainRoutes.jsx";

createRoot(document.getElementById("root")).render(
  <RouterProvider router={routes}>
    <ToastContainer />
    <App />
  </RouterProvider>,
);
