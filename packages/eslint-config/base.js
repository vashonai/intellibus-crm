import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

/** Shared ESLint flat config for all packages and apps. */
export default tseslint.config(
  { ignores: ["dist/**", "node_modules/**", ".turbo/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
);
