/** @type {import("eslint").Linter.Config[]} */
module.exports = [
  {
    files: ["**/*.{js,ts,tsx}"],
    ignores: ["node_modules/**", "dist/**", ".next/**"],
    rules: {
      // Basic rules for TypeScript
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];
