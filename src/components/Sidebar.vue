<script setup>
import { ref, computed, watch, defineProps, defineEmits } from 'vue'
import IconHome from './icons/IconHome.vue'
import IconChat from './icons/IconChat.vue'
import IconClose from './icons/IconClose.vue'
import IconBookmark from './icons/IconBookmark.vue'

const props = defineProps({
  currentView: { type: String, default: 'home' },
  isOpen: { type: Boolean, default: false }
})
const emit = defineEmits(['update:currentView', 'close', 'scrollTo'])

const localView = ref(props.currentView)
watch(() => props.currentView, (newVal) => {
  localView.value = newVal
})
watch(localView, (newVal) => {
  emit('update:currentView', newVal)
})

const handleScrollTo = (id) => {
  emit('scrollTo', id)
  emit('close') // On mobile, close sidebar after clicking anchor
}

// sessions list (kept for backwards compatibility)
const sessions = ref([])
const activeId = ref('')
const hasSessions = computed(() => sessions.value.length > 0)
</script>

<template>
  <aside class="sidebar" :class="{ open: isOpen }">
    <div class="sidebar-top">
      <div class="logo-area">
        <div class="logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="var(--brand-500)" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M12 12L22 7" stroke="var(--brand-500)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 12V22" stroke="var(--brand-500)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 12L2 7" stroke="var(--brand-500)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17 4.5L7 9.5" stroke="var(--brand-500)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>HealNova</span>
        </div>
        <button class="close-btn" @click="$emit('close')">
          <IconClose />
        </button>
      </div>
      <nav class="nav-main">
        <button class="nav-btn" :class="{ active: localView === 'home' }" @click="localView = 'home'">
          <IconHome />
          <span>首页</span>
        </button>
        <button class="nav-btn" :class="{ active: localView === 'chat' }" @click="localView = 'chat'">
          <IconChat />
          <span>AI 科学诊断</span>
        </button>
      </nav>

      <div v-if="currentView === 'home'" class="anchor-nav">
        <h3 class="list-header">页面导航</h3>
        <nav class="nav-main">
          <button class="nav-btn" @click="handleScrollTo('features')">
            <IconBookmark />
            <span>核心功能</span>
          </button>
          <button class="nav-btn" @click="handleScrollTo('disease-coverage')">
            <IconBookmark />
            <span>疾病覆盖范围</span>
          </button>
          <button class="nav-btn" @click="handleScrollTo('case-studies')">
            <IconBookmark />
            <span>临床案例研究</span>
          </button>
        </nav>
      </div>
    </div>

    <div v-if="hasSessions" class="list-container">
      <h3 class="list-header">会话历史</h3>
      <nav class="list">
        <button
          v-for="s in sessions"
          :key="s.id"
          class="item"
          :class="{ active: s.id === activeId }"
          @click="activeId = s.id"
        >
          <div class="title">{{ s.title }}</div>
          <div class="time">{{ s.time }}</div>
        </button>
      </nav>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  height: 100vh;
  position: sticky;
  top: 0;
  width: 260px;
  background: #f8fafc;
  border-right: 1px solid #eef2f6;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1rem;
  gap: 1.5rem;
  z-index: 1100;
}

.logo-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 0.5rem;
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--brand-800);
}

.close-btn {
  display: none;
}

.nav-main {
  display: grid;
  gap: 0.5rem;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  border: none;
  background: transparent;
  text-align: left;
  font-size: 1rem;
  font-weight: 500;
  color: #334155;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-btn svg {
  width: 20px;
  height: 20px;
  stroke: #64748b;
  transition: stroke 0.2s ease;
}

.nav-btn:hover {
  background-color: #eff5ff;
  color: var(--brand-700);
}

.nav-btn:hover svg {
  stroke: var(--brand-600);
}

.nav-btn.active {
  background-color: var(--brand-50);
  color: var(--brand-800);
  font-weight: 600;
}

.nav-btn.active svg {
  stroke: var(--brand-600);
}

.anchor-nav {
  border-top: 1px solid #eef2f6;
  padding-top: 1.5rem;
  margin-top: 1.5rem;
}

.list-container {
  border-top: 1px solid #eef2f6;
  padding-top: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.list-header {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  padding: 0 0.5rem;
  margin-bottom: 0.75rem;
}

.list {
  display: grid;
  gap: 6px;
}

.item {
  text-align: left;
  border: 1px solid transparent;
  background: #ffffff;
  border-radius: 8px;
  padding: 10px 12px;
  cursor: pointer;
  border: 1px solid #eef2f6;
}
.item:hover {
  border-color: var(--brand-200);
  background-color: #f7fbff;
}
.item.active {
  background: var(--brand-50);
  border-color: var(--brand-300);
}
.title {
  font-size: 14px;
  color: #1e293b;
}
.time {
  font-size: 12px;
  color: #64748b;
}

@media (max-width: 1024px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    transform: translateX(-100%);
    transition: transform 0.3s ease-in-out;
    box-shadow: 0 0 20px rgba(0,0,0,0.1);
  }
  .sidebar.open {
    transform: translateX(0);
  }
  .close-btn {
    display: block;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
  }
  .close-btn svg {
    width: 24px;
    height: 24px;
    stroke: #64748b;
  }
}
</style>


