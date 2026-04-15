# 面试常见问题解答

## 一、Vue3核心特性

### 1. Composition API vs Options API

**Composition API优势：**
- 更好的逻辑复用（自定义Hooks）
- 更清晰的代码组织（按功能而非选项）
- 更好的TypeScript支持
- 更小的打包体积（Tree-shaking友好）

```javascript
// Options API - 按选项组织
export default {
  data() { return { count: 0 } },
  methods: { increment() { this.count++ } },
  mounted() { console.log('mounted') }
}

// Composition API - 按功能组织
import { ref, onMounted } from 'vue'
const count = ref(0)
const increment = () => count.value++
onMounted(() => console.log('mounted'))
```

### 2. ref vs reactive

| 特性 | ref | reactive |
|------|-----|----------|
| 适用类型 | 基本类型 + 对象 | 仅对象/数组 |
| 访问方式 | .value | 直接访问 |
| 解构 | 保持响应性 | 需要toRefs |
| 重新赋值 | 可以 | 不可以 |

### 3. 响应式原理

Vue3使用Proxy实现响应式，相比Vue2的Object.defineProperty：
- 可以检测对象属性的添加和删除
- 可以检测数组索引和length的变化
- 支持Map、Set等数据结构
- 性能更好（惰性代理）

## 二、性能优化

### 1. 虚拟列表原理

```
┌─────────────────────────────┐
│      可视区域（渲染）         │  ← 只渲染这部分
├─────────────────────────────┤
│      缓冲区（预渲染）         │  ← 提前渲染，减少白屏
├─────────────────────────────┤
│                             │
│      未渲染区域              │  ← 使用padding撑开
│      (phantom元素)          │
│                             │
└─────────────────────────────┘
```

**核心计算：**
- startIndex = Math.floor(scrollTop / itemHeight)
- endIndex = startIndex + visibleCount + bufferSize
- offset = startIndex * itemHeight

### 2. 代码分包策略

```javascript
// vite.config.js
manualChunks: {
  'vue-vendor': ['vue', 'vue-router', 'pinia'],  // 框架代码
  'markdown-vendor': ['marked', 'highlight.js'], // 功能模块
  'utils-vendor': ['@vueuse/core']               // 工具库
}
```

**分包原则：**
- 框架代码单独打包（变化少，缓存命中率高）
- 第三方库按功能分组
- 业务代码按路由分割

### 3. Keep-Alive缓存

```vue
<keep-alive :include="['HomeView', 'ChatView']" :max="5">
  <router-view />
</keep-alive>
```

**注意事项：**
- 控制缓存数量，避免内存溢出
- 大数据页面不建议缓存
- 使用include/exclude精确控制

## 三、组件设计

### 1. Props验证

```javascript
props: {
  // 基础验证
  title: String,

  // 多类型验证
  value: [String, Number],

  // 必填验证
  required: {
    type: String,
    required: true
  },

  // 默认值
  items: {
    type: Array,
    default: () => []
  },

  // 自定义验证
  status: {
    validator: (val) => ['active', 'inactive'].includes(val)
  }
}
```

### 2. 插槽设计

```vue
<!-- 默认插槽 -->
<slot></slot>

<!-- 具名插槽 -->
<slot name="header"></slot>

<!-- 作用域插槽 -->
<slot :item="item" :index="index"></slot>

<!-- 使用 -->
<template #default="{ item, index }">
  <div>{{ item.name }} - {{ index }}</div>
</template>
```

### 3. 组件通信

| 场景 | 方式 |
|------|------|
| 父→子 | Props |
| 子→父 | Emits |
| 跨层级 | Provide/Inject |
| 全局状态 | Pinia |
| 兄弟组件 | Pinia / Event Bus |

## 四、路由与状态管理

### 1. 路由守卫

```javascript
// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 权限验证
  // 页面标题设置
  // 进度条控制
  next()
})

// 路由独享守卫
{
  path: '/admin',
  beforeEnter: (to, from) => {
    // 管理员权限检查
  }
}

// 组件内守卫
onBeforeRouteLeave((to, from) => {
  // 离开确认
})
```

### 2. Pinia vs Vuex

| 特性 | Pinia | Vuex |
|------|-------|------|
| 模块化 | 天然支持 | 需要modules |
| TypeScript | 完美支持 | 需要额外配置 |
| Mutations | 不需要 | 必须 |
| Composition API | 原生支持 | 需要setup语法 |
| 代码体积 | 更小 | 较大 |

## 五、实战技巧

### 1. 防抖节流

```javascript
// 防抖 - 搜索输入
const debouncedSearch = useDebounce(searchText, 300)

// 节流 - 滚动事件
const throttledScroll = useThrottle(handleScroll, 100)
```

### 2. 懒加载图片

```javascript
// 使用IntersectionObserver
const { targetRef, isVisible } = useIntersectionObserver()

// 模板中
<img v-if="isVisible" :src="imageUrl" />
<div v-else ref="targetRef" class="placeholder" />
```

### 3. 错误处理

```javascript
// 全局错误处理
app.config.errorHandler = (err, instance, info) => {
  console.error('全局错误:', err)
  // 上报错误监控平台
}

// 组件内错误边界
onErrorCaptured((err, instance, info) => {
  // 处理错误
  return false // 阻止错误继续传播
})
```

## 六、项目亮点总结

1. **架构设计**：清晰的目录结构，模块化组织
2. **性能优化**：虚拟列表、懒加载、分包策略
3. **组件封装**：高复用性、Props验证、插槽设计
4. **状态管理**：Pinia状态管理、持久化
5. **用户体验**：骨架屏、流式输出、动画过渡
6. **代码质量**：详细注释、类型验证、错误处理
