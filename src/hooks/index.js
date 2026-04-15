/**
 * 自定义Hooks - 展示组合式API的复用能力
 * 将可复用的逻辑封装成hooks
 */
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

/**
 * useDebounce - 防抖Hook
 * @param {Ref} value - 需要防抖的响应式值
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Ref} - 防抖后的值
 *
 * 使用场景：搜索输入、窗口resize等频繁触发的事件
 */
export function useDebounce(value, delay = 300) {
  const debouncedValue = ref(value.value)
  let timer = null

  watch(value, (newVal) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debouncedValue.value = newVal
    }, delay)
  })

  onUnmounted(() => {
    if (timer) clearTimeout(timer)
  })

  return debouncedValue
}

/**
 * useThrottle - 节流Hook
 * @param {Function} fn - 需要节流的函数
 * @param {number} interval - 节流间隔（毫秒）
 * @returns {Function} - 节流后的函数
 *
 * 使用场景：滚动事件、按钮点击等需要限制频率的场景
 */
export function useThrottle(fn, interval = 100) {
  let lastTime = 0
  let timer = null

  const throttled = (...args) => {
    const now = Date.now()
    const remaining = interval - (now - lastTime)

    if (remaining <= 0) {
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      lastTime = now
      fn.apply(this, args)
    } else if (!timer) {
      timer = setTimeout(() => {
        lastTime = Date.now()
        timer = null
        fn.apply(this, args)
      }, remaining)
    }
  }

  onUnmounted(() => {
    if (timer) clearTimeout(timer)
  })

  return throttled
}

/**
 * useIntersectionObserver - 可见性观察Hook
 * @param {Object} options - 观察选项
 * @returns {Object} - { targetRef, isVisible, stop }
 *
 * 使用场景：懒加载、无限滚动、曝光统计
 */
export function useIntersectionObserver(options = {}) {
  const targetRef = ref(null)
  const isVisible = ref(false)
  let observer = null

  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px',
    ...options
  }

  const startObserve = () => {
    if (!targetRef.value) return

    observer = new IntersectionObserver(([entry]) => {
      isVisible.value = entry.isIntersecting
    }, defaultOptions)

    observer.observe(targetRef.value)
  }

  const stopObserve = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    startObserve()
  })

  onUnmounted(() => {
    stopObserve()
  })

  return {
    targetRef,
    isVisible,
    stop: stopObserve
  }
}

/**
 * useLocalStorage - 本地存储Hook
 * @param {string} key - 存储键名
 * @param {any} defaultValue - 默认值
 * @returns {Ref} - 响应式的存储值
 *
 * 使用场景：持久化用户偏好、表单数据等
 */
export function useLocalStorage(key, defaultValue) {
  const storedValue = localStorage.getItem(key)
  const value = ref(storedValue ? JSON.parse(storedValue) : defaultValue)

  watch(value, (newVal) => {
    if (newVal === null || newVal === undefined) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(newVal))
    }
  }, { deep: true })

  return value
}

/**
 * useMousePosition - 鼠标位置Hook
 * @returns {Object} - { x, y }
 *
 * 使用场景：拖拽、悬浮效果、画布交互
 */
export function useMousePosition() {
  const x = ref(0)
  const y = ref(0)

  const handleMouseMove = (e) => {
    x.value = e.clientX
    y.value = e.clientY
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
  })

  return { x, y }
}

/**
 * useWindowSize - 窗口尺寸Hook
 * @returns {Object} - { width, height, isMobile, isTablet, isDesktop }
 *
 * 使用场景：响应式布局、条件渲染
 */
export function useWindowSize() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)

  const isMobile = computed(() => width.value < 768)
  const isTablet = computed(() => width.value >= 768 && width.value < 1024)
  const isDesktop = computed(() => width.value >= 1024)

  const handleResize = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  onMounted(() => {
    window.addEventListener('resize', handleResize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })

  return { width, height, isMobile, isTablet, isDesktop }
}

/**
 * useAsync - 异步状态管理Hook
 * @param {Function} asyncFn - 异步函数
 * @param {Object} options - 配置选项
 * @returns {Object} - { data, loading, error, execute }
 *
 * 使用场景：API请求、异步操作状态管理
 */
export function useAsync(asyncFn, options = {}) {
  const data = ref(options.initialData ?? null)
  const loading = ref(false)
  const error = ref(null)

  const execute = async (...args) => {
    loading.value = true
    error.value = null

    try {
      const result = await asyncFn(...args)
      data.value = result
      return result
    } catch (e) {
      error.value = e
      if (options.onError) {
        options.onError(e)
      }
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    execute
  }
}
