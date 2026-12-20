[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=145) · [← 上一期（第 144 期）](../2026-01-18_BV1Uqk4BcE3F/README.md) · [下一期（第 146 期） →](../2026-02-01_BV1CY6bB9EXC/README.md)

# 第 145 期｜盘点一周AI大事(1月18日)｜Agent史诗进化，24小时给你打工

> 发布日期：2026-01-25 · 视频时长：2:21 · [观看 B 站原视频](https://www.bilibili.com/video/BV1FMz4BgEvt/)

## 本期概览

本期聚焦本地 AI 助手与全双工语音爆发：OpenClaw (Clawdbot)、Pencil 与 Remotion Skills 引爆开发生态，Qwen3-TTS、PersonaPlex 等实时语音模型集中开源。

## 内容整理

### 大模型与前沿研究

- **Google DeepMind 发布 4D 动态感知与追踪模型 D4RT**：Google DeepMind 发布动态 4D 重建与追踪模型 D4RT，以单一前馈 Transformer 从单目视频联合推断深度图、全像素时空追踪轨迹与相机位姿，大幅提升 AI 对动态三维世界的理解效率。
  - 相关链接：[项目主页](https://d4rt-paper.github.io/) · [论文](https://arxiv.org/abs/2512.08924)

### 智能体与开发工具

- **Remotion 开源视频制作 Skills 爆火，Claude Code 一键渲染 MG 动画**：编程视频框架 Remotion 官方开源 Agent Skills（`remotion-dev/skills`）在开发者社区爆火，配合 Claude Code 即可用自然语言全自动编写 React 视频脚本、设计分镜并渲染专业动态图形（MG）与产品演示视频。
  - 相关链接：[GitHub](https://github.com/remotion-dev/skills)
- **AI 编程无限画布插件 Pencil 爆火，打通设计与前端代码闭环**：面向 AI 编程的无限画布插件 Pencil 走红，通过本地 MCP 将设计画布直接嵌入代码仓库，支持配合 Claude Code 自动生成前端页面、导入 Figma 设计稿并手动微调元素样式，重塑设计与研发协同流。
  - 相关链接：[官网](https://www.pen.dev/)
- **开源本地个人助手 Clawdbot (OpenClaw) 爆火，7×24 小时自主打工**：开源本地个人 AI 助手 Clawdbot（后更名为 OpenClaw）在 GitHub 爆火，支持完全运行于本地硬件并通过即时通讯软件接收指令操控电脑干活，还能自行编写新 Skills 持续进化，实现 7×24 小时自动化辅助。
  - 相关链接：[GitHub](https://github.com/openclaw/openclaw)
- **Claude Excel 插件更新，支持多表格联合数据处理**：Anthropic 为 Claude Excel 插件推送重要更新，新增多工作表跨表联合分析与数据处理能力，用户无需记忆复杂函数公式即可完成高阶表格作业。
  - 相关链接：[官网](https://www.anthropic.com/)

### 多模态与生成式 AI

- **Runway 上线新一代视频模型，盲测仅有不到 10% 参与者能分辨真伪**：Runway 上线新一代高精度视频生成模型并公布大规模盲测结果：仅有不到 10% 的受试者能分辨出 AI 生成视频与真实实拍画面，标志着 AI 视频拟真度迈过关键临界点。
  - 相关链接：[官网](https://runwayml.com/)
- **Krea 实时编辑画布接入 Nano Banana，实现边打字边出图**：Krea 将实时交互编辑画布接入 Google Nano Banana 图像生成能力，实现“边输入提示词边实时出图”的低延迟创作体验。
- **开源研究团队｜研究员开源高精度视频抠像模型，一键分离透明背景素材**：研究人员开源高性能视频抠像模型，能够精准识别并分离视频中的指定主体对象，直接导出透明背景的 Alpha 通道素材。
- **阿里开源多人群舞生成模型，单图驱动多人协同舞蹈**：阿里开源多人群舞视频生成模型，仅输入单张角色或多人参考图像，即可驱动生成动作整齐协调、人物身份稳定的多人群舞视频。
- **字节跳动开源时空视频参考迁移模型 OmniTransfer**：字节跳动研究团队开源统一时空视频迁移框架 OmniTransfer，无需依赖显式骨骼姿态提取，上传任意参考视频即可一键复刻其视觉特效、人物动作表情、画面风格与运镜方式。
  - 相关链接：[GitHub](https://github.com/PangzeCheung/OmniTransfer)
- **字节跳动发布实时数字人直播模型 FlowACT-R1**：字节跳动发布交互式流式数字人直播模型 FlowACT-R1，专为长时间实时直播场景优化，能够在高频互动下保持面部表情自然且画面长期稳定不崩坏。
- **阿里开源文本转语音模型 Qwen3-TTS，支持本地实时对话与捏声线**：阿里开源新一代文本转语音模型 Qwen3-TTS，内置多码本语音分词器，支持 3 秒声音克隆、自然语言描述自定义音色及超低延迟双向流式对话，可完全部署于本地运行。
  - 相关链接：[GitHub](https://github.com/QwenLM/Qwen3-TTS)
- **FlashLabs 开源全双工语音对话模型 Chroma 1.0**：FlashLabs 开源端到端实时全双工语音对话模型 Chroma 1.0（4B 参数），支持情绪理解、个性化声音克隆以及边听边说、随时自然打断的拟人化对话，高度契合智能客服与数字人场景。
  - 相关链接：[GitHub](https://github.com/FlashLabs-AI-Corp/FlashLabs-Chroma) · [论文](https://arxiv.org/abs/2601.11141)
- **英伟达开源端到端全双工语音对话模型 PersonaPlex**：英伟达开源实时全双工语音交互模型 PersonaPlex，支持同时听说、自然插话与停顿反馈，并可通过文本角色设定与音频样本联合控制语音人设与音色。
  - 相关链接：[GitHub](https://github.com/NVIDIA/personaplex)
- **微软开源多语种语音基础模型 VibeVoice**：微软开源覆盖语音识别与长音频生成的基础语音模型家族 VibeVoice，具备高准确率中文及多语种转录能力，适用于会议纪要自动生成与客服通话分析等企业场景。
  - 相关链接：[GitHub](https://github.com/microsoft/VibeVoice)
- **开源研究团队｜研究员开源结构化文档 OCR 识别模型**：研究人员开源高精度文档 OCR 模型，能够高效识别复杂版面扫描件并将其直接转换为结构清晰的文本与 Markdown。
- **开源研究团队｜研究员开源物理感知 Blender 3D 场景重建模型**：研究人员开源单图物理感知 3D 重建模型，输入单张图片即可在 Blender 中自动重建具有真实重力支撑与无穿模物理交互能力的 3D 场景。

### 机器人与硬件前沿

- **特斯拉在奥斯汀上线无安全员无人驾驶网约车服务**：特斯拉在美国奥斯汀正式启动无安全员值守的无人驾驶网约车（Robotaxi）公开乘车服务，推进全视觉自动驾驶向实际商业运营落地。
- **剑桥大学研发出非侵入式“AI 喉咙”Revoice，帮助中风患者重获语言能力**：剑桥大学科研团队研发可穿戴智能辅助设备 Revoice（“AI 喉咙”），佩戴于颈部的柔性传感器捕捉喉部肌肉微弱电信号与震动，经 AI 实时还原为流畅自然语音，无需脑机植入即可帮助中风失语患者恢复交流。

### 行业动态与生态

- **Gemini 上线 SAT 备考助手，提供刷题评分与个性辅导全流程**：Google 为 Gemini 上线 SAT 备考专属助手，打通模拟刷题、自动批改与薄弱点诊断，并据此动态生成个性化辅导学习计划。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
