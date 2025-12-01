import React from "react";
import Header from "../Components/Header";
import { Outlet } from "react-router";

const ROot = () => {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
    </div>
  );
};

export default ROot;
