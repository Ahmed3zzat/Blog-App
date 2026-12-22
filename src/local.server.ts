import "dotenv/config";
import { createApp } from "./app.factory.js";

const app = await createApp();
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
