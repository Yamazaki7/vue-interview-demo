<template>
  <!-- 聊天输入组件 -->
  <div class="chat-input">
    <textarea
      ref="textareaRef"
      v-model="inputValue"
      class="input-textarea"
      :placeholder="placeholder"
      :disabled="disabled"
      rows="1"
      @keydown="handleKeydown"
      @input="autoResize"
    ></textarea>
    <button
      class="send-button"
      :disabled="!canSend"
      @click="handleSend"
    >
      <span class="send-icon">➤</span>
    </button>
  </div>
</template>

<script setup>
/**
 * ChatInput.vue - 聊天输入组件
 * 展示：v-model双向绑定、自动高度调整、键盘事件处理
 */
import { ref, computed, nextTick } from 'vue'

// Props定义
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '输入消息... (Enter发送, Shift+Enter换行)'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

// Emits定义
const emit = defineEmits(['update:modelValue', 'send'])

// textarea引用
const textareaRef = ref(null)

// 输入值（双向绑定）
const inputValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 是否可以发送
const canSend = computed(() => {
  return inputValue.value.trim() && !props.disabled
})

/**
 * 处理键盘事件
 * Enter发送，Shift+Enter换行
 */
const handleKeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

/**
 * 自动调整textarea高度
 */
const autoResize = async () => {
  await nextTick()
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = Math.min(textareaRef.value.scrollHeight, 150) + 'px'
  }
}

/**
 * 发送消息
 */
const handleSend = () => {
  if (!canSend.value) return
  emit('send')
  // 重置高度
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }
}

// 暴露focus方法供父组件调用
defineExpose({
  focus: () => textareaRef.value?.focus()
})
</script>

<style scoped>
.chat-input {
  display: flex;
  gap: var(--spacing-sm);
  align-items: flex-end;
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--spacing-sm);
  box-shadow: var(--shadow-sm);
}

.input-textarea {
  flex: 1;
  resize: none;
  border: none;
  outline: none;
  font-size: 1rem;
  line-height: 1.5;
  padding: var(--spacing-sm);
  max-height: 150px;
  overflow-y: auto;
}

.input-textarea::placeholder {
  color: var(--text-muted);
}

.input-textarea:disabled {
  background: var(--bg-tertiary);
  cursor: not-allowed;
}

.send-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--primary-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.send-button:hover:not(:disabled) {
  background: var(--primary-dark);
  transform: scale(1.05);
}

.send-button:disabled {
  background: var(--bg-tertiary);
  color: var(--text-muted);
  cursor: not-allowed;
}

.send-icon {
  font-size: 1.2rem;
}
</style>
