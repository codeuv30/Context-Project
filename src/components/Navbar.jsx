import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const NAV_LINKS = [
    {
      path: "/",
      label: "Home",
    },
    {
      path: "/recipes",
      label: "Recipes",
    },
    {
      path: "/about",
      label: "About",
    },
    {
      path: "/create",
      label: "Create",
    },
  ];

  return (
    <nav className="flex justify-around items-center gap-10 font-semibold py-2 px-3 rounded-md bg-[#25344969]">
      {NAV_LINKS.map((elem) => (
        <NavLink
          key={elem.path}
          to={elem.path}
          className={({ isActive }) =>
            `group relative px-1 py-1 ${
              isActive ? "text-[#e1d6c6] font-bold" : ""
            }`
          }
        >
          {({ isActive }) => (
            <>
              {elem.label}
              <span
                className={`absolute left-0 bottom-0.5 h-px w-full bg-current origin-center transition-transform duration-300 ease-out ${
                  isActive
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;