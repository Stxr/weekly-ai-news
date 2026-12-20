[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=7) · [← 上一期（第 006 期）](../2023-04-23_BV1AM41157Pr/README.md) · [下一期（第 008 期） →](../2023-05-07_BV1js4y197F2/README.md)

# 第 007 期｜盘点本周AI大事(4月29日)｜人类要将AI投入战场

> 发布日期：2023-04-29 · 视频时长：2:09 · [观看 B 站原视频](https://www.bilibili.com/video/BV1ho4y1w7BJ/)

## 本期概览

本周开源生态与安全治理同步升温，HuggingChat、NeMo Guardrails 与 replit-code-v1-3b 接连开源，RMT 将上下文推向百万级，同时军事 AI、机器人踢球与 AI 音乐版权引发热议。

## 内容整理

### 大模型与前沿研究

- **俄罗斯最大银行 Sberbank 发布俄语多模态大模型 GigaChat**：俄罗斯最大银行 Sberbank 正式发布俄语多模态大语言模型 GigaChat，具备俄语对话与图像生成等多模态交互能力。
- **Replit 开源 30 亿参数代码大模型 replit-code-v1-3b**：在线编程平台 Replit 开源 30 亿参数代码补全模型 replit-code-v1-3b，面向高效率代码生成与轻量级本地部署。
  - 相关链接：[Hugging Face](https://huggingface.co/replit/replit-code-v1-3b)
- **RMT 架构突破百万级上下文窗口限制**：研究团队提出循环记忆 Transformer（RMT）扩展方案，通过分段记忆传递绕开注意力机制的二次方复杂度瓶颈，将 Transformer 有效上下文处理规模扩展至百万级 Token（1M–2M）。
  - 相关链接：[论文](https://arxiv.org/abs/2304.11062) · [GitHub](https://github.com/booydar/recurrent-memory-transformer)

### 智能体与开发工具

- **NVIDIA 开源大模型安全护栏工具 NeMo Guardrails**：NVIDIA 开源发布 NeMo Guardrails 工具包，帮助开发者为大语言模型应用添加可编程的安全护栏，有效减少模型幻觉并防范越狱等安全风险。
  - 相关链接：[GitHub](https://github.com/NVIDIA-NeMo/Guardrails)
- **Hugging Face 发布开源聊天应用 HuggingChat**：AI 开源社区 Hugging Face 推出开源聊天机器人应用 HuggingChat，并开源其基于 SvelteKit 的前端交互界面 chat-ui，为社区提供可替代 ChatGPT 的开放方案。
  - 相关链接：[GitHub](https://github.com/huggingface/chat-ui)

### 多模态与生成式 AI

- **Microsoft Designer AI 设计工具全面开放公测**：微软面向公众全面开放 AI 平面设计工具 Microsoft Designer，支持用户输入文本提示一键生成海报、社媒配图与排版设计。
- **斯坦福大学发布音乐驱动的可编辑 AI 编舞模型 EDGE**：斯坦福大学团队发布基于扩散模型的音乐编舞模型 EDGE，能够解析音乐节奏与情感特征，自动生成物理合理且支持局部关节编辑的 3D 舞蹈动作。
  - 相关链接：[GitHub](https://github.com/Stanford-TML/EDGE)
- **微软开源文档表格提取模型 Table Transformer**：微软开源基于 DETR 架构的文档表格解析模型 Table Transformer（TATR），可从 PDF、扫描件与各类图片中自动检测并抽离结构化表格数据。
  - 相关链接：[GitHub](https://github.com/microsoft/table-transformer)

### 机器人与硬件前沿

- **波士顿动力机器狗 Spot 接入 ChatGPT 实现自然语言交互**：波士顿动力四足机器狗 Spot 接入 ChatGPT 与语音合成模块，实现通过自然语言直接询问巡检任务状态并获得口语化反馈。
- **DeepMind 用深度强化学习教会双足机器人踢足球**：Google DeepMind 利用深度强化学习训练小型双足机器人，使其自主学会了踢足球、带球射门、敏捷转身以及跌倒后快速爬起等动态对抗技能。
  - 相关链接：[官网](https://deepmind.google/)

### 行业动态与生态

- **英国政府｜英国设立 1 亿英镑 AI 特别工作组推进公共领域大模型研发**：英国政府成立人工智能特别工作组（Foundation Model Taskforce），投入 1 亿英镑初始资金，重点推动医疗、教育等公共领域基础大模型的研发与应用。
- **ChatGPT 在意大利恢复服务并上线历史记录关闭功能**：在 OpenAI 向意大利数据保护机构承诺落实年龄核验、隐私透明及数据保护措施后，ChatGPT 在意大利恢复上线，同时新增允许用户关闭聊天历史记录与模型训练的隐私开关。
  - 相关链接：[官网](https://openai.com/)
- **Palantir 发布军用人工智能平台 AIP**：大数据软件公司 Palantir 推出专为军事与国防场景打造的人工智能平台 AIP，将大语言模型能力安全接入战场态势感知与指挥决策流程。
- **Google 将 AI 芯片团队并入 Google Cloud 强化云算力协同**：Google 将内部 AI 芯片研发团队并入 Google Cloud 云计算部门，整合底层硬件算力与云服务体系，加快追赶微软与亚马逊的步伐。
- **AI 音乐版权态度分化：AI 翻唱再遭下架，Grimes 开放声纹授权分成**：AI 翻唱新曲继《Heart on My Sleeve》爆火后再度遭环球音乐（UMG）下架；与此同时，音乐人 Grimes 公开宣布允许创作者使用其 AI 声音制作歌曲，并提出五五分成的收益共享模式。
- **苹果曝光 AI 健康教练项目，拓展个性化健康指导**：苹果被曝正在推进代号为 Quartz 的 AI 健康助手服务，计划结合 Apple Watch 数据为用户提供个性化的运动、饮食与睡眠 coaching 指导。
- **Meta 靠 AI 推荐算法推动 Instagram 时长增 24%、Facebook 增 40%**：Meta 披露 AI 内容推荐算法大幅提升了平台活跃度与留存表现，推动 Instagram 用户使用时长增长 24%，并带动 Facebook 平台参与度与时长提升 40%。
- **Yelp 上线 AI 智能搜索与评价摘要功能**：美国本地生活点评平台 Yelp 上线基于大模型的 AI 搜索与评论摘要功能，帮助用户更快筛选餐厅与本地商户信息。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
