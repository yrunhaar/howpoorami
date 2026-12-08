import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // Family code is shared byte-for-byte across the how* repos: it must not
  // reach into site-specific code through the "@/" alias.
  {
    files: ["src/family/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/*"],
              message: "src/family must not import site code. Inject it via props.",
            },
            {
              group: ["lucide-react"],
              message: "Import icons from src/family/icons only.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
