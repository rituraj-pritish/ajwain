import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import stylistic from '@stylistic/eslint-plugin'

const eslintConfig = defineConfig([
  ...tseslint.configs.recommended,
  globalIgnores([
    "build/**",
    "node_modules/**"
  ]),
  {
    plugins: {
      '@stylistic': stylistic
    }
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.json", 
      },
    },
  },
  {
    rules: {
      '@stylistic/object-curly-spacing': ["error", "always"]
    }
  }
]);

export default eslintConfig;
