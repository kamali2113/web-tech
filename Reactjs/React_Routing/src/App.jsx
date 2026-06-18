import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Service from "./pages/Service";
import About from "./pages/About";
import Layout from "./layout/Layout";
import Parent from "./PerformanceOptimazationTechniques/Parent";
import USeMemoHook from "./PerformanceOptimazationTechniques/UseMemoHook";

const App = () => {
  return (
    <>
      {/* <BrowserRouter> */}
      {/* <Routes> */}
      {/* Parent Route */}
      {/* <Route path="/" element={<Layout />}> */}
      {/* Child Routes */}
      {/* <Route index={true} element={<Home />} /> */}
      {/* <Route path="/services" element={<Services />} /> */}
      {/* <Route path="/about" element={<About />} /> */}
      {/* <Route path="*" element={<h1>404! Page Not Found</h1>} /> */}
      {/* </Route> */}
      {/* </Routes> */}
      {/* </BrowserRouter> */}

      {/* Provide the routes */}
      {/* <RouterProvider router={myRoutes} /> */}

       {/* <Parent/> */}
       <USeMemoHook/>
    </>
  );
};

export default App;
