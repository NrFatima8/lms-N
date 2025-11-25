import React from "react";
import { Outlet } from "react-router-dom";
import Navbare from "../../components/educator/Navbare";
import Sidebar from "../../components/educator/Sidebar";
import Footer from "../../components/educator/Footer";

const Educator = () => {
  return (
    <div className="text-default bg-white min-h-screen">
      <Navbare />
      <div className="flex">
        <Sidebar />
        <div className="flex-1">{<Outlet />}</div>
      </div>
      <Footer />
    </div>
  );
};

export default Educator;
