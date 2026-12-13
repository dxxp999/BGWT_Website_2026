import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/hanken-grotesk/index.css";
import "@fontsource/anton/latin.css";
import "@fontsource/permanent-marker/latin.css";
import "./style.css";
import "./studio.css";
import { App } from "./app";
const root = document.getElementById("root")!,
  app = <App url={location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/"} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
import "./campaign.css";
