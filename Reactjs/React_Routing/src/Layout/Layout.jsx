import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <Navbar />

      <main className="p-8 text-5xl font-semibold flex justify-center items-center gap-10">
        {/* Content Should be display here after clicking on the each link */}
        <div className="w-[1000px] h-[500px] bg-teal-500">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
