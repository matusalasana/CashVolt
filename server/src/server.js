import { env } from "./config/env.js";
import app from "./app.js";
import { testDBConnection } from "./config/db.js";
import { httpServerHandler } from "cloudflare:node";

const PORT = Number(env.PORT) || 3000;

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await testDBConnection();
});

export default httpServerHandler({ port: PORT });
