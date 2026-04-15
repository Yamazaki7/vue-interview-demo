import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

/**
 * Vite配置文件
 * 展示：性能优化、分包策略、别名配置等实战经验
 */
export default defineConfig({
  plugins: [vue()],

  // 路径别名配置 - 提高开发效率
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@views': resolve(__dirname, 'src/views'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@hooks': resolve(__dirname, 'src/hooks'),
      '@stores': resolve(__dirname, 'src/stores')
    }
  },

  // 构建优化配置 - 展示分包策略
  build: {
    // 代码分包策略 - 减少首屏加载时间
    rollupOptions: {
      output: {
        // 手动分包 - 将第三方库分离
        manualChunks: {
          // Vue核心库单独打包
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          // Markdown相关库单独打包
          'markdown-vendor': ['marked', 'highlight.js'],
          // 工具库单独打包
          'utils-vendor': ['@vueuse/core']
        },
        // 静态资源分类打包
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    // 启用gzip压缩大小报告
    reportCompressedSize: true,
    // chunk大小警告阈值
    chunkSizeWarningLimit: 500
  },

  // 开发服务器配置
  server: {
    port: 3000,
    open: true,
    // 配置代理（实际项目中用于API请求）
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },

  // CSS配置
  css: {
    // CSS模块化配置
    modules: {
      localsConvention: 'camelCase'
    }
  }
})
