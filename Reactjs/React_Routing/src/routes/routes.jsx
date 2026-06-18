//! This file is routes configuration file for React application.
//? 2nd Way of Routing: createBrowserRouter() - Modern Way

import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import About from "../pages/About";
import Services from "../pages/Services";
import Home from "../pages/Home";
import Login from "../components/Login";
import Register from "../components/Register";

const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        // path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "*",
        element: <h1>404! Page Not Found</h1>,
      },
    ],
  },
]);

export default myRoutes;
