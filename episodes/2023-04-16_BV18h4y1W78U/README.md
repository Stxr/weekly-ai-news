[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=5) · [← 上一期（第 004 期）](../2023-04-09_BV1c84y1M7HR/README.md) · [下一期（第 006 期） →](../2023-04-23_BV1AM41157Pr/README.md)

# 第 005 期｜盘点本周AI大事(4月16日)｜AI吃鸡游戏迎来新巨头

> 发布日期：2023-04-16 · 视频时长：1:53 · [观看 B 站原视频](https://www.bilibili.com/video/BV18h4y1W78U/)

## 本期概览

科技巨头加码基建与开源生态狂飙并行：斯坦福 25 个 AI 模拟小镇出圈，亚马逊发布 Bedrock，马斯克创立 X.AI，OpenAI 提出单步生成架构 Consistency Models，开源大模型与自主 Agent 项目全面爆发。

## 内容整理

### 大模型与前沿研究

- **Google 医学大语言模型 Med-PaLM 2 开启医疗行业邀请测试**：Google Cloud 宣布面向梅奥诊所等医疗机构开启医学大语言模型 Med-PaLM 2 的行业邀请测试，重点验证模型在医疗知识问答、临床推理与医疗安全合规方面的表现。
- **开源社区 / Databricks / LAION｜开源大模型百花齐放：GPT4All、WebLLM、OpenAssistant 与 Dolly 2.0 集中涌现**：开源大模型阵营迎来集中爆发：支持本地 CPU 跑大模型的 GPT4All、基于 WebGPU 在浏览器端零服务器推理的 WebLLM、LAION 众包对齐助手 OpenAssistant，以及 Databricks 推出的首个可商用指令微调模型 Dolly 2.0（12B）相继登场。
  - 相关链接：[GitHub (gpt4all)](https://github.com/nomic-ai/gpt4all) · [GitHub (web-llm)](https://github.com/mlc-ai/web-llm) · [GitHub (Open-Assistant)](https://github.com/LAION-AI/Open-Assistant) · [GitHub (dolly)](https://github.com/databrickslabs/dolly)

### 智能体与开发工具

- **斯坦福与 Google 打造“25 个 AI 模拟小镇”，涌现拟真社会行为**：斯坦福大学与 Google 研究人员发表《Generative Agents》论文，在名为 Smallville 的沙盒小镇中放置 25 个基于 ChatGPT 的智能体，通过记忆流、反思与规划架构涌现出社交闲聊、自发传播信息与组织聚会等拟真人类社会行为。
  - 相关链接：[GitHub](https://github.com/joonspk-research/generative_agents) · [论文](https://arxiv.org/abs/2304.03442)
- **亚马逊 AWS 推出 Amazon Bedrock、AI 云基建及免费编程助手 CodeWhisperer**：亚马逊 AWS 全面入局生成式 AI，正式发布企业级大模型托管服务 Amazon Bedrock（接入自研 Titan 及 Anthropic、Stability AI 等模型）、专用训练与推理云基础设施，并宣布编程助手 CodeWhisperer 面向个人用户免费开放。
- **BabyAGI/AgentGPT 等自主 Agent 井喷，HyperWrite 预览浏览器操作助理**：自主 AI 智能体生态持续井喷，Auto-GPT、BabyAGI、AgentGPT、Cognosys 与 ChaosGPT 等开源及网页版项目迅速走红；同时 HyperWrite 预览 Chrome 扩展版 AI 个人助理，能够模拟人类点击与输入自动操作网页完成点餐与调研任务。
  - 相关链接：[GitHub (babyagi)](https://github.com/yoheinakajima/babyagi) · [GitHub (AgentGPT)](https://github.com/reworkd/AgentGPT)

### 多模态与生成式 AI

- **Meta 开源涂鸦动画项目 Animated Drawings，让手绘涂鸦动起来**：Meta 开源手绘涂鸦动画项目 Animated Drawings，可自动识别儿童简笔画人物并完成抠图与骨骼绑定，将其转化为可跳舞、奔跑或跳跃的生动动画，同时开放约 18 万张业余手绘标注数据集。
  - 相关链接：[GitHub](https://github.com/facebookresearch/AnimatedDrawings)
- **OpenAI 发布一致性模型 Consistency Models，实现单步高速图像生成**：OpenAI 提出新型生成式架构 Consistency Models（一致性模型），打破传统扩散模型必须依赖数十步迭代去噪的瓶颈，支持单步极速生成高质量图像，并原生具备零样本图像修复与超分辨率能力。
  - 相关链接：[GitHub](https://github.com/openai/consistency_models) · [论文](https://arxiv.org/abs/2303.01469)
- **Stability AI｜Stable Diffusion XL 测试版面向所有用户全面开放**：Stability AI 宣布 Stable Diffusion XL（SDXL）测试版向所有用户全面开放，进一步普及高分辨率、强提示词理解能力的开源生态图像生成体验。
- **Adobe Premiere Pro 接入生成式 AI 与文本剪辑能力**：Adobe 为专业视频剪辑软件 Premiere Pro 推出多项 AI 新能力，支持基于自动语音转录的文本化视频剪辑，并展示结合生成式 AI 进行智能调色与素材编辑的工作流。
- **Google 发布高效抗锯齿 3D 渲染技术 Zip-NeRF**：Google Research 团队发布 Zip-NeRF 神经辐射场渲染技术，将 Mip-NeRF 360 的抗锯齿视锥采样与高速哈希网格结合，在大幅消除大尺度无人机及街景 3D 渲染锯齿的同时，训练速度提升逾 20 倍。
  - 相关链接：[论文](https://arxiv.org/abs/2304.06706) · [项目主页](https://jonbarron.info/zipnerf/)

### 行业动态与生态

- **Sam Altman 对话 Lex Fridman：回应称短期内不会启动 GPT-5 训练**：OpenAI CEO Sam Altman 在接受 MIT 科学家 Lex Fridman 专访时回应“暂停训练公开信”，明确表示 OpenAI 现阶段并未训练 GPT-5，短期内仍将精力集中于 GPT-4 的安全性打磨与工程优化。
- **欧盟《AI 法案》拟强制要求大模型厂商披露版权训练数据**：据《金融时报》报道，欧盟立法机构在推进《人工智能法案》（AI Act）过程中拟新增强制条款，要求生成式 AI 厂商必须公开披露其训练大模型所使用的受版权保护数据清单。
- **马斯克正式成立 X.AI，采购万卡 GPU 拟基于 Twitter 数据训练大模型**：马斯克正式创立人工智能新公司 X.AI，据媒体披露已购入约 1 万块 GPU（含 NVIDIA A100）并组建核心工程团队，计划结合 Twitter 实时数据训练对抗主流模型的新一代大模型。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
