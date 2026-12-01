import "@fontsource/shippori-mincho-b1/700.css";
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import MySign from "./pages/MySign";
import NotFound from "./pages/NotFound";
import Omikuji from "./pages/Omikuji";

// All pages share the Layout (header, menu, footer)
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "my-sign", element: <MySign /> },
      { path: "omikuji", element: <Omikuji /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
