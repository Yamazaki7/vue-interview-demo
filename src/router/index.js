/**
 * 路由配置文件
 * 展示：路由懒加载、路由守卫、动态路由等高级特性
 */
import { createRouter, createWebHistory } from 'vue-router'

/**
 * 路由懒加载实现
 * 使用动态import()实现代码分割
 * 每个页面都会生成独立的chunk文件
 * 首屏只加载必要的代码，提升加载速度
 */
const routes = [
  {
    path: '/',
    name: 'Home',
    // 懒加载首页 - 使用魔法注释命名chunk
    component: () => import(
      /* webpackChunkName: "home" */
      '@/views/HomeView.vue'
    ),
    meta: {
      title: '首页',
      keepAlive: true  // 启用页面缓存
    }
  },
  {
    path: '/chat',
    name: 'Chat',
    // 懒加载对话页
    component: () => import(
      /* webpackChunkName: "chat" */
      '@/views/ChatView.vue'
    ),
    meta: {
      title: 'AI对话',
      keepAlive: true
    }
  },
  {
    path: '/recommend',
    name: 'Recommend',
    // 懒加载推荐页
    component: () => import(
      /* webpackChunkName: "recommend" */
      '@/views/RecommendView.vue'
    ),
    meta: {
      title: '智能推荐',
      keepAlive: true
    }
  },
  {
    path: '/virtual-list',
    name: 'VirtualList',
    // 懒加载虚拟列表演示页
    component: () => import(
      /* webpackChunkName: "virtual-list" */
      '@/views/VirtualListView.vue'
    ),
    meta: {
      title: '虚拟列表',
      keepAlive: false  // 大数据列表不缓存，避免内存问题
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '页面未找到' }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
  // 滚动行为控制
  scrollBehavior(to, from, savedPosition) {
    // 浏览器前进/后退时恢复滚动位置
    if (savedPosition) {
      return savedPosition
    }
    // 锚点定位
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    // 默认滚动到顶部
    return { top: 0, behavior: 'smooth' }
  }
})

/**
 * 全局前置守卫
 * 用于：权限验证、页面标题设置、进度条控制等
 */
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - Vue3面试演示` : 'Vue3面试演示'

  // 权限验证示例（实际项目中使用）
  // const isAuthenticated = localStorage.getItem('token')
  // if (to.meta.requiresAuth && !isAuthenticated) {
  //   next({ name: 'Login', query: { redirect: to.fullPath } })
  //   return
  // }

  next()
})

/**
 * 全局后置钩子
 * 用于：页面统计、日志记录等
 */
router.afterEach((to, from) => {
  // 页面访问统计（实际项目中接入埋点系统）
  console.log(`[路由跳转] ${from.path} -> ${to.path}`)
})

export default router
