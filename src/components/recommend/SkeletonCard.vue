<template>
  <!-- 骨架屏卡片组件 -->
  <div class="skeleton-card">
    <!-- 封面骨架 -->
    <div class="skeleton-cover skeleton-shimmer"></div>

    <!-- 内容骨架 -->
    <div class="skeleton-content">
      <div class="skeleton-title skeleton-shimmer"></div>
      <div class="skeleton-tags">
        <div class="skeleton-tag skeleton-shimmer"></div>
        <div class="skeleton-tag skeleton-shimmer"></div>
      </div>
      <div class="skeleton-stats">
        <div class="skeleton-stat skeleton-shimmer"></div>
        <div class="skeleton-stat skeleton-shimmer"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * SkeletonCard.vue - 骨架屏卡片组件
 * 展示：加载状态优化、骨架屏实现
 *
 * 骨架屏的作用：
 * 1. 提升感知性能 - 用户立即看到内容结构
 * 2. 减少布局抖动 - 占据实际内容位置
 * 3. 提供视觉反馈 - 明确告知用户正在加载
 */
</script>

<style scoped>
.skeleton-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.skeleton-cover {
  height: 140px;
  background: var(--bg-tertiary);
}

.skeleton-content {
  padding: var(--spacing-md);
}

.skeleton-title {
  height: 20px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
  margin-bottom: var(--spacing-sm);
  width: 80%;
}

.skeleton-tags {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-sm);
}

.skeleton-tag {
  height: 20px;
  width: 60px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
}

.skeleton-stats {
  display: flex;
  gap: var(--spacing-md);
}

.skeleton-stat {
  height: 16px;
  width: 50px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
}

/* 闪烁动画 - 模拟加载效果 */
.skeleton-shimmer {
  animation: shimmer 1.5s infinite;
  background: linear-gradient(
    90deg,
    var(--bg-tertiary) 25%,
    var(--bg-secondary) 50%,
    var(--bg-tertiary) 75%
  );
  background-size: 200% 100%;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
</style>
