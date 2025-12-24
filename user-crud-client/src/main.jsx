import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Update from "./assets/Update.jsx";
import Root from "./assets/Root.jsx";
import App from "./App.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: App,
      },
      {
        path: "update/:id",
        loader: async ({ params }) => {
          const res = await fetch(`http://localhost:3000/users/${params.id}`);

          if (!res.ok) {
            throw new Response("Not Found", { status: 404 });
          }

          return res.json();
        },
        hydrateFallbackElement: <h1>Loading....</h1>,
        Component: Update,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
