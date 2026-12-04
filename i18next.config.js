import { defineConfig } from "i18next-cli";

export default defineConfig({
  locales: ["en", "es"],
  extract: {
    input: ["src/**/*.{js,jsx}"],
    output: "src/locales/{{language}}/{{namespace}}.json",
    defaultNS: "translation",
    primaryLanguage: "en",
  },
});
