import * as React from "react";
import { createRoot } from "react-dom/client";
import "inventoryx-ui/styles.css";
import "./showcase.css";
import { App } from "./App";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
