import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Root = () => {
  return (
    <div>
      <NavLink to={"/"}>Home</NavLink>
      <Outlet />
    </div>
  );
};

export default Root;
