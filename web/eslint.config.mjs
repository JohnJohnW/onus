import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// The same two configs .eslintrc.json used, in the flat config form
// eslint-config-next 16 ships and ESLint 9 expects.
const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // Newer react-hooks rules that eslint-config-next 16 turns on as errors.
    // The code they flag (state set in effects that read browser storage or
    // load data) predates them, so they warn for now.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  { ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"] },
];

export default eslintConfig;
