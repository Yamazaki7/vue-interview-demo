<template>
  <!-- 智能推荐视图 -->
  <div class="recommend-view">
    <header class="view-header">
      <h1 class="view-title">智能推荐</h1>
      <p class="view-subtitle">基于您的偏好推荐相关内容</p>
    </header>

    <!-- 筛选标签 -->
    <div class="filter-tags">
      <button
        v-for="tag in filterTags"
        :key="tag.id"
        class="filter-tag"
        :class="{ active: activeTag === tag.id }"
        @click="handleTagClick(tag.id)"
      >
        {{ tag.label }}
      </button>
    </div>

    <!-- 推荐卡片列表 -->
    <div v-if="!loading" class="recommend-grid">
      <RecommendCard
        v-for="(item, index) in recommendItems"
        :key="item.id"
        :item="item"
        :style="{ animationDelay: `${index * 50}ms` }"
        @click="handleCardClick(item)"
        @favorite="handleFavorite"
      />
    </div>

    <!-- 骨架屏加载状态 -->
    <div v-else class="recommend-grid">
      <SkeletonCard
        v-for="i in 6"
        :key="i"
      />
    </div>

    <!-- 加载更多 -->
    <div v-if="hasMore && !loading" class="load-more">
      <button class="load-more-btn" @click="loadMore">
        加载更多
      </button>
    </div>
  </div>
</template>

<script setup>
/**
 * RecommendView.vue - 智能推荐视图
 * 展示：推荐卡片、骨架屏、懒加载、筛选交互
 */
import { ref, computed, onMounted } from 'vue'
import RecommendCard from '@/components/recommend/RecommendCard.vue'
import SkeletonCard from '@/components/recommend/SkeletonCard.vue'

// 筛选标签配置
const filterTags = ref([
  { id: 'all', label: '全部' },
  { id: 'frontend', label: '前端开发' },
  { id: 'backend', label: '后端开发' },
  { id: 'devops', label: '运维部署' },
  { id: 'ai', label: '人工智能' }
])

// 当前激活的标签
const activeTag = ref('all')

// 加载状态
const loading = ref(false)

// 是否有更多数据
const hasMore = ref(true)

// 当前页码
const currentPage = ref(1)

// 推荐数据列表
const recommendItems = ref([])

/**
 * 生成模拟推荐数据
 * 实际项目中从API获取
 */
const generateMockData = (page, category) => {
  const allItems = [
    { id: 1, title: 'Vue3 Composition API最佳实践', category: 'frontend', image: '🎨', rating: 4.8, views: 12500, tags: ['Vue3', '最佳实践'] },
    { id: 2, title: 'TypeScript高级类型体操', category: 'frontend', image: '📘', rating: 4.6, views: 8900, tags: ['TypeScript', '类型'] },
    { id: 3, title: 'Node.js微服务架构设计', category: 'backend', image: '🔧', rating: 4.7, views: 15200, tags: ['Node.js', '微服务'] },
    { id: 4, title: 'Docker容器化部署实战', category: 'devops', image: '🐳', rating: 4.5, views: 9800, tags: ['Docker', '部署'] },
    { id: 5, title: 'ChatGPT API开发指南', category: 'ai', image: '🤖', rating: 4.9, views: 25000, tags: ['AI', 'API'] },
    { id: 6, title: 'React性能优化技巧', category: 'frontend', image: '⚡', rating: 4.4, views: 7500, tags: ['React', '性能'] },
    { id: 7, title: 'Kubernetes集群管理', category: 'devops', image: '☸️', rating: 4.6, views: 11200, tags: ['K8s', '集群'] },
    { id: 8, title: '大语言模型微调指南', category: 'ai', image: '🧠', rating: 4.8, views: 18500, tags: ['LLM', '微调'] }
  ]

  // 根据分类筛选
  let filtered = category === 'all' ? allItems : allItems.filter(item => item.category === category)

  // 分页
  const pageSize = 6
  const start = (page - 1) * pageSize
  const end = start + pageSize

  return {
    items: filtered.slice(start, end).map((item, idx) => ({
      ...item,
      id: item.id + (page - 1) * pageSize
    })),
    hasMore: end < filtered.length
  }
}

/**
 * 加载推荐数据
 */
const loadData = async (page = 1, append = false) => {
  loading.value = true

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 800))

  const { items, hasMore: more } = generateMockData(page, activeTag.value)

  if (append) {
    recommendItems.value = [...recommendItems.value, ...items]
  } else {
    recommendItems.value = items
  }

  hasMore.value = more
  loading.value = false
}

/**
 * 处理标签点击
 */
const handleTagClick = async (tagId) => {
  if (activeTag.value === tagId) return

  activeTag.value = tagId
  currentPage.value = 1
  await loadData(1)
}

/**
 * 加载更多
 */
const loadMore = async () => {
  currentPage.value++
  await loadData(currentPage.value, true)
}

/**
 * 处理卡片点击
 */
const handleCardClick = (item) => {
  console.log('点击卡片:', item)
  // 实际项目中跳转到详情页
}

/**
 * 处理收藏
 */
const handleFavorite = (item) => {
  console.log('收藏:', item)
  // 实际项目中调用收藏API
}

// 组件挂载时加载数据
onMounted(() => {
  loadData()
})
</script>

<style scoped>
.recommend-view {
  max-width: 1200px;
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

.filter-tags {
  display: flex;
  justify-content: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
}

.filter-tag {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-xl);
  color: white;
  font-size: 0.9rem;
  transition: all var(--transition-fast);
}

.filter-tag:hover {
  background: rgba(255, 255, 255, 0.3);
}

.filter-tag.active {
  background: white;
  color: var(--primary-color);
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-lg);
}

.load-more {
  text-align: center;
  margin-top: var(--spacing-xl);
}

.load-more-btn {
  padding: var(--spacing-md) var(--spacing-xl);
  background: white;
  color: var(--primary-color);
  border-radius: var(--radius-lg);
  font-weight: 600;
  transition: all var(--transition-fast);
}

.load-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
</style>
