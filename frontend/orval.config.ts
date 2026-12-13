import { defineConfig } from "orval"

export default defineConfig({
  api: {
    input: {
      // target: process.env.NEXT_PUBLIC_SWAGGER_URL || "./swagger.json",
      target: process.env.NEXT_PUBLIC_SWAGGER_URL || "http://localhost:3000/api/docs-json",
      validation: false, // Bypass validasi spec OpenAPI
    },
    output: {
      target: "./src/lib/api/generated/endpoints.ts",
      schemas: "./src/lib/api/generated/model",
      client: "react-query",
      override: {
        mutator: {
          path: "./src/lib/api/custom-fetch.ts",
          name: "customFetch",
        },
        useNamedParameters: true,
      },
    },
  },
})
