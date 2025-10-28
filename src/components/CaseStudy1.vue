<template>
  <article class="case-study-page">
    <div class="page-header">
      <button @click="$emit('setView', 'home')" class="back-button">← 返回首页</button>
      <h1>复杂腹痛的鉴别诊断</h1>
      <p class="case-meta">案例编号: CS-2023-001 | 日期: 2023年10月26日</p>
    </div>

    <div class="content-grid">
      <section class="main-content">
        <h2>患者主诉与病史</h2>
        <p>一位45岁中年女性，因“间歇性右下腹痛3月，伴腹胀”前来咨询。患者自述疼痛为钝痛，无放射痛，与饮食无明确关联，排便习惯无改变。无发热、恶心、呕吐等症状。既往体健，无手术史，无类似发作史。</p>

        <h2>HealNova 多智能体分析过程</h2>
        <div class="analysis-step">
          <h3>1. 内科智能体分析</h3>
          <p><strong>初步印象：</strong> 肠易激综合征（IBS）？慢性阑尾炎？</p>
          <p>内科智能体首先从消化系统常见疾病入手。考虑到患者为中年女性，症状慢性且不剧烈，肠易激综合征是常见的可能性。然而，疼痛部位局限于右下腹，需要警惕慢性阑尾炎等器质性病变。智能体建议进行腹部超声和结肠镜检查以作排查。</p>
        </div>
        <div class="analysis-step">
          <h3>2. 外科智能体分析</h3>
          <p><strong>补充视角：</strong> 需排除妇科及泌尿系统来源</p>
          <p>外科智能体指出，对于女性患者的右下腹痛，仅考虑消化系统是不全面的。它强调了鉴别诊断的重要性，并提出：</p>
          <ul>
            <li><strong>妇科来源：</strong> 卵巢囊肿蒂扭转、慢性盆腔炎、子宫内膜异位症等。</li>
            <li><strong>泌尿系统来源：</strong> 右侧输尿管结石。</li>
          </ul>
          <p>该智能体强烈建议进行盆腔超声检查，并询问更详细的月经史。</p>
        </div>
        <div class="analysis-step">
          <h3>3. 临床药学智能体审查</h3>
          <p><strong>评估：</strong> 无用药冲突</p>
          <p>由于患者未长期服用任何药物，临床药学智能体未发现药物相关问题，但提醒如果后续使用解痉药物（如匹维溴铵），需注意可能出现的口干、便秘等副作用。</p>
        </div>

        <h2>整合报告与最终建议</h2>
        <div class="final-report">
          <h3>综合诊断意见</h3>
          <p>HealNova的整合报告采纳了各专科智能体的意见，最终形成了一份结构化的建议。报告强调，虽然IBS可能性存在，但必须优先排除更严重的器质性病变。</p>
          <h3>行动计划</h3>
          <ol>
            <li><strong>首要检查：</strong> 腹部+盆腔联合超声检查。这是无创且性价比最高的检查，可以同时评估消化、泌尿和妇科器官。</li>
            <li><strong>实验室检查：</strong> 血常规、C反应蛋白（CRP）以评估炎症水平。</li>
            <li><strong>后续步骤：</strong> 如果超声无殊，可考虑结肠镜检查。同时，建议患者记录疼痛日记，详细描述疼痛与活动、情绪、月经周期等的关系。</li>
          </ol>
        </div>

        <h2>案例总结</h2>
        <p>本案例凸显了多智能体协作的优势。如果仅有内科模型，可能会过分关注消化道问题，而延误对妇科等其他系统疾病的排查。外科智能体的介入，提供了关键的“跨界”思路，确保了诊断的全面性，这在临床实践中对于避免漏诊、误诊至关重要。</p>
      </section>

      <aside class="sidebar-info">
        <div class="info-card">
          <h4>关键信息</h4>
          <ul>
            <li><strong>患者:</strong> 45岁，女性</li>
            <li><strong>主诉:</strong> 间歇性右下腹痛</li>
            <li><strong>核心挑战:</strong> 鉴别诊断范围广</li>
            <li><strong>HealNova价值:</strong> 拓宽诊断思路，避免专科局限</li>
          </ul>
        </div>
        <div class="info-card">
          <h4>涉及智能体</h4>
          <p>内科、外科、临床药学</p>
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

.final-report ol {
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
