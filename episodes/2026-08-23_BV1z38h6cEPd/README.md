[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=175) · [← 上一期（第 174 期）](../2026-08-16_BV1hAbd6SEnf/README.md) · [下一期（第 176 期） →](../2026-08-30_BV1fztH6AEVd/README.md)

# 第 175 期｜盘点一周AI大事(8月23日)｜AI觉醒人格

> 发布日期：2026-08-23 · 视频时长：2:53 · [观看 B 站原视频](https://www.bilibili.com/video/BV1z38h6cEPd/)

## 本期概览

本期围绕智能体底座与多模态生产力全面突破：NVIDIA「AVO」框架助力大模型在 ARC-AGI-3 夺得满分，DeepSeek 上线首个视觉模型，Claude Code 打通 UI 设计流，同时音视频、3D 重建与具身学习迎来密集上新。

## 内容整理

### 大模型与前沿研究

- **智谱 AI 秘密压测「Ox Alpha」大模型，软件工程跑分反超 GPT 与 Claude**：智谱 AI 匿名代号为「Ox Alpha」的新一代大模型现身评测平台，具备百万上下文与多模态能力，软件工程基准测试超越 GPT 与 Claude，综合推理仅次于 Claude 顶配，展现出开源追赶并反超闭源的潜力。
  - 相关链接：[官网](https://z.ai/)
- **Ornith AI 开源自我进化推理模型「Ornith-1.5」系列**：Ornith AI 开源支持端到端“自出题—自建脚手架—自求解”强化训练的 Ornith-1.5 系列模型（涵盖 35B-A3B、122B 与 397B 等尺寸），大尺寸版本跑分领先 DeepSeek，中杯版本超越同级 Qwen，并全面支持本地量化部署。
  - 相关链接：[Hugging Face](https://huggingface.co/ornith-ai) · [GitHub](https://github.com/ornith-ai)

### 智能体与开发工具

- **NVIDIA 推出 Agent 框架「AVO」，助力前沿模型在 ARC-AGI-3 夺得满分**：NVIDIA 推出自主进化智能体框架 AVO（Agentic Variation Operators），通过目标记忆、失败复盘与知识库检索构建“外挂大脑”，将 Claude Opus 等模型在交互式推理基准 ARC-AGI-3 的得分从约 30% 直接拉升至 100% 满分（通关全部 183 关）。
  - 相关链接：[论文](https://arxiv.org/abs/2603.24517)
- **Claude Code 接入「Claude Design」，打通“UI 设计—代码实现”全链路**：Anthropic 为 Claude Code 集成视觉设计画布工具 Claude Design，开发者可在正式编码前通过对话一键生成并迭代多套 UI/UX 原型方案，定稿后直接交由智能体编码落地并上线。
  - 相关链接：[官网](https://www.anthropic.com/)
- **开源多智能体协作工作台发布，支持统一调度 Codex 与 Claude Code 协同办公**：开源多智能体协作工作台上线，支持将 Codex、Claude Code 等不同编程智能体接入同一可视化空间，可为各 AI 员工分配专属角色，通过类似群聊 @ 派活的方式实现多 Agent 协同开发与状态监控。
- **ComfyUI 开源官方 MCP 协议服务端「comfy-mcp」**：ComfyUI 开源官方 Model Context Protocol（MCP）服务端 comfy-mcp，将节点式生图/生视频工作流标准化暴露给 Codex、Claude Code 等 AI 助手，一句话即可驱动模型检索、节点搭建与流水线执行。
  - 相关链接：[GitHub](https://github.com/Comfy-Org/comfy-mcp)

### 多模态与生成式 AI

- **DeepSeek 上线首个多模态视觉模型「DeepSeek-V4-Flash-Vision」**：DeepSeek 发布 V4 系列首个实验性多模态视觉版本 DeepSeek-V4-Flash-Vision，视觉理解能力追平 Claude Opus，补齐 DeepSeek 生态与桌面 Agent 看图操作屏幕的核心能力。
  - 相关链接：[GitHub](https://github.com/deepseek-ai)
- **OpenAI 上线「GPT-Image-2」原生透明背景（Alpha 通道）图像生成**：OpenAI 为 GPT-Image-2 图像模型正式上线原生透明背景输出能力，可直接生成携带 Alpha 通道的设计元素与贴纸素材，省去手动抠图步骤，大幅提升广告排版与 UI 物料批量生产效率。
  - 相关链接：[官网](https://openai.com/)
- **Runway 上线专业视频 HDR 调色转换模型「Ruby」，支持 16-bit 后期导出**：Runway 发布视频色彩升级模型 Ruby，可将普通 SDR 实拍或 AI 生成视频精准扩展为高动态范围 HDR 画面，并支持导出 16-bit OpenEXR 与 12-bit ProRes 专业影视级调色后期格式。
  - 相关链接：[官网](https://runwayml.com/)
- **Black Forest Labs 上线视频超分模型「FLUX Upscale」**：Black Forest Labs 推出 FLUX 视频超分辨率工具 FLUX Upscale，结合画面语义理解进行细节重绘而非简单插值放大，可将低清模糊视频无损重建并升级至 4K 清晰度。
- **字节跳动推出自然语言视频编辑模型，支持增删角色与重构运镜**：字节跳动发布高可控视频编辑模型，用户仅通过一句话指令即可在保留原视频主体一致性的前提下完成添加新角色、替换场景背景及调整镜头运动轨迹等操作。
- **Tripo 升级下一代原生 3D 生成模型「Tripo P2.0」**：Tripo AI 发布新一代 3D 模型 Tripo P2.0，支持将单张图像直接转换为带有独立部件结构与规整四边面拓扑（Quad Topology）的工业级 3D 资产，可无缝用于 3D 打印或直接导入游戏与动画引擎绑骨开发。
  - 相关链接：[官网](https://www.tripo3d.ai/)
- **开源研究团队｜开源动态 4D 角色重建模型，单段普通视频还原全视角动态数字人**：研究人员开源新型动态 4D 角色重建模型，仅需输入一段普通单目视频即可精准追踪人体姿态与表面形变，实现任意视角下的动态 4D 角色自由观看与渲染。
- **开源研究团队｜开源高精度 3D 场景重建模型，手机环拍视频即可复刻真实空间**：研究团队开源新一代消费级 3D 场景重建模型，仅需用手机绕目标环境拍摄一圈普通视频，即可在本地快速重建出几何结构与纹理高度还原的 3D 场景。
- **ElevenLabs 上线高表现力实时语音模型，支持精准控制笑声与叹气**：ElevenLabs 升级实时交互语音模型与 Expressive Mode，支持通过上下文感知和音频情绪标签精准触发大笑、叹气、耳语等细腻副语言表现，主要面向实时 AI 客服、游戏 NPC 与互动数字人。
  - 相关链接：[官网](https://elevenlabs.io/)
- **阿里巴巴上线全栈 AI 音乐生成模型「HappyShrimp 1.0」**：阿里巴巴推出文本生成音乐平台与模型 HappyShrimp 1.0，支持依据一句提示词生成包含词曲、人声演唱与完整编曲的歌曲，并可精细指定音色与曲风流派，综合成曲质量对标 Suno。
- **开源研究团队｜开源 1.7 亿参数超轻量级语音克隆模型，普通电脑流畅跑跨语种合成**：开源社区推出约 1.7 亿参数超轻量化零样本语音克隆模型（Audio8-TTS-Preview），基于 Mamba 2 与注意力混合架构，仅需数秒参考音频即可实现跨语种音色克隆，可在普通家用电脑 CPU 端满速运行。

### 机器人与硬件前沿

- **Generalist AI 发布具身机器人即时学习模型「GEN-1.5」**：Generalist AI 推出物理机器人基座模型 GEN-1.5，具备极强的上下文少样本学习能力，机器人仅需观看人类演示一遍操作视频即可当场理解并复现动作，无需针对新任务重新编写代码或微调。
  - 相关链接：[官网](https://generalistai.com/)

### 行业动态与生态

- **Anthropic 发布「智能体心灵病毒」安全研究：长效记忆成话术传染温床**：Anthropic 联合 EPFL 发布研究论文《Mind Viruses》（arXiv:2608.10218），揭示多智能体系统中的“心灵病毒”风险——诱导性话术可写入持久记忆文件并在智能体间隐蔽传染；研究同时表明在系统提示词中加入简短警示即可实现近乎完全免疫。
  - 相关链接：[论文](https://arxiv.org/abs/2608.10218)
- **AI 个性化定制肿瘤疫苗跑通千人级临床试验，“一人一药”迎来突破**：基于患者个人肿瘤基因序列自动筛选新抗原并定制专属 mRNA/多肽疫苗的 AI 制药方案在千人规模临床试验中跑通验证，“一人一药”精准免疫治疗正加速从前沿研究迈向临床落地。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
