<script setup>
import IconCheck from './icons/IconCheck.vue'
import IconLungs from './icons/IconLungs.vue'
import IconHeart from './icons/IconHeart.vue'
import IconVirus from './icons/IconVirus.vue'
import IconBaby from './icons/IconBaby.vue'
</script>

<template>
  <div class="project-home">
    <header class="hero">
      <div class="hero-content">
        <h1 class="hero-title">多智能体医疗诊断平台</h1>
        <p class="tagline">
          HealNova结合内科、儿科、外科与临床药学的 AI 会诊 — 为患者与临床提供结构化、循证且可操作的建议。
        </p>
        <div class="actions">
          <button class="cta-button" @click="$emit('setView', 'chat')">开始咨询</button>
          <button class="secondary-button">了解更多</button>
        </div>
      </div>
      <div class="hero-image">
        <img src="/hero-image.svg" alt="Medical illustration" />
      </div>
    </header>

    <section id="features" class="features-section">
      <div class="intro">
        <h2>核心功能</h2>
        <p>我们整合多个专科AI智能体的分析，生成一份全面、易于理解的报告。</p>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5,16.5h3V13.5h-3V16.5z M10.5,12h3V9h-3V12z M10.5,7.5h3V4.5h-3V7.5z M9,16.5h-3V13.5h3V16.5z M9,12h-3V9h3V12z M9,7.5h-3V4.5h3V7.5z M15,19.5v-15h3V19.5H15z"/></svg>
          </div>
          <h3>多专科并行分析</h3>
          <p>四位专科智能体同时评估病情，提供广阔的鉴别诊断视角，减少单一模型偏见。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12,2C6.5,2,2,6.5,2,12s4.5,10,10,10s10-4.5,10-10S17.5,2,12,2z M12,20c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S16.4,20,12,20z M12.5,15.5v-5.7l-3.2,3.2l-1.1-1.1l4.2-4.2h1.1V15.5H12.5z"/></svg>
          </div>
          <h3>面向患者的整合报告</h3>
          <p>将复杂的医学术语转化为通俗易懂的语言，提供明确的行动计划与风险提示。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5,3h-9C6.7,3,6,3.7,6,4.5v15C6,20.3,6.7,21,7.5,21h9c0.8,0,1.5-0.7,1.5-1.5v-15C18,3.7,17.3,3,16.5,3z M15,19H9V5h6V19z M10.5,11.5h3V13h-3V11.5z M10.5,14.5h3V16h-3V14.5z M10.5,8.5h3V10h-3V8.5z"/></svg>
          </div>
          <h3>安全、透明与可追溯</h3>
          <p>最终报告附带所有专科智能体的原始输出，便于专业人士审查和验证，确保决策透明。</p>
        </div>
      </div>
    </section>

    <section class="how-it-works">
       <h2>工作流程</h2>
       <div class="steps">
         <div class="step"><span>1</span><p>输入您的症状、病史和疑虑</p></div>
         <div class="step-arrow">→</div>
         <div class="step"><span>2</span><p>AI智能体进行多维度分析</p></div>
         <div class="step-arrow">→</div>
         <div class="step"><span>3</span><p>生成整合报告与行动建议</p></div>
       </div>
    </section>

    <section id="disease-coverage" class="disease-coverage">
      <div class="intro">
        <h2>疾病覆盖范围</h2>
        <p>我们的模型覆盖了广泛的医学领域，能够为多种常见及复杂情况提供初步评估。</p>
      </div>
      <div class="coverage-grid">
        <div class="coverage-card">
          <IconLungs />
          <h4>慢性病管理</h4>
          <p>高血压、糖尿病、慢性阻塞性肺病(COPD)等。</p>
        </div>
        <div class="coverage-card">
          <IconHeart />
          <h4>心血管风险</h4>
          <p>胸痛、心悸、头晕等症状的初步风险分层。</p>
        </div>
        <div class="coverage-card">
          <IconVirus />
          <h4>常见感染</h4>
          <p>呼吸道、消化道及泌尿系统感染的初步鉴别。</p>
        </div>
        <div class="coverage-card">
          <IconBaby />
          <h4>儿科常见病</h4>
          <p>发热、咳嗽、腹泻等儿童常见症状的评估。</p>
        </div>
      </div>
    </section>

    <section id="case-studies" class="case-studies">
      <div class="intro">
        <h2>临床案例研究</h2>
        <p>探索 HealNova 如何在模拟的真实世界场景中提供帮助。</p>
      </div>
      <div class="case-study">
        <div class="case-image">
          <img src="/case-study-1.svg" alt="Case Study Illustration 1" />
        </div>
        <div class="case-content">
          <h3>复杂腹痛的鉴别诊断</h3>
          <p>一位中年女性，主诉间歇性右下腹痛伴腹胀。HealNova 的多专科分析不仅考虑了常见的消化系统问题，外科智能体还提示了需排除卵巢或泌尿系统来源的可能，为临床医生提供了更广阔的思路。</p>
          <button @click="$emit('setView', 'case1')" class="read-more">阅读完整案例 →</button>
        </div>
      </div>
      <div class="case-study reverse">
        <div class="case-image">
          <img src="/case-study-2.svg" alt="Case Study Illustration 2" />
        </div>
        <div class="case-content">
          <h3>多重用药的安全性评估</h3>
          <p>一位老年患者同时服用降压药、降糖药和抗凝药。临床药师智能体识别出其中两种药物之间存在潜在的相互作用风险，并建议监测特定指标，有效预防了潜在的用药不良事件。</p>
          <button @click="$emit('setView', 'case2')" class="read-more">阅读完整案例 →</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.project-home {
  color: var(--text-primary, #1e293b);
  padding: 0 1rem 2rem 1rem;
  max-width: 1100px;
  margin: 0 auto;
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 3rem;
  padding: 3rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--brand-900);
  line-height: 1.2;
  margin-bottom: 1rem;
}

