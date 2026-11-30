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
    // The taste kit is vendored as plain files: never linted or edited (skill rule).
    "public/assets/**",
  ]),
  {
    // Kit pages use plain <a> links on purpose: a full page load re-runs the kit's scripts
    // (nav panel, moments, diagrams), which client-side navigation would skip.
    files: ["src/components/kit/**", "src/app/**"],
    rules: { "@next/next/no-html-link-for-pages": "off", "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
