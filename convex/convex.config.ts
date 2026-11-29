// import { defineApp } from "convex/server";
// import betterAuth from "@convex-dev/better-auth/convex.config";

// const app = defineApp();
// app.use(betterAuth);

// export default app;


import { httpRouter } from "convex/server";
import { authComponent, createAuth } from "./auth";

const http = httpRouter();
authComponent.registerRoutes(http, createAuth);
export default http;