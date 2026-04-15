# Vue3 面试演示项目

> 展示Vue3高级技术能力的面试项目，包含组件封装、性能优化、虚拟列表等核心特性

## 技术栈

- **Vue 3.4** - Composition API、响应式系统
- **Vite 5** - 构建工具、HMR、代码分包
- **Vue Router 4** - 路由懒加载、路由守卫
- **Pinia** - 状态管理
- **Marked + Highlight.js** - Markdown渲染与代码高亮

## 项目结构

```
src/
├── components/           # 组件目录
│   ├── common/          # 通用组件
│   │   └── FeatureCard.vue
│   ├── layout/          # 布局组件
│   │   └── AppNav.vue
│   ├── chat/            # 对话组件
│   │   ├── ChatInput.vue
│   │   ├── MessageItem.vue
│   │   └── MarkdownRenderer.vue
│   ├── recommend/       # 推荐组件
│   │   ├── RecommendCard.vue
│   │   └── SkeletonCard.vue
│   └── virtual-list/    # 虚拟列表组件
│       ├── VirtualList.vue
│       └── ListItem.vue
├── views/               # 页面视图
│   ├── HomeView.vue
│   ├── ChatView.vue
│   ├── RecommendView.vue
│   ├── VirtualListView.vue
│   └── NotFoundView.vue
├── hooks/               # 自定义Hooks
│   └── index.js
├── stores/              # Pinia状态管理
│   └── chat.js
├── utils/               # 工具函数
│   └── index.js
├── styles/              # 全局样式
│   └── index.css
├── router/              # 路由配置
│   └── index.js
├── App.vue
└── main.js
```

## 核心技术亮点

### 1. 路由懒加载与代码分包

```javascript
// 路由懒加载 - 每个页面独立chunk
component: () => import(/* webpackChunkName: "chat" */ '@/views/ChatView.vue')

// Vite分包策略
manualChunks: {
  'vue-vendor': ['vue', 'vue-router', 'pinia'],
  'markdown-vendor': ['marked', 'highlight.js']
}
```

### 2. 虚拟列表实现

- 仅渲染可视区域元素
- 使用padding撑开滚动高度
- 支持缓冲区优化
- 渲染10000条数据仅显示约20个DOM节点

### 3. 流式打字效果

- 逐字输出模拟AI响应
- 实时滚动跟随
- Markdown实时渲染

### 4. 组件封装原则

- Props严格验证
- Emits明确定义
- 插槽灵活扩展
- 样式作用域隔离

### 5. 性能优化

- Keep-Alive页面缓存
- 骨架屏加载状态
- 防抖节流处理
- requestAnimationFrame优化滚动

### 6. 自定义Hooks

- useDebounce - 防抖
- useThrottle - 节流
- useIntersectionObserver - 可见性观察
- useLocalStorage - 本地存储
- useAsync - 异步状态管理

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 页面功能

| 页面 | 路由 | 功能说明 |
|------|------|----------|
| 首页 | `/` | 项目概览、功能导航 |
| AI对话 | `/chat` | 流式输出、Markdown渲染 |
| 智能推荐 | `/recommend` | 卡片组件、骨架屏 |
| 虚拟列表 | `/virtual-list` | 大数据渲染优化 |

## 面试要点

### 组件通信方式
- Props / Emits
- Provide / Inject
- Pinia状态管理
- Event Bus（简单场景）

### 响应式原理
- ref vs reactive
- computed缓存机制
- watch vs watchEffect

### 生命周期
- setup语法糖中的生命周期
- onMounted / onUnmounted清理

### 性能优化
- 虚拟列表原理
- 懒加载实现
- 缓存策略
- 防抖节流应用
