<template>
  <!-- 导航栏组件 -->
  <nav class="app-nav">
    <div class="nav-container">
      <!-- Logo区域 -->
      <div class="nav-logo">
        <span class="logo-icon">🚀</span>
        <span class="logo-text">Vue3面试演示</span>
      </div>

      <!-- 导航菜单 -->
      <ul class="nav-menu">
        <li
          v-for="item in navItems"
          :key="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
          @click="navigateTo(item.path)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </li>
      </ul>

      <!-- 性能指标显示（开发环境） -->
      <div v-if="isDev" class="nav-perf">
        <span class="perf-label">渲染耗时:</span>
        <span class="perf-value">{{ renderTime }}ms</span>
      </div>
    </div>
  </nav>
</template>

<script setup>
/**
 * AppNav.vue - 应用导航栏组件
 * 展示：响应式导航、路由状态管理、性能监控
 */
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 开发环境标识
const isDev = import.meta.env.DEV

// 渲染耗时（用于性能监控）
const renderTime = ref(0)

// 导航菜单配置
const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/chat', label: 'AI对话', icon: '💬' },
  { path: '/recommend', label: '智能推荐', icon: '🎯' },
  { path: '/virtual-list', label: '虚拟列表', icon: '📊' }
]

/**
 * 判断当前路由是否激活
 * 使用computed进行缓存，避免重复计算
 */
const isActive = computed(() => (path) => {
  return route.path === path
})

/**
 * 导航跳转方法
 * 封装router.push，便于添加额外逻辑
 */
const navigateTo = (path) => {
  if (route.path !== path) {
    router.push(path)
  }
}

// 组件挂载时记录渲染时间
onMounted(() => {
  if (isDev && performance.now) {
    renderTime.value = Math.round(performance.now())
  }
})
</script>

<style scoped>
.app-nav {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--text-primary);
}

.logo-icon {
  font-size: 1.5rem;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: var(--spacing-xs);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  color: var(--text-secondary);
}

.nav-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--primary-color);
  color: white;
}

.nav-icon {
  font-size: 1.1rem;
}

.nav-label {
  font-size: 0.9rem;
}

.nav-perf {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
}

.perf-label {
  color: var(--text-muted);
}

.perf-value {
  color: var(--success-color);
  font-weight: 600;
  font-family: var(--font-mono);
}
</style>
