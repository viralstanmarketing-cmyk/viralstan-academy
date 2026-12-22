import { env } from "./config/env";
import { createApp } from "./app";

const app = createApp();

app.listen(env.port, () => {
  console.log(
    `Viralstan Academy Backend listening on http://localhost:${env.port} (${env.nodeEnv})`,
  );
});
