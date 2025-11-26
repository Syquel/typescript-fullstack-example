import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";

const stylisticConfig = {
    "@stylistic/brace-style": ["error", "1tbs", { allowSingleLine: true }],
    "@stylistic/comma-dangle": ["error", "never"],
    "@stylistic/semi": ["error", "always"],
    "@stylistic/indent": ["error", 4],
    "@stylistic/max-statements-per-line": ["error", { max: 2 }],
    "@stylistic/member-delimiter-style": [
        "error",
        {
            multiline: {
                delimiter: "semi"
            }
        }
    ],
    "@stylistic/operator-linebreak": ["error", "after", { overrides: { "?": "before", ":": "before" } }],
    "@stylistic/quotes": ["error", "single"]
};

/** @type {import('eslint').Linter.LinterOptions} **/
const linterConfig = {
    noInlineConfig: true,
    reportUnusedDisableDirectives: "error",
    reportUnusedInlineConfigs: "error"
}

const baseConfig =
    tseslint.config(
        {
            ignores: [
                "node_modules/*",
                "dist/"
            ]
        },
        {
            files: [
                "**/*.js",
                "**/*.[mc]js"
            ],
            extends: [
                eslint.configs.recommended,
                stylistic.configs.recommended
            ],
            linterOptions: linterConfig,
            rules: {
                ...stylisticConfig
            }
        },
        {
            files: [
                "**/*.ts",
                "**/*.[mc]ts"
            ],
            extends: [
                eslint.configs.recommended,
                ...tseslint.configs.strictTypeChecked,
                stylistic.configs.recommended
            ],
            languageOptions: {
                parserOptions: {
                    projectService: true
                }
            },
            linterOptions: linterConfig,
            rules: {
                ...stylisticConfig,
                "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }]
            }
        }
    );

export { baseConfig as base };
