<template>
  <!-- 应用根组件 -->
  <div class="app-container">
    <!-- 导航栏组件 -->
    <AppNav />

    <!-- 主内容区域 - 使用keep-alive缓存页面 -->
    <main class="main-content">
      <router-view v-slot="{ Component, route }">
        <!--
          keep-alive缓存策略：
          - include: 缓存指定组件
          - exclude: 排除不需要缓存的组件
          - max: 最大缓存数量，防止内存溢出
        -->
        <keep-alive :include="cachedViews" :max="5">
          <component :is="Component" :key="route.path" />
        </keep-alive>
      </router-view>
    </main>
  </div>
</template>

<script setup>
/**
 * App.vue - 应用根组件
 * 展示：keep-alive页面缓存、组件组织结构
 */
import { computed } from 'vue'
import AppNav from '@/components/layout/AppNav.vue'

// 需要缓存的页面列表 - 提升用户体验
// 避免重复请求和重复渲染
const cachedViews = computed(() => [
  'HomeView',      // 首页缓存
  'ChatView',      // 对话页缓存（保留对话历史）
  'RecommendView'  // 推荐页缓存
])
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.main-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>
