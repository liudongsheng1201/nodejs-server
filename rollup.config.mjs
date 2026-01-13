import path from 'path'
import { fileURLToPath } from 'url'

import alias from '@rollup/plugin-alias'
import commonjs from '@rollup/plugin-commonjs'
import json from '@rollup/plugin-json'
import resolve from '@rollup/plugin-node-resolve'
import terser from '@rollup/plugin-terser'
import { defineConfig } from 'rollup'
import copy from 'rollup-plugin-copy'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig((command) => {
  const isProduction = command === 'build' || process.env.NODE_ENV === 'production'

  return {
    input: 'src/main.js',
    output: {
      file: 'dist/server.js',
      format: 'cjs',
      sourcemap: false,
      banner: '#!/usr/bin/env node\n',
    },
    plugins: [
      // 路径别名配置
      alias({
        entries: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
      }),
      // 解析模块
      resolve({
        preferBuiltins: true,
      }),

      // 处理 CommonJS 模块
      commonjs({
        transformMixedEsModules: true,
        requireReturnsDefault: 'auto',
      }),
      // 处理 JSON 文件
      json(),

      // 复制静态文件
      copy({
        targets: [
          { src: 'public*', dest: 'dist' },
          { src: '.env*', dest: 'dist' },
          { src: 'package.json', dest: 'dist' },
          { src: 'package-lock.json', dest: 'dist' },
        ],
        verbose: true,
        copyOnce: true,
      }),
      // 生产环境压缩
      isProduction &&
        terser({
          compress: {
            drop_console: true,
            drop_debugger: true,
          },
          format: {
            comments: false,
            ecma: 2020,
          },
          ecma: 2022,
        }),
    ],
    // 外部依赖（不打包这些模块）
    external: [
      // 项目依赖
      'module-alias',
      'express',
      'dotenv',
      'mysql2',
      'jsonwebtoken',
      'bcryptjs',
      'multer',
      'express-validator',
      'winston',
      'morgan',
      'pg-hstore',
      'sequelize',
      'svg-captcha',
      // Node.js 内置模块
      'fs',
      'path',
      'http',
      'https',
      'os',
      'crypto',
      'stream',
      'util',
      'zlib',
      'events',
      'url',
      'querystring',
      'child_process',
      'cluster',
      'dns',
      'net',
      'tls',
      'readline',
      'repl',
      'vm',

      // 正则匹配，确保不打包 node_modules
      /^node:/,
    ],

    onwarn: (warning, warn) => {
      // 忽略某些警告
      if (warning.code === 'CIRCULAR_DEPENDENCY') return
      if (warning.code === 'THIS_IS_UNDEFINED') return
      // 忽略来自 node_modules 的 eval 警告
      if (warning.code === 'EVAL' && warning.id && warning.id.includes('node_modules')) {
        return
      }
      // 其他警告正常显示
      warn(warning)
    },
  }
})
