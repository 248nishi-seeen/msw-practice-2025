// src/api/client.ts

import { DefaultApi, Configuration } from "./generated";

const config = new Configuration({
  basePath: "http://localhost:3001",
});

export const api = new DefaultApi(config);
