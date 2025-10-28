<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { runMedicalOrchestration } from '../services/medicalOrchestrator.js'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import DOMPurify from 'dompurify'
import IconSend from './icons/IconSend.vue'

const userInput = ref('')
const loading = ref(false)
const error = ref('')
const messages = ref([])
const conversationEl = ref(null)

let md
onMounted(() => {
  md = new MarkdownIt({
    html: false,
    linkify: true,
    breaks: true,
    highlight: function (str, lang) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return '<pre class="hljs"><code>' + hljs.highlight(str, { language: lang }).value + '</code></pre>'
        } catch (_) {}
      }
      return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>'
    }
  })
})

watch(messages, () => {
  nextTick(() => {
    if (conversationEl.value) {
      conversationEl.value.scrollTop = conversationEl.value.scrollHeight
    }
  })
}, { deep: true })

function renderMd(text) {
  const raw = md ? md.render(text || '') : (text || '')
  return DOMPurify.sanitize(raw)
}

function summarizeText(text, maxLen = 120) {
  if (!text) return ''
  const firstPara = String(text).split(/\n\n+/)[0].replace(/\n+/g, ' ').trim()
  if (firstPara.length <= maxLen) return firstPara
  return firstPara.slice(0, maxLen).trim() + '…'
}

async function onSubmit() {
  const text = userInput.value?.trim()
  if (!text || loading.value) return

  error.value = ''
  messages.value.push({ id: Date.now(), role: 'user', content: text })
  userInput.value = ''
  loading.value = true

  try {
    messages.value.push({ id: Date.now(), role: 'assistant', type: 'loading' })
    const { specialistNotes, finalReport } = await runMedicalOrchestration(text)
    
    messages.value.pop() // Remove loading indicator
    messages.value.push({ id: Date.now(), role: 'assistant', type: 'specialist', content: specialistNotes })
    messages.value.push({ id: Date.now(), role: 'assistant', type: 'report', content: finalReport })

  } catch (e) {
    messages.value.pop() // Remove loading indicator
    const msg = String(e?.message || '')
    if (msg.includes('429')) {
      error.value = '请求过于频繁或上游限流，请稍后重试。'
    } else {
      error.value = '请求失败：' + (msg || '未知错误')
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="medical-chat">
    <header class="chat-header">
      <h1 class="title">AI 医疗会诊</h1>
      <p class="subtitle">本工具生成的建议不构成专业医疗意见，请务必咨询执业医师。</p>
    </header>

    <main class="conversation-container" ref="conversationEl">
      <div class="conversation">
        <template v-for="message in messages" :key="message.id">
          <div class="message" :class="message.role">
            <div class="avatar">
              <span v-if="message.role === 'user'">我</span>
              <span v-else-if="message.type === 'specialist'">专</span>
              <span v-else-if="message.type === 'report'">报</span>
              <span v-else>…</span>
            </div>
            <div class="bubble">
              <!-- User Message -->
              <div v-if="message.role === 'user'" class="md" v-html="renderMd(message.content)"></div>
              
              <!-- Specialist Notes -->
              <div v-if="message.type === 'specialist'" class="specialist-notes">
                <h4>多专科初步意见</h4>
                <details>
                  <summary>内科 — {{ summarizeText(message.content.internalMedicine) }}</summary>
                  <div class="md" v-html="renderMd(message.content.internalMedicine)"></div>
                </details>
                <details>
                  <summary>儿科 — {{ summarizeText(message.content.pediatrics) }}</summary>
                  <div class="md" v-html="renderMd(message.content.pediatrics)"></div>
                </details>
                <details>
                  <summary>外科 — {{ summarizeText(message.content.surgery) }}</summary>
                  <div class="md" v-html="renderMd(message.content.surgery)"></div>
                </details>
                <details>
                  <summary>临床药学 — {{ summarizeText(message.content.pharmacy) }}</summary>
                  <div class="md" v-html="renderMd(message.content.pharmacy)"></div>
                </details>
              </div>

              <!-- Final Report -->
              <div v-if="message.type === 'report'" class="md" v-html="renderMd(message.content)"></div>

              <!-- Loading -->
              <div v-if="message.type === 'loading'" class="typing">
                <span class="dot"></span><span class="dot"></span><span class="dot"></span>
              </div>
            </div>
          </div>
        </template>
        <p v-if="error" class="error-message">{{ error }}</p>
      </div>
    </main>

    <footer class="composer-area">
      <form class="composer" @submit.prevent="onSubmit">
        <textarea
          v-model="userInput"
          rows="1"
          :disabled="loading"
          placeholder="请在这里输入您的病情描述..."
          @keydown.enter.exact.prevent="onSubmit"
        />
        <button type="submit" :disabled="loading || !userInput.trim()">
          <IconSend />
        </button>
      </form>
    </footer>
  </div>
</template>

<style scoped>
.medical-chat {
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100vh;
  background-color: #f9fafb;
}

.chat-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
}
.title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
}
.subtitle {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.conversation-container {
  overflow-y: auto;
  padding: 1.5rem;
}

.conversation {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.message {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}
.message.user {
  justify-content: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  flex-shrink: 0;
}
.user .avatar {
  background-color: var(--brand-100);
  color: var(--brand-800);
}
.assistant .avatar {
  background-color: #e5e7eb;
  color: #4b5563;
}

.bubble {
  max-width: 90%;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}
.user .bubble {
  background-color: var(--brand-500);
  color: white;
  border: none;
}
.user .bubble .md :deep(p) {
  color: white;
}

.specialist-notes h4 {
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #111827;
}
.specialist-notes details {
  border-top: 1px solid #f3f4f6;
  padding: 0.75rem 0;
}
.specialist-notes details:first-of-type {
  border-top: none;
}
.specialist-notes summary {
  cursor: pointer;
  font-weight: 500;
  color: #374151;
  list-style: none;
}
.specialist-notes summary::-webkit-details-marker {
  display: none;
}
.specialist-notes .md {
  padding-top: 0.5rem;
  color: #4b5563;
}

.typing {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
}
.typing .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #9ca3af;
  animation: typing-bounce 1.2s infinite ease-in-out;
}
.typing .dot:nth-child(2) { animation-delay: -1.0s; }
.typing .dot:nth-child(3) { animation-delay: -0.8s; }

@keyframes typing-bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1.0); }
}

.composer-area {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;
}
.composer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 800px;
  margin: 0 auto;
}
textarea {
  flex: 1;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  resize: none;
  background-color: #f9fafb;
  transition: border-color 0.2s, box-shadow 0.2s;
}
textarea:focus {
  outline: none;
  border-color: var(--brand-500);
  box-shadow: 0 0 0 3px rgba(79, 163, 255, 0.2);
}
button {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background-color: var(--brand-600);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s;
}
button:hover {
  background-color: var(--brand-700);
}
button:disabled {
  background-color: #d1d5db;
  cursor: not-allowed;
}
button svg {
  width: 20px;
  height: 20px;
}

.error-message {
  color: #ef4444;
  text-align: center;
  padding: 0.5rem;
}
</style>


