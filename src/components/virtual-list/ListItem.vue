<template>
  <!-- 列表项组件 -->
  <div class="list-item">
    <div class="item-avatar">{{ item.avatar }}</div>
    <div class="item-info">
      <div class="item-header">
        <span class="item-name">{{ item.name }}</span>
        <span class="item-title">{{ item.title }}</span>
      </div>
      <div class="item-details">
        <span class="detail-item">
          <span class="detail-icon">📧</span>
          {{ item.email }}
        </span>
        <span class="detail-item">
          <span class="detail-icon">📱</span>
          {{ item.phone }}
        </span>
      </div>
    </div>
    <div class="item-index">
      #{{ (index + 1).toString().padStart(5, '0') }}
    </div>
  </div>
</template>

<script setup>
/**
 * ListItem.vue - 列表项组件
 * 展示：列表项渲染、数据展示
 */
defineProps({
  item: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  }
})
</script>

<style scoped>
.list-item {
  display: flex;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--border-light);
  transition: background var(--transition-fast);
  height: 80px;
  box-sizing: border-box;
}

.list-item:hover {
  background: var(--bg-secondary);
}

.item-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-light), var(--primary-color));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  margin-left: var(--spacing-md);
  min-width: 0;
}

.item-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

.item-name {
  font-weight: 600;
  color: var(--text-primary);
}

.item-title {
  font-size: 0.85rem;
  color: var(--primary-color);
  background: rgba(102, 126, 234, 0.1);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}

.item-details {
  display: flex;
  gap: var(--spacing-lg);
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.detail-icon {
  font-size: 0.9rem;
}

.item-index {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-muted);
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
}
</style>
