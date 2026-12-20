import js from "@eslint/js";
import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: ["dist/**", "node_modules/**", ".vercel/**", "coverage/**"],
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    extends: [js.configs.recommended],
  },
  {
    files: ["src/**/*.{js,jsx}"],
    extends: [eslintReact.configs.recommended],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
  {
    files: [
      "server/**",
      "api/**",
      "tests/**",
      "*.config.js",
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
]);
