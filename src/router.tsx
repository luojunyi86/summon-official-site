import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { Home } from "./pages/Home";
import { SummonSpace } from "./pages/SummonSpace";
import { OurWayOfSkating } from "./pages/OurWayOfSkating";
import { Community } from "./pages/Community";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
import { VenueRules } from "./pages/VenueRules";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "summon-space", element: <SummonSpace /> },
      { path: "summon-space/venue-rules", element: <VenueRules /> },
      { path: "our-way-of-skating", element: <OurWayOfSkating /> },
      { path: "community", element: <Community /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> }
    ]
  }
]);
