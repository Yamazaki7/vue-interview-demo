<template>
  <!-- 消息项组件 -->
  <div class="message-item" :class="messageClass">
    <!-- 头像 -->
    <div class="message-avatar">
      <span v-if="message.role === 'user'">👤</span>
      <span v-else>🤖</span>
    </div>

    <!-- 消息内容 -->
    <div class="message-content">
      <!-- 使用Markdown渲染器 -->
      <MarkdownRenderer
        :content="message.content"
        :is-streaming="message.isStreaming"
      />
    </div>

    <!-- 时间戳 -->
    <div class="message-time">
      {{ formattedTime }}
    </div>
  </div>
</template>

<script setup>
/**
 * MessageItem.vue - 消息项组件
 * 展示：组件复用、时间格式化、角色区分
 */
import { computed } from 'vue'
import MarkdownRenderer from './MarkdownRenderer.vue'

// Props定义
const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

// 消息样式类
const messageClass = computed(() => ({
  'user-message': props.message.role === 'user',
  'ai-message': props.message.role === 'assistant'
}))

// 格式化时间
const formattedTime = computed(() => {
  const date = new Date(props.message.timestamp)
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
})
</script>

<style scoped>
.message-item {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  animation: slideUp 0.3s ease;
}

.user-message {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
  background: var(--bg-tertiary);
}

.ai-message .message-avatar {
  background: linear-gradient(135deg, var(--primary-color), #764ba2);
}

.message-content {
  flex: 1;
  max-width: 80%;
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
}

.user-message .message-content {
  background: var(--primary-color);
  color: white;
}

.message-time {
  font-size: 0.75rem;
  color: var(--text-muted);
  align-self: flex-end;
}
</style>
