import { createRequire } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next already registers the jsx-a11y plugin but turns on only a
// few of its rules. Load the copy it ships with (so the versions always match)
// and switch on the plugin's full "strict" rule set.
const requireFromNext = createRequire(import.meta.resolve("eslint-config-next"));
const jsxA11y = requireFromNext("eslint-plugin-jsx-a11y");

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: "nudipu/accessibility",
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: jsxA11y.flatConfigs.strict.rules,
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
