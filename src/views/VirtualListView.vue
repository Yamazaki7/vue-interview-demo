<template>
  <!-- 虚拟列表演示视图 -->
  <div class="virtual-list-view">
    <header class="view-header">
      <h1 class="view-title">虚拟列表演示</h1>
      <p class="view-subtitle">渲染 {{ totalItems.toLocaleString() }} 条数据，仅渲染可视区域</p>
    </header>

    <!-- 统计信息 -->
    <div class="stats-bar">
      <div class="stat-card">
        <span class="stat-label">总数据量</span>
        <span class="stat-value">{{ totalItems.toLocaleString() }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">渲染项数</span>
        <span class="stat-value highlight">{{ renderedCount }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">滚动位置</span>
        <span class="stat-value">{{ scrollTop }}px</span>
      </div>
    </div>

    <!-- 虚拟列表容器 -->
    <div class="list-container">
      <VirtualList
        :items="listItems"
        :item-height="80"
        :buffer-size="5"
        @scroll="handleScroll"
        @rendered="handleRendered"
      >
        <!-- 使用插槽自定义列表项渲染 -->
        <template #default="{ item, index }">
          <ListItem :item="item" :index="index" />
        </template>
      </VirtualList>
    </div>
  </div>
</template>

<script setup>
/**
 * VirtualListView.vue - 虚拟列表演示视图
 * 展示：虚拟滚动、大数据渲染优化、动态高度
 *
 * 虚拟列表原理：
 * 1. 只渲染可视区域内的元素
 * 2. 使用padding撑开滚动高度
 * 3. 滚动时动态计算需要渲染的元素
 * 4. 大幅减少DOM节点数量，提升性能
 */
import { ref, computed, onMounted } from 'vue'
import VirtualList from '@/components/virtual-list/VirtualList.vue'
import ListItem from '@/components/virtual-list/ListItem.vue'

// 总数据量
const totalItems = 10000

// 列表数据
const listItems = ref([])

// 滚动位置
const scrollTop = ref(0)

// 实际渲染数量
const renderedCount = ref(0)

/**
 * 生成模拟数据
 * 实际项目中从API分页获取
 */
const generateData = (count) => {
  const avatars = ['👨', '👩', '👦', '👧', '🧑', '👴', '👵', '🧔', '👨‍💻', '👩‍💻']
  const names = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十']
  const titles = ['前端工程师', '后端工程师', '全栈工程师', '架构师', '技术经理', '产品经理']

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    avatar: avatars[index % avatars.length],
    name: names[index % names.length] + (index + 1),
    title: titles[index % titles.length],
    department: `部门${Math.floor(index / 100) + 1}`,
    email: `user${index + 1}@example.com`,
    phone: `138${String(index).padStart(8, '0')}`
  }))
}

/**
 * 处理滚动事件
 */
const handleScroll = (e) => {
  scrollTop.value = Math.round(e.scrollTop)
}

/**
 * 处理渲染完成事件
 */
const handleRendered = (count) => {
  renderedCount.value = count
}

// 组件挂载时生成数据
onMounted(() => {
  listItems.value = generateData(totalItems)
})
</script>

<style scoped>
.virtual-list-view {
  max-width: 900px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

.view-header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.view-title {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  margin-bottom: var(--spacing-sm);
}

.view-subtitle {
  color: rgba(255, 255, 255, 0.8);
}

.stats-bar {
  display: flex;
  justify-content: center;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
}

.stat-card {
  background: rgba(255, 255, 255, 0.2);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-lg);
  text-align: center;
  backdrop-filter: blur(10px);
}

.stat-label {
  display: block;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--spacing-xs);
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  font-family: var(--font-mono);
}

.stat-value.highlight {
  color: #ffd700;
}

.list-container {
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
  height: 600px;
}
</style>
