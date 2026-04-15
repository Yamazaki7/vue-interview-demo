<template>
  <!-- 功能卡片组件 -->
  <div class="feature-card" @click="handleClick">
    <div class="card-icon">{{ feature.icon }}</div>
    <h3 class="card-title">{{ feature.title }}</h3>
    <p class="card-desc">{{ feature.desc }}</p>
    <div class="card-arrow">
      <span>→</span>
    </div>
  </div>
</template>

<script setup>
/**
 * FeatureCard.vue - 功能卡片组件
 * 展示：组件封装、Props定义、事件发射
 */

// Props定义 - 组件输入接口
const props = defineProps({
  feature: {
    type: Object,
    required: true,
    // 严格的数据结构验证
    validator: (value) => {
      return (
        typeof value.id === 'string' &&
        typeof value.title === 'string' &&
        typeof value.icon === 'string' &&
        typeof value.desc === 'string'
      )
    }
  }
})

// Emits定义 - 组件输出接口
const emit = defineEmits(['click'])

// 处理点击事件
const handleClick = () => {
  emit('click', props.feature)
}
</script>

<style scoped>
.feature-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  cursor: pointer;
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-color), #764ba2);
  transform: scaleX(0);
  transition: transform var(--transition-normal);
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-xl);
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.card-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.card-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.card-arrow {
  position: absolute;
  right: var(--spacing-lg);
  bottom: var(--spacing-lg);
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-tertiary);
  border-radius: 50%;
  color: var(--text-muted);
  transition: all var(--transition-fast);
}

.feature-card:hover .card-arrow {
  background: var(--primary-color);
  color: white;
  transform: translateX(5px);
}
</style>
