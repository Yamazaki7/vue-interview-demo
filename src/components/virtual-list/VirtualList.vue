<template>
  <!-- 虚拟列表核心组件 -->
  <div
    ref="containerRef"
    class="virtual-list-container"
    @scroll="handleScroll"
  >
    <!-- 撑开滚动高度的容器 -->
    <div
      class="virtual-list-phantom"
      :style="{ height: `${totalHeight}px` }"
    ></div>

    <!-- 实际渲染的内容区域 -->
    <div
      class="virtual-list-content"
      :style="{ transform: `translateY(${offset}px)` }"
    >
      <div
        v-for="item in visibleItems"
        :key="item.id"
        class="virtual-list-item"
        :style="{ height: `${itemHeight}px` }"
      >
        <!-- 使用插槽渲染列表项 -->
        <slot :item="item.data" :index="item.index"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * VirtualList.vue - 虚拟列表核心组件
 * 展示：虚拟滚动实现、性能优化、组件抽象
 *
 * 核心原理：
 * 1. phantom元素撑开完整滚动高度
 * 2. 根据滚动位置计算可视区域起始索引
 * 3. 只渲染可视区域 + 缓冲区的元素
 * 4. 使用transform定位内容区域
 */
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

// Props定义
const props = defineProps({
  // 列表数据
  items: {
    type: Array,
    required: true
  },
  // 每项高度（固定高度模式）
  itemHeight: {
    type: Number,
    default: 50
  },
  // 缓冲区大小（上下各多渲染的项数）
  bufferSize: {
    type: Number,
    default: 3
  }
})

// Emits定义
const emit = defineEmits(['scroll', 'rendered'])

// 容器引用
const containerRef = ref(null)

// 容器高度
const containerHeight = ref(0)

// 当前滚动位置
const scrollTop = ref(0)

// 总高度
const totalHeight = computed(() => {
  return props.items.length * props.itemHeight
})

/**
 * 计算起始索引
 * 根据滚动位置和缓冲区计算
 */
const startIndex = computed(() => {
  const index = Math.floor(scrollTop.value / props.itemHeight) - props.bufferSize
  return Math.max(0, index)
})

/**
 * 计算结束索引
 */
const endIndex = computed(() => {
  if (!containerHeight.value) return 0
  const visibleCount = Math.ceil(containerHeight.value / props.itemHeight)
  const index = startIndex.value + visibleCount + props.bufferSize * 2
  return Math.min(props.items.length, index)
})

/**
 * 可视区域的列表项
 */
const visibleItems = computed(() => {
  return props.items.slice(startIndex.value, endIndex.value).map((data, i) => ({
    id: startIndex.value + i,
    data,
    index: startIndex.value + i
  }))
})

/**
 * 内容偏移量
 * 用于定位渲染区域
 */
const offset = computed(() => {
  return startIndex.value * props.itemHeight
})

/**
 * 处理滚动事件
 * 使用requestAnimationFrame优化性能
 */
let rafId = null
const handleScroll = (e) => {
  if (rafId) {
    cancelAnimationFrame(rafId)
  }

  rafId = requestAnimationFrame(() => {
    scrollTop.value = e.target.scrollTop
    emit('scroll', { scrollTop: scrollTop.value })
  })
}

/**
 * 更新容器高度
 */
const updateContainerHeight = () => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight
  }
}

// 监听渲染数量变化
watch(
  () => visibleItems.value.length,
  (count) => {
    emit('rendered', count)
  }
)

// 组件挂载
onMounted(() => {
  updateContainerHeight()
  window.addEventListener('resize', updateContainerHeight)
})

// 组件卸载
onUnmounted(() => {
  window.removeEventListener('resize', updateContainerHeight)
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})

// 暴露方法
defineExpose({
  scrollToIndex: (index) => {
    if (containerRef.value) {
      containerRef.value.scrollTop = index * props.itemHeight
    }
  },
  scrollToTop: () => {
    if (containerRef.value) {
      containerRef.value.scrollTop = 0
    }
  }
})
</script>

<style scoped>
.virtual-list-container {
  height: 100%;
  overflow-y: auto;
  position: relative;
}

.virtual-list-phantom {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  z-index: -1;
}

.virtual-list-content {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
}

.virtual-list-item {
  box-sizing: border-box;
}
</style>
