# 医疗多智能体大模型聊天页面

本项目增加了一个医疗多智能体会诊页面：
- 4 个专科 Agent：内科、儿科、外科、临床药学
- 1 个聚合 Agent：对 4 个意见进行整合，生成最终报告

## 运行

1. 配置环境变量（Vite）：在项目根目录创建 `.env.local`（不会提交到版本库）。

```
VITE_OPENAI_BASE_URL=https://api.openai.com/v1
VITE_OPENAI_API_KEY=sk-xxxx
VITE_OPENAI_MODEL=gpt-4o-mini
```

如果你使用自建/代理服务，请将 `VITE_OPENAI_BASE_URL` 指向兼容 OpenAI Chat Completions 的服务地址。

当使用 OpenRouter 等聚合服务时，若遇到 429 限流，请：
- 在 `VITE_OPENAI_API_KEY` 中填入你自己的密钥（而非公共/演示密钥）以获取独立额度；
- 稍后重试；
- 或在模型选择处使用限流更宽松/付费的模型。

2. 启动

```
npm install
npm run dev
```

## 主要文件

- `src/components/MedicalChat.vue`：聊天与结果展示页面
- `src/services/openaiClient.js`：OpenAI 兼容 API 客户端
- `src/services/medicalOrchestrator.js`：多 Agent 协同编排逻辑

## 注意

该页面用于健康教育和信息参考，不能替代临床诊疗。遇到紧急情况请及时就医。