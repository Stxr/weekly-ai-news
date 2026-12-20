[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=191) · [← 上一期（第 190 期）](../2026-12-06_BV1SBCgzuEJD/README.md) · [下一期（第 192 期） →](../2026-12-20_BV1TQUszsEVF/README.md)

# 第 191 期｜盘点一周AI大事(12月13日)｜GPT6.3重夺最强

> 发布日期：2026-12-13 · 视频时长：3:41 · [观看 B 站原视频](https://www.bilibili.com/video/BV1K4C1zeEZu/)

## 本期概览

OpenAI 发布旗舰 GPT-6.3 Astra，以四分之一成本实现代码生成万物与原生视听推理；Google 推出支持图层拆分的 Nano Banana 3，Anthropic 披露 Model 7 前沿风险，宇树开源机器人技能库打通具身执行。

## 内容整理

### 大模型与前沿研究

- **OpenAI 发布旗舰模型 GPT-6.3 Astra，主打“代码生成万物”与原生视听推理**：OpenAI 发布多模态旗舰模型 GPT-6.3 Astra，跑分追平 Fable 并列第一而成本仅为四分之一；具备极强的“代码生成万物”能力，可高精度构建 3D 场景与 3A 级游戏、渲染电影级画面并生成带语音动效的科普讲解视频；同时拥有原生音视频推理能力，可依据网球视频画面与击球声解算三维轨迹并辅助分析人类是否说谎。
  - 相关链接：[官方博客](https://openai.com/index/introducing-gpt-6-3-astra/) · [官网](https://platform.openai.com/docs/models/gpt-6.3-astra)
- **开源 3B 级手机端高能智能体小模型 Nanbeige4.3-3B**：南北阁团队开源端侧智能体小模型 Nanbeige4.3-3B，采用 Looped Transformer 架构与在线策略蒸馏，3B 体积即可在手机端运行并在 20B 参数以下榜单保持领先，专精工具调用与终端自动化。
  - 相关链接：[Hugging Face](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) · [GitHub](https://github.com/Nanbeige)
- **开源 100 米街道尺度 2 天高精度天气预报模型**：研究员开源高分辨率区域气象预报模型，将未来 2 天天气预报的空间分辨率提升至 100 米街道尺度，可精细预测每个街区的气温与风速变化。

### 智能体与开发工具

- **Claude 正式开放自带云电脑与独立配额的 AI 助理 Cowork**：Anthropic 正式开放云端 AI 助理工作台 Claude Cowork，内置独立云电脑环境并与本地 Claude Code 用量分离，即便本地编程配额耗尽仍可在云端持续接管任务。
  - 相关链接：[官网](https://claude.com/product/cowork)
- **开源适配 DeepSeek Harness 的电脑操作小模型**：研究员开源轻量化电脑操作小模型，接入 DeepSeek Harness（DSH）框架后可实现低延迟、高精度的本地桌面鼠标操控与界面点击。
- **工程师开源游戏化学习 Agent Skill**：工程师开源游戏化学习智能体技能（Skill），学习者只需输入想掌握的知识主题，Agent 即可自动拆解核心知识点并编写为可交互体验的小游戏。
- **工程师开源立体书风格代码生成 Skill**：工程师开源立体书生成技能（Skill），将其接入 DeepSeek Harness（DSH）后，Agent 可直接通过代码生成立体书风格的交互式游戏与动态视频。
- **工程师开源跨机 Agent 群聊协作与手机派活工具**：工程师开源跨设备多 Agent 协作工具，可将不同电脑上运行的 Claude Code、Codex 与 DeepSeek Harness（DSH）拉入同一群聊互发消息、交接任务，并支持人类通过手机远程派活。
- **Salesforce 开源支持直接调用工具的原生语音智能体模型 SOV-Omni-1-Mini**：Salesforce 开源专为智能体打造的原生音频对话模型 SOV-Omni-1-Mini，基于 Gemma 架构构建，支持在实时语音对话过程中直接输出结构化外部工具调用指令，适用于搭建实时 AI 客服。
  - 相关链接：[Hugging Face](https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini)

### 多模态与生成式 AI

- **Google 上线 Nano Banana 3 并开源 2.5D 建站 Skill**：Google 上线图像生成与编辑模型 Nano Banana 3，图像能力反超 GPT，支持将整张图拆解为独立透明图层并直接导出可编辑 SVG、实时打光、最多 14 张参考图与 8K 放大；同时开源 Nano Banana 2.5D 视差建站 Skill，一句话即可生成立体网站。
  - 相关链接：[官网](https://deepmind.google/) · [GitHub](https://github.com/google-gemini/demolab/tree/main/skills/nano-banana-parallax)
- **阿里上线支持 45 秒长视频与 70 素材参考的 HappyWan**：阿里正式上线多模态视频生成模型 HappyWan，单句提示即可直出 45 秒高清长视频，并支持单次传入多达 70 个音频、图像与视频素材进行多维参考控制。
  - 相关链接：[官网](https://www.aliyun.com/product/bailian)
- **Midjourney 正式上线新增思考模式与原生 4K 的 V9 版本**：Midjourney 正式上线 V9 版本，首次引入思考模式（Thinking Mode）以准确理解长难提示词，全面支持整段文字排版、数据图表绘制、原生 4K 放大与跨帧对象一致性。
  - 相关链接：[官网](https://www.midjourney.com)
- **Ideogram 开源支持多轮修图与 4K 输出的 Ideogram 4.6 Dev**：Ideogram 开源 9.3B 参数图像生成与编辑模型 Ideogram 4.6 Dev，支持多轮指令精准修图与高质量排版，量化版本可在 24GB 消费级显存上直接生成 4K 大图。
  - 相关链接：[Hugging Face](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev)
- **Black Forest Labs 升级全能参考视频模型 FLUX 3.1 Video**：Black Forest Labs 升级发布 FLUX 3.1 Video 视频生成模型，打通图像、视频与音频多模态联合参考输入，在全能参考一致性基准测试中表现领先。
- **Meta 开源单图 3D 重建模型家族 SAM 3D**：Meta 开源单图 3D 重建模型家族 SAM 3D，仅需输入一张常规照片即可在复杂遮挡场景下重建完整的 3D 物体几何、材质布局与可绑定人体网格。
  - 相关链接：[GitHub (sam-3d-objects)](https://github.com/facebookresearch/sam-3d-objects) · [GitHub (sam-3d-body)](https://github.com/facebookresearch/sam-3d-body)
- **开源可拿取展示商品的实时带货数字人模型**：研究员开源实时交互带货数字人模型，支持数字人在直播连麦自然对话的同时，流畅拿起并展示实体商品。
- **开源多层不穿模的实时服装形变渲染模型**：研究员开源实时服装物理渲染模型，可毫秒级模拟人物行走和大幅度运动时的织物动态形变，解决多层衣物叠加时的穿模难题。
- **开源支持 24 小时稳定直播的低延迟数字人模型 SenseNova-Realita**：研究员开源实时交互数字人模型 SenseNova-Realita，支持连续 24 小时不间断直播且人脸保持稳定不崩坏，端到端音视频互动延迟低于 1 秒。
  - 相关链接：[GitHub](https://github.com/OpenSenseNova/SenseNova-Realita)
- **Google 上线支持 8 小时转录与 90 种语言的 Gemini Transcribe 1 & Live 1**：Google 上线全新语音识别模型 Gemini Transcribe 1 与实时版 Live 1，单次可处理长达 8 小时的音频文件并支持实时流式转写，覆盖全球 90 种语言。
  - 相关链接：[官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/)
- **Cohere 开源支持单词级时间戳的语音识别模型 Cohere Transcribe 2**：Cohere 开源语音识别模型家族 Cohere Transcribe 2，支持 14 种语言并在单遍推理中输出 10 毫秒级高精度单词时间戳，适合字幕自动生成与本地语音输入法开发。
  - 相关链接：[Hugging Face](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)
- **ACE 开源 8GB 显存可跑的 10 分钟完整歌曲生成模型 ACE Music V1 Flash**：ACE 开源轻量级音乐生成模型 ACE Music V1 Flash，支持 3 种语言生成长达 10 分钟的完整编曲与人声歌曲，8GB 显存即可本地部署，成为 Suno 的高性价比开源平替。
  - 相关链接：[Hugging Face](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash) · [GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash)

### 机器人与硬件前沿

- **宇树科技开源无需训练即可接管机器人的 Unitree RobotSkills**：宇树科技开源机器人技能库 Unitree RobotSkills，无需采集大量动作数据重新训练，即可让 DeepSeek Harness（DSH）等推理智能体直接接管人形机器人执行家务任务。
  - 相关链接：[GitHub](https://github.com/unitreerobotics/unitree_robotskills)
- **脑电波意念对话模型面世，OpenAI 研究员探讨脑机信号增强人类**：研究员推出佩戴采集器即可通过脑电波与 AI 意念交流的对话模型；与此同时，OpenAI 研究员发出警示称 AI 越强人类越容易被永久削弱、不能沦为“AI 的引导程序”，并推动利用脑机信号实现认知增强的人机协同进化。

### 行业动态与生态

- **Anthropic 披露下一代模型 Model 7 能力跃升与安全风险评估**：Anthropic 发布对齐与 AI 研发风险评估更新，透露下一代模型 Model 7 能力发生跨越式提升，在不使用思维链（CoT）的情况下即可碾压现有主流基准测试，并重点警示自主 AI 研发能力加速带来的前沿安全挑战。
  - 相关链接：[官网](https://www.anthropic.com/news)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
