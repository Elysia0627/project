<template>
  <article class="case-study-page">
    <div class="page-header">
      <button @click="$emit('setView', 'home')" class="back-button">← 返回首页</button>
      <h1>多重用药的安全性评估</h1>
      <p class="case-meta">案例编号: CS-2023-002 | 日期: 2023年10月26日</p>
    </div>

    <div class="content-grid">
      <section class="main-content">
        <h2>患者背景</h2>
        <p>一位78岁老年男性患者，患有高血压、2型糖尿病和心房颤动，长期服用多种药物。家属在为患者整理药箱时，对药物之间是否存在相互作用感到担忧，因此寻求HealNova的评估。</p>
        <p><strong>当前用药清单：</strong></p>
        <ul>
          <li>缬沙坦（代文）- 降压</li>
          <li>二甲双胍（格华止）- 降糖</li>
          <li>利伐沙班（拜瑞妥）- 抗凝</li>
          <li>布洛芬缓释胶囊 - 因近期关节痛自行服用</li>
        </ul>

        <h2>HealNova 多智能体分析过程</h2>
        <div class="analysis-step">
          <h3>1. 临床药学智能体分析</h3>
          <p><strong>核心发现：</strong> 识别出关键的药物相互作用风险</p>
          <p>临床药学智能体是本次评估的核心。它立即识别出“布洛芬”和“利伐沙班”之间存在严重的相互作用风险。</p>
          <ul>
            <li><strong>风险类型：</strong> 药效学相互作用。</li>
            <li><strong>机制：</strong> 布洛芬等非甾体抗炎药（NSAIDs）会抑制血小板功能并可能损伤胃黏膜，当与抗凝药利伐沙班合用时，会显著增加消化道出血的风险。</li>
            <li><strong>风险等级：</strong> 高。</li>
          </ul>
          <p>此外，智能体还提示布洛芬可能影响缬沙坦的降压效果，并可能对肾功能造成负担，尤其是在老年和同时使用二甲双胍的患者中。</p>
        </div>
        <div class="analysis-step">
          <h3>2. 内科智能体分析</h3>
          <p><strong>临床关联：</strong> 强调监测与替代方案</p>
          <p>内科智能体从临床角度确认了药学智能体的发现。它补充道，对于需要抗炎镇痛的房颤抗凝患者，应首选不影响凝血功能的药物。</p>
          <p><strong>建议：</strong></p>
          <ol>
            <li>立即停用布洛芬。</li>
            <li>对于关节疼痛，建议使用对乙酰氨基酚作为替代。</li>
            <li>如果疼痛持续，应就医评估关节问题，而非自行用药。</li>
          </ol>
        </div>

        <h2>整合报告与最终建议</h2>
        <div class="final-report">
          <h3>综合用药建议</h3>
          <p>HealNova的整合报告以清晰、无歧义的语言向患者家属发出了明确的警告和指导。</p>
          <h3>行动计划</h3>
          <ul>
            <li><strong>紧急行动：</strong> 立即停止服用布洛芬缓释胶囊。</li>
            <li><strong>症状管理：</strong> 如有关节痛，可服用对乙酰氨基酚（扑热息痛），但需注意每日最大剂量。</li>
            <li><strong>监测：</strong> 密切观察是否有黑便、牙龈出血、皮肤瘀斑等出血迹象，如有异常立即就医。</li>
            <li><strong>长期管理：</strong> 整理一份完整的用药清单，在每次就医或购买新药时向医生或药师出示。</li>
          </ul>
        </div>

        <h2>案例总结</h2>
        <p>这个案例展示了HealNova在用药安全这一垂直领域的强大能力。对于普通用户而言，药品说明书复杂难懂，多种药物之间的相互作用更是知识盲区。临床药学智能体通过其专业的知识库，精准识别了潜在的致命风险，并提供了安全的替代方案，有效预防了一次潜在的严重用药不良事件，体现了AI在家庭用药管理中的巨大价值。</p>
      </section>

      <aside class="sidebar-info">
        <div class="info-card">
          <h4>关键信息</h4>
          <ul>
            <li><strong>患者:</strong> 78岁，男性</li>
            <li><strong>主诉:</strong> 多重用药安全性评估</li>
            <li><strong>核心挑战:</strong> 识别药物间相互作用</li>
            <li><strong>HealNova价值:</strong> 预防严重用药不良事件</li>
          </ul>
        </div>
        <div class="info-card">
          <h4>涉及智能体</h4>
          <p>临床药学、内科</p>
        </div>
      </aside>
    </div>
  </article>
</template>

<script setup>
defineEmits(['setView'])
</script>

<style scoped>
.case-study-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: #334155;
}

.page-header {
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
}

.back-button {
  background: none;
  border: none;
  color: var(--brand-600);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1rem;
  padding: 0;
}
.back-button:hover {
  color: var(--brand-800);
}

.page-header h1 {
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--brand-900);
  margin-bottom: 0.5rem;
}

.case-meta {
  font-size: 0.9rem;
  color: #64748b;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 3rem;
}

.main-content h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--brand-800);
  margin-top: 2rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #eef2f6;
}

.main-content p, .main-content li {
  line-height: 1.8;
  margin-bottom: 1rem;
}

.analysis-step {
  margin-bottom: 1.5rem;
  padding-left: 1.5rem;
  border-left: 3px solid var(--brand-100);
}

.analysis-step h3 {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.final-report {
  background: #f8fafc;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 2rem;
}

.final-report h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
}

.final-report ul {
  padding-left: 1.5rem;
}

.sidebar-info .info-card {
  background: #f8fafc;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border: 1px solid #eef2f6;
}

.sidebar-info h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 0.5rem;
}

.sidebar-info ul {
  list-style: none;
  padding: 0;
}

.sidebar-info li {
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
}

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
  .sidebar-info {
    order: -1;
  }
}
</style>
