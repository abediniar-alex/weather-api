module.exports = {
    root: true,
    env: {
        node: true,
        es2022: true,
        jest: true,
    },
    parser: "@typescript-eslint/parser",
    parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
        sourceType: "module",
    },
    plugins: ["@typescript-eslint", "prettier", "jest"],
    extends: [
        "eslint:recommended",
        "plugin:@typescript-eslint/recommended",
        "plugin:jest/recommended",
        "plugin:prettier/recommended",
    ],
    rules: {
        // 🔹 General
        "prettier/prettier": "error",
        "no-console": "warn",

        // 🔹 TypeScript
        "@typescript-eslint/no-unused-vars": [
            "warn",
            { argsIgnorePattern: "^_" },
        ],
        "@typescript-eslint/explicit-function-return-type": "off",
        "@typescript-eslint/no-explicit-any": "warn",

        // 🔹 Express / Practical rules
        "@typescript-eslint/no-misused-promises": "off",
    },
};
