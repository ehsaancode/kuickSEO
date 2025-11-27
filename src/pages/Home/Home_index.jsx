import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import { ScreenWidthContext } from "../../routes/index";
import Home_desktop from "./Home_desktop";


const Home = () => {
   const screenWidth = useContext(ScreenWidthContext);
   if (screenWidth >= 800) {
      return <Home_desktop/>;
    } else {
      return <Home_desktop/>;
    }
};

export default Home;
