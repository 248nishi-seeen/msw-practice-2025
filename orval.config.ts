import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: "./openapi.yaml",

    output: {
      target: "./src/api/generated.ts",

      client: "react-query",

      override: {
        mutator: {
          path: "./src/api/client.ts",
          name: "apiClient",
        },
      },
    },
  },
});
