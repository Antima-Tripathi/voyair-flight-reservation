import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  const location = useLocation();

  // Pages where we DON'T want to show Navbar/Footer
  const hideNavPaths = ["/login", "/signup"];

  const hideNav = hideNavPaths.includes(location.pathname);

  return (
    <>
      {!hideNav && <Navbar />}
      <Outlet /> {/* Page content */}
      {!hideNav && <Footer />}
    </>
  );
}

export default MainLayout;
