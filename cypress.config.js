import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // endereço do `npm run preview`, que serve o site já compilado
    baseUrl: "http://localhost:4173",
    supportFile: false,
    video: false,
  },
});
