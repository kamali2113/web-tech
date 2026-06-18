import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full h-20 bg-white flex justify-between items-center shadow-xl px-10">
      
      <aside>
        <h1 className="text-3xl font-semibold ">
          BrowserRouter <span className="text-amber-600">Routing</span>
        </h1>
      </aside>

      <nav className="w-[50%] h-full flex justify-evenly items-center">
        <ul className="w-full h-full flex justify-evenly items-center ">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${isActive ? "bg-amber-600 text-white" : ""} px-4 py-2 rounded cursor-pointer font-semibold text-xl`}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/services"}
              className="text-xl font-semibold bg-amber-600 text-white py-2 px-4 rounded cursor-pointer"
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/about"}
              className="text-xl font-semibold bg-amber-600 text-white py-2 px-4 rounded cursor-pointer"
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
