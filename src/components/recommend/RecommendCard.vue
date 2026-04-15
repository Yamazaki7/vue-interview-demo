<template>
  <!-- 推荐卡片组件 -->
  <div class="recommend-card" @click="$emit('click')">
    <!-- 卡片封面 -->
    <div class="card-cover">
      <span class="cover-image">{{ item.image }}</span>
      <!-- 收藏按钮 -->
      <button
        class="favorite-btn"
        :class="{ active: isFavorite }"
        @click.stop="handleFavorite"
      >
        {{ isFavorite ? '❤️' : '🤍' }}
      </button>
    </div>

    <!-- 卡片内容 -->
    <div class="card-content">
      <!-- 标题 -->
      <h3 class="card-title text-ellipsis">{{ item.title }}</h3>

      <!-- 标签 -->
      <div class="card-tags">
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="card-tag"
        >
          {{ tag }}
        </span>
      </div>

      <!-- 统计信息 -->
      <div class="card-stats">
        <span class="stat-item">
          <span class="stat-icon">⭐</span>
          <span class="stat-value">{{ item.rating }}</span>
        </span>
        <span class="stat-item">
          <span class="stat-icon">👁️</span>
          <span class="stat-value">{{ formatViews(item.views) }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * RecommendCard.vue - 推荐卡片组件
 * 展示：卡片组件封装、交互状态、数据格式化
 */
import { ref } from 'vue'

// Props定义
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

// Emits定义
const emit = defineEmits(['click', 'favorite'])

// 收藏状态（实际项目中从store获取）
const isFavorite = ref(false)

/**
 * 处理收藏点击
 */
const handleFavorite = () => {
  isFavorite.value = !isFavorite.value
  emit('favorite', { ...props.item, isFavorite: isFavorite.value })
}

/**
 * 格式化浏览数
 * 展示数据格式化技巧
 */
const formatViews = (views) => {
  if (views >= 10000) {
    return (views / 10000).toFixed(1) + 'w'
  }
  if (views >= 1000) {
    return (views / 1000).toFixed(1) + 'k'
  }
  return views.toString()
}
</script>

<style scoped>
.recommend-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-normal);
  animation: slideUp 0.5s ease forwards;
  opacity: 0;
}

.recommend-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-xl);
}

.card-cover {
  position: relative;
  height: 140px;
  background: linear-gradient(135deg, var(--primary-light), var(--primary-color));
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-image {
  font-size: 4rem;
}

.favorite-btn {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: all var(--transition-fast);
}

.favorite-btn:hover {
  transform: scale(1.1);
}

.favorite-btn.active {
  animation: heartBeat 0.3s ease;
}

@keyframes heartBeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.3); }
}

.card-content {
  padding: var(--spacing-md);
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.card-tags {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-sm);
}

.card-tag {
  padding: 2px 8px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.card-stats {
  display: flex;
  gap: var(--spacing-md);
  color: var(--text-muted);
  font-size: 0.85rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.stat-icon {
  font-size: 0.9rem;
}

.stat-value {
  font-weight: 500;
}
</style>
