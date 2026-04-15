/**
 * Pinia聊天状态管理
 * 展示：状态管理、持久化、actions封装
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useChatStore = defineStore('chat', () => {
  // ========== State ==========

  // 消息列表
  const messages = ref([])

  // 当前对话ID
  const currentConversationId = ref(null)

  // 对话历史列表
  const conversations = ref([])

  // 是否正在加载
  const isLoading = ref(false)

  // ========== Getters ==========

  // 当前对话的消息
  const currentMessages = computed(() => {
    if (!currentConversationId.value) return messages.value
    const conv = conversations.value.find(c => c.id === currentConversationId.value)
    return conv?.messages || []
  })

  // 消息总数
  const messageCount = computed(() => messages.value.length)

  // ========== Actions ==========

  /**
   * 添加消息
   * @param {Object} message - 消息对象
   */
  const addMessage = (message) => {
    messages.value.push({
      id: Date.now(),
      timestamp: new Date(),
      ...message
    })
  }

  /**
   * 清空当前对话
   */
  const clearMessages = () => {
    messages.value = []
  }

  /**
   * 创建新对话
   */
  const createConversation = () => {
    const id = Date.now()
    conversations.value.unshift({
      id,
      title: '新对话',
      messages: [],
      createdAt: new Date()
    })
    currentConversationId.value = id
    messages.value = []
    return id
  }

  /**
   * 删除对话
   * @param {number} id - 对话ID
   */
  const deleteConversation = (id) => {
    const index = conversations.value.findIndex(c => c.id === id)
    if (index > -1) {
      conversations.value.splice(index, 1)
    }
    if (currentConversationId.value === id) {
      currentConversationId.value = conversations.value[0]?.id || null
    }
  }

  /**
   * 从本地存储恢复状态
   */
  const hydrate = () => {
    try {
      const saved = localStorage.getItem('chat-store')
      if (saved) {
        const data = JSON.parse(saved)
        conversations.value = data.conversations || []
        currentConversationId.value = data.currentConversationId
      }
    } catch (e) {
      console.error('恢复聊天状态失败:', e)
    }
  }

  /**
   * 持久化状态到本地存储
   */
  const persist = () => {
    try {
      localStorage.setItem('chat-store', JSON.stringify({
        conversations: conversations.value,
        currentConversationId: currentConversationId.value
      }))
    } catch (e) {
      console.error('持久化聊天状态失败:', e)
    }
  }

  return {
    // State
    messages,
    currentConversationId,
    conversations,
    isLoading,
    // Getters
    currentMessages,
    messageCount,
    // Actions
    addMessage,
    clearMessages,
    createConversation,
    deleteConversation,
    hydrate,
    persist
  }
})