.tagline {
  font-size: 1.1rem;
  color: #475569;
  margin-bottom: 2rem;
  max-width: 500px;
}

.actions {
  display: flex;
  gap: 1rem;
}

.cta-button, .secondary-button {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: 1px solid transparent;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cta-button {
  background: var(--brand-600);
  color: white;
  box-shadow: 0 4px 14px rgba(79, 163, 255, 0.25);
}
.cta-button:hover {
  background: var(--brand-700);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(79, 163, 255, 0.3);
}

.secondary-button {
  background: #f1f5f9;
  color: #334155;
  border-color: #e2e8f0;
}
.secondary-button:hover {
  background: #e2e8f0;
  border-color: #cbd5e1;
}

.hero-image img {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
}

.features-section {
  padding: 3rem 0;
}

.intro {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 2.5rem auto;
}

.intro h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.intro p {
  color: #475569;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #eef2f6;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  text-align: center;
}

.feature-icon {
  margin-bottom: 1rem;
}
.feature-icon svg {
  width: 40px;
  height: 40px;
  color: var(--brand-500);
}

.feature-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
}

.how-it-works {
  background: #f8fafc;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}
.how-it-works h2 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}
.steps {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}
.step {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.step span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background: var(--brand-500);
  color: white;
  font-weight: 700;
}
.step-arrow {
  color: #94a3b8;
  font-size: 1.5rem;
}

/* Disease Coverage Section */
.disease-coverage {
  padding: 3rem 0;
}
.coverage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-top: 2.5rem;
}
.coverage-card {
  background: #f8fafc;
  border: 1px solid #eef2f6;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.coverage-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
}
.coverage-card svg {
  width: 36px;
  height: 36px;
  color: var(--brand-600);
  margin-bottom: 1rem;
}
.coverage-card h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
.coverage-card p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Case Studies Section */
.case-studies {
  padding: 3rem 0;
  border-top: 1px solid #e2e8f0;
}
.case-study {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}
.case-study + .case-study {
  margin-top: 4rem;
}
.case-study.reverse {
  grid-template-columns: 1fr 1fr;
}
.case-study.reverse .case-image {
  order: 2;
}
.case-image img {
  width: 100%;
  border-radius: 12px;
  background: white;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}
.case-content h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--brand-800);
  margin-bottom: 1rem;
}
.case-content p {
  line-height: 1.7;
  color: #475569;
  margin-bottom: 1.5rem;
}
.read-more {
  color: var(--brand-600);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
  background: none;
  border: none;
  padding: 0;
  font-size: inherit;
  cursor: pointer;
}
.read-more:hover {
  color: var(--brand-800);
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .hero-image {
    order: -1;
    margin-bottom: 2rem;
  }
  .actions {
    justify-content: center;
  }
  .steps {
    flex-direction: column;
  }
  .step-arrow {
    transform: rotate(90deg);
  }
  .case-study, .case-study.reverse {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .case-study.reverse .case-image {
    order: -1;
  }
}
</style>

