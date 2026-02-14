import RootLayouts from "@/LayOuts/RootLayouts";
import Home from "../Pages/Home";
import { createBrowserRouter } from "react-router";
import NotFound from "@/components/section/NotFound";
import History from "@/components/section/History";
import UserDetails from "@/components/section/UserDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "history",
        Component: History
      },
      {
        path: "users/:id",
        Component: UserDetails
      },
      {
        path: "*",
        Component: NotFound
      }
    ]
  },
]);

export default router;