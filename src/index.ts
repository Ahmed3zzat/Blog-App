// import "dotenv/config";
// import express from "express";
// import { bootstrap } from "./app.controller.js";

// const app = express();
// const port = process.env.PORT || 5000;

// await bootstrap(app);

// app.listen(port, () => {
//   console.log(`Server running on http://localhost:${port}`);
// });

/// <reference path="./custom.d.ts" />

import "dotenv/config";
import { createApp } from "./app.factory.js";

const app = await createApp();

export default app;
