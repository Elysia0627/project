<script setup>
import { ref, nextTick } from 'vue'
import MedicalChat from './components/MedicalChat.vue'
import Sidebar from './components/Sidebar.vue'
import ProjectHome from './components/ProjectHome.vue'
import IconMenu from './components/icons/IconMenu.vue'
import CaseStudy1 from './components/CaseStudy1.vue'
import CaseStudy2 from './components/CaseStudy2.vue'

const currentView = ref('home') // 'home' | 'chat' | 'case1' | 'case2'
const isSidebarOpen = ref(false)

function setView(view) {
  currentView.value = view
  isSidebarOpen.value = false // Close sidebar on navigation
}

function handleScrollTo(id) {
  if (currentView.value !== 'home') {
    setView('home')
    // Wait for the DOM to update before scrolling
    nextTick(() => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    })
  } else {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<template>
  <div class="layout">
    <div class="mobile-header">
      <button class="menu-toggle" @click="isSidebarOpen = true">
        <IconMenu />
      </button>
      <span class="mobile-title">HealNova</span>
    </div>

    <div v-if="isSidebarOpen" class="sidebar-overlay" @click="isSidebarOpen = false"></div>
    
    <Sidebar 
      :currentView="currentView" 
      @update:currentView="setView"
      :isOpen="isSidebarOpen"
      @close="isSidebarOpen = false"
      @scrollTo="handleScrollTo"
    />
    <main class="main">
      <ProjectHome v-if="currentView === 'home'" @setView="setView" />
      <CaseStudy1 v-else-if="currentView === 'case1'" @setView="setView" />
      <CaseStudy2 v-else-if="currentView === 'case2'" @setView="setView" />
      <MedicalChat v-else />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  background-color: #ffffff;
}
.main {
  flex: 1;
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  transition: filter 0.3s ease;
}

.mobile-header {
  display: none;
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 1024px) {
  .main {
    padding-top: 60px; /* Space for fixed mobile header */
  }
  .mobile-header {
    display: flex;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: #ffffff;
    border-bottom: 1px solid #eef2f6;
    padding: 0 1rem;
    z-index: 100;
  }
  .menu-toggle {
    background: none;
    border: none;
    padding: 0.5rem;
    margin-right: 1rem;
    cursor: pointer;
  }
  .menu-toggle svg {
    width: 24px;
    height: 24px;
    stroke: #334155;
  }
  .mobile-title {
    font-weight: 600;
    color: var(--brand-800);
  }

  .sidebar-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: block;
  }
}
</style>
