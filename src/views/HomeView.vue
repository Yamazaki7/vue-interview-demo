<template>
  <!-- 首页视图 -->
  <div class="home-view animate-fade-in">
    <!-- Hero区域 -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="title-highlight">Vue3</span> 面试演示项目
        </h1>
        <p class="hero-subtitle">
          展示组件封装、性能优化、虚拟列表等高级技术能力
        </p>
        <div class="hero-tags">
          <span
            v-for="tag in techTags"
            :key="tag"
            class="tech-tag"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </section>

    <!-- 功能特性展示 -->
    <section class="features-section">
      <h2 class="section-title">核心功能演示</h2>
      <div class="features-grid">
        <FeatureCard
          v-for="feature in features"
          :key="feature.id"
          :feature="feature"
          @click="handleFeatureClick(feature)"
        />
      </div>
    </section>

    <!-- 技术亮点 -->
    <section class="highlights-section">
      <h2 class="section-title">技术亮点</h2>
      <div class="highlights-list">
        <div
          v-for="(highlight, index) in highlights"
          :key="index"
          class="highlight-item"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <span class="highlight-icon">{{ highlight.icon }}</span>
          <div class="highlight-content">
            <h3 class="highlight-title">{{ highlight.title }}</h3>
            <p class="highlight-desc">{{ highlight.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
/**
 * HomeView.vue - 首页视图
 * 展示：项目概览、功能导航、技术亮点
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import FeatureCard from '@/components/common/FeatureCard.vue'

const router = useRouter()

// 技术标签
const techTags = ref([
  'Vue3 Composition API',
  'Vite构建',
  '路由懒加载',
  '代码分包',
  '虚拟列表',
  '流式输出',
  'Markdown渲染'
])

// 功能特性数据
const features = ref([
  {
    id: 'chat',
    title: 'AI对话界面',
    icon: '💬',
    desc: '流式打字效果、Markdown渲染、代码高亮',
    path: '/chat'
  },
  {
    id: 'recommend',
    title: '智能推荐',
    icon: '🎯',
    desc: '推荐卡片组件、骨架屏加载、交互反馈',
    path: '/recommend'
  },
  {
    id: 'virtual-list',
    title: '虚拟列表',
    icon: '📊',
    desc: '大数据渲染优化、虚拟滚动、动态高度',
    path: '/virtual-list'
  }
])

// 技术亮点数据
const highlights = ref([
  {
    icon: '⚡',
    title: '路由懒加载',
    desc: '使用动态import()实现代码分割，首屏只加载必要代码'
  },
  {
    icon: '📦',
    title: '智能分包',
    desc: 'Vite配置manualChunks，将第三方库分离打包'
  },
  {
    icon: '🔄',
    title: 'Keep-Alive缓存',
    desc: '页面级缓存策略，避免重复渲染和请求'
  },
  {
    icon: '🎨',
    title: '组件封装',
    desc: '高复用性组件设计，Props/Emit规范，插槽灵活扩展'
  }
])

// 处理功能卡片点击
const handleFeatureClick = (feature) => {
  router.push(feature.path)
}
</script>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

/* Hero区域 */
.hero-section {
  text-align: center;
  padding: var(--spacing-xl) 0;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: var(--spacing-md);
}

.title-highlight {
  background: linear-gradient(135deg, #ffd700, #ff6b6b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: var(--spacing-lg);
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-sm);
}

.tech-tag {
  padding: var(--spacing-xs) var(--spacing-md);
  background: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-xl);
  color: white;
  font-size: 0.85rem;
  backdrop-filter: blur(5px);
}

/* 功能区域 */
.features-section,
.highlights-section {
  margin-top: var(--spacing-xl);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
  margin-bottom: var(--spacing-lg);
  padding-left: var(--spacing-md);
  border-left: 4px solid #ffd700;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}

/* 技术亮点 */
.highlights-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(10px);
  animation: slideUp 0.5s ease forwards;
  opacity: 0;
}

.highlight-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.highlight-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  margin-bottom: var(--spacing-xs);
}

.highlight-desc {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}
</style>
