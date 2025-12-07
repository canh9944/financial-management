import { StrictMode } from "react";

import "./index.css";
import { router } from "@/routes";
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router/dom";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
