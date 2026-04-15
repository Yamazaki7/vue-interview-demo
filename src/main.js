/**
 * Vue3应用入口文件
 * 展示：应用初始化、插件注册、全局配置
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 全局样式
import './styles/index.css'

// 创建Vue应用实例
const app = createApp(App)

// 注册Pinia状态管理
app.use(createPinia())

// 注册路由
app.use(router)

// 全局错误处理 - 生产环境必备
app.config.errorHandler = (err, instance, info) => {
  console.error('全局错误捕获:', err)
  console.error('错误组件:', instance)
  console.error('错误信息:', info)
  // 实际项目中可上报错误监控平台
}

// 全局警告处理（开发环境）
if (import.meta.env.DEV) {
  app.config.warnHandler = (msg, instance, trace) => {
    console.warn('Vue警告:', msg)
    console.warn('组件追踪:', trace)
  }
}

// 挂载应用
app.mount('#app')
