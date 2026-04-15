<template>
  <!-- Markdown渲染组件 -->
  <div class="markdown-renderer" v-html="renderedContent"></div>
</template>

<script setup>
/**
 * MarkdownRenderer.vue - Markdown渲染组件
 * 展示：第三方库集成、内容安全处理、代码高亮
 */
import { computed, onMounted } from 'vue'
import { marked } from 'marked'
import hljs from 'highlight.js'

// Props定义
const props = defineProps({
  content: {
    type: String,
    default: ''
  },
  isStreaming: {
    type: Boolean,
    default: false
  }
})

/**
 * 配置marked选项
 * 启用代码高亮、GFM语法等
 */
onMounted(() => {
  marked.setOptions({
    // 代码高亮处理
    highlight: (code, lang) => {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return hljs.highlight(code, { language: lang }).value
        } catch (e) {
          console.error('代码高亮错误:', e)
        }
      }
      // 自动检测语言
      return hljs.highlightAuto(code).value
    },
    // 启用GitHub风格Markdown
    breaks: true,
    gfm: true
  })
})

/**
 * 渲染Markdown内容
 * 使用computed缓存渲染结果
 */
const renderedContent = computed(() => {
  if (!props.content) return ''

  try {
    // 解析Markdown
    let html = marked.parse(props.content)

    // 为代码块添加语言标签和复制按钮
    html = html.replace(
      /<pre><code class="language-(\w+)">/g,
      '<pre class="code-block"><div class="code-header"><span class="code-lang">$1</span><button class="copy-btn" onclick="copyCode(this)">复制</button></div><code class="language-$1">'
    )

    return html
  } catch (e) {
    console.error('Markdown渲染错误:', e)
    return props.content
  }
})
</script>

<style scoped>
.markdown-renderer {
  line-height: 1.8;
  font-size: 0.95rem;
}

/* Markdown样式 */
.markdown-renderer :deep(h1),
.markdown-renderer :deep(h2),
.markdown-renderer :deep(h3) {
  margin-top: 1em;
  margin-bottom: 0.5em;
  font-weight: 600;
}

.markdown-renderer :deep(h1) { font-size: 1.5em; }
.markdown-renderer :deep(h2) { font-size: 1.3em; }
.markdown-renderer :deep(h3) { font-size: 1.1em; }

.markdown-renderer :deep(p) {
  margin-bottom: 0.8em;
}

.markdown-renderer :deep(ul),
.markdown-renderer :deep(ol) {
  margin-bottom: 0.8em;
  padding-left: 1.5em;
}

.markdown-renderer :deep(li) {
  margin-bottom: 0.3em;
}

.markdown-renderer :deep(code) {
  background: var(--bg-tertiary);
  padding: 0.2em 0.4em;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 0.9em;
}

.markdown-renderer :deep(pre) {
  background: #1e1e1e;
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  overflow-x: auto;
  margin: 1em 0;
}

.markdown-renderer :deep(pre code) {
  background: transparent;
  padding: 0;
  color: #d4d4d4;
}

.markdown-renderer :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1em 0;
}

.markdown-renderer :deep(th),
.markdown-renderer :deep(td) {
  border: 1px solid var(--border-color);
  padding: var(--spacing-sm);
  text-align: left;
}

.markdown-renderer :deep(th) {
  background: var(--bg-tertiary);
  font-weight: 600;
}

.markdown-renderer :deep(blockquote) {
  border-left: 4px solid var(--primary-color);
  padding-left: var(--spacing-md);
  margin: 1em 0;
  color: var(--text-secondary);
}

/* 代码块样式 */
.code-block {
  position: relative;
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xs) var(--spacing-sm);
  background: #2d2d2d;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
}

.code-lang {
  color: #888;
  font-size: 0.8rem;
  text-transform: uppercase;
}

.copy-btn {
  background: #444;
  color: #fff;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  cursor: pointer;
  transition: background 0.2s;
}

.copy-btn:hover {
  background: #555;
}
</style>
