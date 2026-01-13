import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import { defineConfig } from 'eslint/config'
import prettier from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import nPlugin from 'eslint-plugin-n'
import promisePlugin from 'eslint-plugin-promise'
import globals from 'globals'

export default defineConfig([
  // 忽略文件配置
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'build/**',
      'coverage/**',
      '*.log',
      '.git/**',
      '.vscode/**',
      '.idea/**',
      'README*.md',
      'package-lock.json',
    ],
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js, n: nPlugin, import: importPlugin, promise: promisePlugin },
    extends: ['js/recommended'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser, // 如果项目有前端代码
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    settings: {},
    rules: {
      // ========== 基础代码质量规则 ==========
      // 未使用的变量
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^(err|req|res|next)$',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // 控制台输出 - 开发允许，生产警告
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

      // 调试器 - 生产环境禁止
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'warn',

      // 未声明的变量
      'no-undef': 'error',

      // ========== 代码风格规则 ==========
      // 引号使用
      quotes: ['error', 'single', { avoidEscape: true }],

      // 逗号
      'comma-dangle': ['error', 'only-multiline'],

      // 缩进
      indent: ['error', 2, { SwitchCase: 1 }],

      // 对象花括号空格
      'object-curly-spacing': ['error', 'always'],

      // 数组括号空格
      'array-bracket-spacing': ['error', 'never'],

      // ========== 最佳实践规则 ==========
      // 使用 const/let 替代 var
      'no-var': 'error',

      // 优先使用 const
      'prefer-const': 'warn',

      // 优先使用模板字符串
      'prefer-template': 'warn',

      // 使用 === 而不是 ==
      eqeqeq: ['error', 'always'],

      // 避免不必要的 return await
      'no-return-await': 'error',

      // 禁止空函数
      'no-empty-function': ['warn', { allow: ['arrowFunctions'] }],

      // ========== 异步代码规则 ==========
      // 避免在循环中使用 await
      'no-await-in-loop': 'error',

      // Promise executor 中必须有返回值
      'no-promise-executor-return': 'error',

      // ========== 复杂度控制 ==========
      // 函数最大行数
      'max-lines-per-function': [
        'warn',
        {
          max: 50,
          skipBlankLines: true,
          skipComments: true,
        },
      ],

      // 最大嵌套深度
      'max-depth': ['warn', 4],

      // 函数参数数量限制
      'max-params': ['warn', 5],

      // ========== 导入/导出规则 ==========
      // 禁止循环依赖
      'import/no-cycle': 'warn',

      // 导入顺序
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // ========== Prettier 冲突规则 ==========
      'arrow-body-style': 'off',
      'prefer-arrow-callback': 'off',

      // ========== Node.js 特定规则 ==========
      'n/no-unpublished-require': 'off',
      'n/no-missing-require': 'off',
      'n/no-deprecated-api': 'error',
      'n/handle-callback-err': ['error', '^err'],
      'n/no-callback-literal': 'error',
      'promise/catch-or-return': 'error',
    },
  },
  prettier,
  {
    files: ['**/app.js', 'src/**/*.js'], // 明确指定你的应用源码目录
    languageOptions: {
      sourceType: 'commonjs', // 确保识别 require
    },
    settings: {
      // 将别名解析器配置移动或复制到这里，确保它对此配置生效
      'import/resolver': {
        node: {
          extensions: ['.js', '.mjs', '.cjs', '.json'],
          moduleDirectory: ['node_modules', 'src'],
        },
        alias: {
          map: [['@', './src']],
          extensions: ['.js', '.jsx', '.json'],
        },
      },
    },
    rules: {
      'n/no-missing-require': 'off',
      // 保留检查但允许别名
      // 'n/no-missing-require': ['error', { allowModules: ['@'] }],
    },
  },
  // CommonJS 文件特殊配置
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        __dirname: 'readonly',
        __filename: 'readonly',
        require: 'readonly',
        module: 'readonly',
        exports: 'writable',
      },
    },
    rules: {
      // 允许 CommonJS 导出
      'import/no-commonjs': 'off',
    },
  },

  // 构建配置文件特殊处理
  {
    files: ['rollup.config.js', 'eslint.config.js', '**/config/**/*.js'],
    rules: {
      'no-console': 'off',
      'import/no-commonjs': 'off',
    },
  },

  // 测试文件特殊处理
  {
    files: ['**/*.test.js', '**/*.spec.js', '**/__tests__/**'],
    languageOptions: {
      globals: {
        ...globals.jest,
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
      },
    },
    rules: {
      'no-console': 'off',
      'max-lines-per-function': 'off',
      'no-unused-vars': 'off',
    },
  },

  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },

  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
  },
])
