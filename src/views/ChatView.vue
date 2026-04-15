<template>
  <!-- AI对话视图 -->
  <div class="chat-view">
    <!-- 对话消息列表 -->
    <div ref="messageListRef" class="message-list">
      <TransitionGroup name="message">
        <MessageItem
          v-for="msg in messages"
          :key="msg.id"
          :message="msg"
        />
      </TransitionGroup>

      <!-- AI正在输入指示器 -->
      <div v-if="isAITyping" class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="input-area">
      <ChatInput
        v-model="inputText"
        :disabled="isAITyping"
        @send="handleSend"
      />
    </div>
  </div>
</template>

<script setup>
/**
 * ChatView.vue - AI对话视图
 * 展示：流式输出、Markdown渲染、对话状态管理
 */
import { ref, nextTick, onMounted } from 'vue'
import MessageItem from '@/components/chat/MessageItem.vue'
import ChatInput from '@/components/chat/ChatInput.vue'

// 消息列表引用（用于滚动控制）
const messageListRef = ref(null)

// 输入文本
const inputText = ref('')

// AI正在输入状态
const isAITyping = ref(false)

// 消息列表
const messages = ref([])

/**
 * 发送消息处理
 */
const handleSend = async () => {
  const text = inputText.value.trim()
  if (!text || isAITyping.value) return

  // 添加用户消息
  const userMsg = {
    id: Date.now(),
    role: 'user',
    content: text,
    timestamp: new Date()
  }
  messages.value.push(userMsg)
  inputText.value = ''

  // 滚动到底部
  await scrollToBottom()

  // 模拟AI响应
  await simulateAIResponse(text)
}

/**
 * 模拟AI流式响应
 */
const simulateAIResponse = async (userText) => {
  isAITyping.value = true

  // 模拟AI回复内容
  const aiResponse = generateMockResponse(userText)

  // 创建AI消息对象
  const aiMsg = {
    id: Date.now() + 1,
    role: 'assistant',
    content: '',
    timestamp: new Date(),
    isStreaming: true
  }
  messages.value.push(aiMsg)

  // 流式输出效果
  for (let i = 0; i < aiResponse.length; i++) {
    await sleep(30 + Math.random() * 20)
    aiMsg.content += aiResponse[i]
    await scrollToBottom()
  }

  // 完成流式输出
  aiMsg.isStreaming = false
  isAITyping.value = false
}

/**
 * 生成模拟AI响应
 */
const generateMockResponse = (userText) => {
  const responses = [
    '## 关于您的问题\n\n我理解您想了解"' + userText + '"相关内容。\n\n### 分析结果\n\n这是一个很好的问题！让我为您详细解答：\n\n1. **核心概念**：Vue3的Composition API提供了更灵活的组件逻辑组织方式\n\n2. **优势**：\n   - 更好的代码复用\n   - 更清晰的逻辑分离\n   - 更小的打包体积',
    '## 技术解析\n\n您提到的"' + userText + '"是一个重要的技术点。\n\n### 实现方案\n\n这个实现具有以下特点：\n- ✅ 响应式数据\n- ✅ 组件化设计\n- ✅ 类型安全',
    '### 深入理解\n\n"' + userText + '"涉及到Vue3的核心特性。\n\n#### 关键要点\n\n| 特性 | 说明 |\n|------|------|\n| 响应式 | 基于Proxy的实现 |\n| 组合式 | 更好的逻辑复用 |\n| 性能 | 更快的渲染速度 |\n\n希望这个解释对您有帮助！'
  ]
  return responses[Math.floor(Math.random() * responses.length)]
}

/**
 * 滚动到底部
 */
const scrollToBottom = async () => {
  await nextTick()
  if (messageListRef.value) {
    messageListRef.value.scrollTop = messageListRef.value.scrollHeight
  }
}

/**
 * 延迟函数
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 组件挂载时初始化
onMounted(() => {
  messages.value.push({
    id: 1,
    role: 'assistant',
    content: '## 👋 欢迎使用AI助手\n\n我是您的AI助手，可以回答技术问题、生成代码示例等。\n\n### 我能做什么？\n\n- 📝 回答技术问题\n- 💻 生成代码示例\n- 📖 解释技术概念\n- 🔍 分析代码问题\n\n请输入您的问题开始对话！',
    timestamp: new Date()
  })
})
</script>

<style scoped>
.chat-view {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 100px);
  max-width: 900px;
  margin: 0 auto;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-lg);
}

.message-enter-active {
  animation: slideUp 0.3s ease;
}

.message-leave-active {
  animation: slideUp 0.3s ease reverse;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: var(--spacing-md);
  justify-content: center;
}

.typing-dot {
  width: 8px;
  height: 8px;
  background: var(--primary-color);
  border-radius: 50%;
  animation: typingBounce 1.4s ease-in-out infinite;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typingBounce {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-10px);
  }
}

.input-area {
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
}
</style>
