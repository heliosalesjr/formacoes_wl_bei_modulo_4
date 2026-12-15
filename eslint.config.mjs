import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  { ignores: [".next/**", "out/**", "build/**", "node_modules/**"] },

  // O flat config do ESLint 9 só considera .js/.mjs/.cjs por padrão:
  // sem esta linha os componentes .jsx seriam ignorados em silêncio.
  { files: ["**/*.{js,mjs,cjs,jsx}"] },

  ...compat.extends("next/core-web-vitals"),

  {
    rules: {
      // `>` e `}` soltos em JSX são erro de digitação de verdade; aspas em
      // texto corrido não são — e o conteúdo deste site é cheio de termos
      // entre aspas, que ficariam ilegíveis como &quot; no código.
      "react/no-unescaped-entities": ["error", { forbid: [">", "}"] }],
    },
  },

  // Globais do Jest nos arquivos de teste.
  {
    files: ["**/__tests__/**/*.{js,jsx}", "**/*.test.{js,jsx}", "jest.setup.js"],
    languageOptions: {
      globals: {
        describe: "readonly",
        it: "readonly",
        test: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
        beforeAll: "readonly",
        afterAll: "readonly",
        jest: "readonly",
      },
    },
  },
];

export default eslintConfig;
