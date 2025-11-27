import React, { useState, useEffect, createContext } from "react";
import { useRoutes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SEO from "../qlib/SEO";
import { seoContentValue } from "../utils/seoConstants";

// ✅ Create context here (no separate file)
export const ScreenWidthContext = createContext();

// ✅ Layouts
import DefaultLayout from "../layouts/defaultlayout/index";


// ✅ Pages
import Home from "../pages/Home/Home_index";

function AppRoutes() {
const [screenWidth, setScreenWidth] = useState(window.innerWidth);

useEffect(() => {
const handleResize = () => setScreenWidth(window.innerWidth);
window.addEventListener("resize", handleResize);
return () => window.removeEventListener("resize", handleResize);
}, []);

const routes = useRoutes([
{
element:
<DefaultLayout />,
children: [{ path: "/", element:
<Home /> }],
},
{
element:
<DefaultLayout />,
children: [{ path: "/Home", element:
<Home /> }],
},
]);

return (
<HelmetProvider>
  <SEO {...seoContentValue} />
  <ScreenWidthContext.Provider value={screenWidth}>
    {routes}
  </ScreenWidthContext.Provider>
</HelmetProvider>
);
}

export default AppRoutes;