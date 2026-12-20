[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=53) · [← 上一期（第 052 期）](../2024-04-07_BV1LJ4m1L79r/README.md) · [下一期（第 054 期） →](../2024-04-21_BV1Zp421X749/README.md)

# 第 053 期｜盘点一周AI大事(4月14日)｜开源GPT4下月发布

> 发布日期：2024-04-14 · 视频时长：1:13 · [观看 B 站原视频](https://www.bilibili.com/video/BV1ii421f7fc/)

## 本期概览

本期聚焦大模型混战与巨头自研芯片潮：Google 正式上线百万上下文 Gemini 1.5 Pro，OpenAI 以 GPT-4-Turbo-0409 重夺榜首；Mixtral 8x22B 与 Stable LM 2 12B 开源登场，Google、Meta 与 Intel 密集发布 AI 芯片。

## 内容整理

### 大模型与前沿研究

- **Google 正式上线 Gemini 1.5 Pro，支持原生音频理解与百万级上下文**：Google 正式面向开发者与用户上线原生多模态旗舰模型 Gemini 1.5 Pro，支持文本、视觉与音频端到端理解（可识别语音语气细节），并开放最高 100 万 Token 超长上下文窗口。
  - 相关链接：[论文](https://arxiv.org/abs/2403.05530) · [官网](https://deepmind.google/)
- **OpenAI 上线 GPT-4-Turbo-0409，重回 LMSYS 人类票选榜首**：OpenAI 推出 GPT-4 重大更新版本 GPT-4-Turbo-0409，重点强化写作、复杂推理、数学求解与代码编写能力，上线后迅速重回 LMSYS Chatbot Arena 人类盲测排行榜首位。
  - 相关链接：[官网](https://openai.com/)
- **Stability AI 发布开源模型 Stable LM 2 12B，性能追平 Mixtral 8x7B**：经历核心管理层调整后，Stability AI 推出 120 亿参数开源语言模型 Stable LM 2 12B（含基础版与 DPO 对话微调版），以较小参数体量实现追平 Mixtral 8x7B 的综合性能。
  - 相关链接：[Hugging Face (stablelm-2-12b)](https://huggingface.co/stabilityai/stablelm-2-12b) · [Hugging Face (stablelm-2-12b-chat)](https://huggingface.co/stabilityai/stablelm-2-12b-chat)
- **Mistral AI 开源稀疏混合专家模型 Mixtral 8x22B**：Mistral AI 通过磁力种子低调释出稀疏混合专家（SMoE）大语言模型 Mixtral 8x22B，总参数量达 176B（单 Token 激活约 44B），支持 65K 上下文窗口。
  - 相关链接：[Hugging Face](https://huggingface.co/mistralai/Mixtral-8x22B-v0.1)
- **Meta 官宣下月发布 Llama 3，率先推出两个小尺寸版本**：Meta 正式预告将于次月推出新一代开源旗舰大模型 Llama 3，目标性能对标 GPT-4 级别，并计划率先释出两个中小参数尺寸版本供社区使用。
  - 相关链接：[GitHub](https://github.com/meta-llama/llama3) · [Hugging Face](https://huggingface.co/meta-llama)
- **Archetype AI 发布物理世界“大行为模型” Newton**：由前 Google 传感器研发团队创立的 Archetype AI 推出物理世界基础模型 Newton（大行为模型），能够融合雷达、振动、温湿度与视频等多源传感器数据流，实现对现实物理世界的实时感知与推理。
  - 相关链接：[官网](https://archetypeai.io/)

### 多模态与生成式 AI

- **xAI 发布多模态模型 Grok-1.5V 并预告 Grok-2 下月登场**：马斯克旗下 xAI 推出首代多模态视觉理解模型 Grok-1.5V，能够解析文档、图表、科学图示与现实场景照片，多模态推理表现追平 GPT-4V，同时预告 Grok-2 将于下月发布。
  - 相关链接：[官网](https://x.ai/)

### 机器人与硬件前沿

- **Google 发布首款自研 Arm 数据中心 CPU Axion**：Google 推出首款专为云端数据中心设计的自研 Arm 架构定制处理器 Axion，针对通用计算、数据分析及 AI 推理服务等高并发负载大幅提升性能与能效比。
  - 相关链接：[官网](https://cloud.google.com/)
- **Meta 发布第二代自研 AI 芯片 MTIA v2，性能提升 3 倍**：Meta 推出新一代自研 AI 训练与推理加速芯片 MTIA v2（Meta Training and Inference Accelerator），相比初代产品计算与访存性能提升约 3 倍，用于支撑内部推荐与生成式 AI 负载。
  - 相关链接：[官网](https://ai.meta.com/)
- **Intel 发布企业级 AI 加速器 Gaudi 3，对比 H100 推理与能效双优**：英特尔发布面向企业级生成式 AI 集群的加速器 Gaudi 3，基于 5nm 工艺并集成 HBM2e 显存与标准以太网互联，官方基准显示对比 NVIDIA H100 推理速度快 50%、能效高 40%。
  - 相关链接：[官网](https://www.intel.com/)
- **苹果消费级 AI 芯片 M4 传闻将于年底推出**：供应链消息披露苹果新一代消费级芯片 M4 系列已进入量产规划周期，重点强化神经引擎的本地端侧 AI 算力，预计于年底搭载于 Mac 新品推出。

### 行业动态与生态

- **科研团队｜科学家用人类干细胞培育出功能区互联的 3D 大脑类器官**：科学家利用人类干细胞成功培育出具备三维立体结构的大脑类器官，并首次实现通过生物轴突连接不同脑功能区，为类脑生物计算与神经科学实验开辟新路径。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
