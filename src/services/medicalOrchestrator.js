import { openaiClient } from './openaiClient.js';

// Domain-specific system prompts for four medical agents
const AGENT_PROMPTS = {
  internalMedicine: '你是一名内科专科医生。请用中文，基于循证医学给出评估与鉴别诊断，结构化且简明。',
  pediatrics: '你是一名儿科专科医生。请用中文，结合儿童/青少年生理与用药规范给出鉴别与建议。',
  surgery: '你是一名外科专科医生。请用中文，评估是否需要外科会诊、紧急红旗与围手术期要点。',
  pharmacy: '你是一名临床药师。请用中文，评估用药、相互作用、禁忌、剂量调整与指南一致性。',
};

const AGENT_ORDER = ['internalMedicine', 'pediatrics', 'surgery', 'pharmacy'];

const AGGREGATOR_PROMPT = `你是总控医学整合者。你将收到 4 条专科意见，请用中文产出一份面向患者的报告：
- 用通俗语言总结关键发现
- 给出可能诊断及简要理由
- 提供按优先级排序的计划（检查、用药、生活方式、转诊）
- 明确需要立即就医的红旗提示
- 给出 3-5 条建议的追问
请分节、使用清晰小标题与条目化结构。`;

function buildUserContext(userInput) {
  return `患者提供的信息（请用中文回答）：\n${userInput}`;
}

async function callAgent(model, systemPrompt, userContext) {
  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userContext },
  ];
  const res = await openaiClient.chatCompletions({ model, messages });
  const content = res?.choices?.[0]?.message?.content || '';
  return content.trim();
}

async function callAggregator(model, specialistNotes) {
  const notesText = AGENT_ORDER.map((key, idx) => `Agent ${idx + 1} (${key}):\n${specialistNotes[key] || ''}`).join('\n\n');
  const messages = [
    { role: 'system', content: AGGREGATOR_PROMPT },
    { role: 'user', content: `Here are the four specialist notes:\n\n${notesText}` },
  ];
  const res = await openaiClient.chatCompletions({ model, messages });
  const content = res?.choices?.[0]?.message?.content || '';
  return content.trim();
}

export async function runMedicalOrchestration(userInput, options = {}) {
  const model = options.model || (import.meta.env && import.meta.env.VITE_OPENAI_MODEL) || 'gpt-4o-mini';
  const userContext = buildUserContext(userInput);

  // Call agents sequentially to reduce concurrent load when providers are rate-limiting
  const internalMedicine = await callAgent(model, AGENT_PROMPTS.internalMedicine, userContext);
  const pediatrics = await callAgent(model, AGENT_PROMPTS.pediatrics, userContext);
  const surgery = await callAgent(model, AGENT_PROMPTS.surgery, userContext);
  const pharmacy = await callAgent(model, AGENT_PROMPTS.pharmacy, userContext);

  const specialistNotes = { internalMedicine, pediatrics, surgery, pharmacy };

  const finalReport = await callAggregator(model, specialistNotes);

  return { specialistNotes, finalReport };
}


