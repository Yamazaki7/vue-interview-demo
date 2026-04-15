<template>
  <!-- 404页面 -->
  <div class="not-found-view">
    <div class="error-content">
      <h1 class="error-code">404</h1>
      <p class="error-message">页面未找到</p>
      <p class="error-desc">抱歉，您访问的页面不存在</p>
      <button class="back-btn" @click="goHome">
        返回首页
      </button>
    </div>
  </div>
</template>

<script setup>
/**
 * NotFoundView.vue - 404页面
 * 展示：错误页面处理
 */
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.not-found-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
}

.error-content {
  animation: slideUp 0.5s ease;
}

.error-code {
  font-size: 8rem;
  font-weight: 700;
  color: white;
  line-height: 1;
  margin-bottom: var(--spacing-md);
  text-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.error-message {
  font-size: 2rem;
  font-weight: 600;
  color: white;
  margin-bottom: var(--spacing-sm);
}

.error-desc {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--spacing-xl);
}

.back-btn {
  padding: var(--spacing-md) var(--spacing-xl);
  background: white;
  color: var(--primary-color);
  border-radius: var(--radius-lg);
  font-weight: 600;
  font-size: 1rem;
  transition: all var(--transition-fast);
}

.back-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
</style>
