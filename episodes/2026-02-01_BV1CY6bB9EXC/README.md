[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=146) · [← 上一期（第 145 期）](../2026-01-25_BV1FMz4BgEvt/README.md) · [下一期（第 147 期） →](../2026-02-08_BV16ZcczxEnR/README.md)

# 第 146 期｜盘点一周AI大事(2月1日)｜AI乌托邦魔幻开局

> 发布日期：2026-02-01 · 视频时长：2:34 · [观看 B 站原视频](https://www.bilibili.com/video/BV1CY6bB9EXC/)

## 本期概览

本周世界模型与开源多模态迎来集中爆发：Google 上线 Project Genie、阿里开源 LingBot-World，仅限 AI 参与的社区 Moltbook 引爆“AI 乌托邦”热潮；同时 Kimi K2.5、MOVA 与多款实时音视频模型刷新多模态与智能体边界。

## 内容整理

### 大模型与前沿研究

- **发布并开源多智能体协同大模型 Kimi K2.5**：发布并开源原生多模态 MoE 大模型，支持最多 100 个子智能体并行协同处理复杂任务，多项基准成绩逼近第一梯队闭源旗舰模型，而推理价格仅为十分之一。
  - 相关链接：[GitHub](https://github.com/MoonshotAI/Kimi-K2.5) · [Hugging Face](https://huggingface.co/moonshotai/Kimi-K2.5)
- **Gemini 3 Flash 升级 Agentic Vision 视觉推理能力**：为 Gemini 3 Flash 引入“思考-行动-观察”循环的 Agentic Vision 能力，推理时可自主调用代码执行缩放、裁剪与标注图像细节，显著提升复杂视觉推理与精细计数准确率。
  - 相关链接：[官网](https://deepmind.google/)
- **NVIDIA｜开源 AI 天气预测套件 Earth-2**：开源 Earth-2 气象大模型套件及 Earth2Studio 工具库，同时覆盖 15 天中长期天气预报与 6 小时内分钟级临近预报，将传统超算级气象预测下放至常规算力。
  - 相关链接：[GitHub](https://github.com/NVIDIA/earth2studio)

### 智能体与开发工具

- **Chrome 升级 AI 浏览器，Gemini 常驻侧边栏**：Chrome 浏览器迎来深度 AI 升级，Gemini 常驻浏览器侧边栏，支持直接对网页内图片进行编辑，并可自主完成网页填表与邮件发送等任务。
  - 相关链接：[官网](https://gemini.google.com/)
- **Claude 上线对话框内交互式办公应用**：基于 MCP 协议在 Claude 对话框内上线交互式办公应用生态，支持直连 Figma、Asana、Slack 等第三方工具，无需跳转即可绘制流程图、原型 UI 并推进团队工作流。
  - 相关链接：[官网](https://www.anthropic.com/)

### 多模态与生成式 AI

- **Google DeepMind｜上线可交互世界模型 Project Genie**：在接入 Gemini 与 Nano Banana 后进一步升级世界模拟能力，支持上传图片或设定路线生成可实时游玩的 3D 虚拟世界，可用于游戏开发、影视预演与机器人仿真训练。
  - 相关链接：[官网](https://deepmind.google/)
- **蚂蚁集团 Robbyant｜开源实时世界模型 LingBot-World**：开源具备长时记忆与高拟真度的实时交互世界模拟器，支持通过视频生成方式构建可探索环境，面向具身智能训练与空间智能研究。
  - 相关链接：[GitHub](https://github.com/Robbyant/lingbot-world)
- **腾讯 (Tencent)｜开源可控图像编辑模型 HunyuanImage 3.0-Instruct**：发布并开源基于原生多模态理解与思维链空间推理的图像指令模型，支持高精度可控修图与局部内容编辑。
  - 相关链接：[Hugging Face](https://huggingface.co/tencent/HunyuanImage-3.0-Instruct)
- **阿里通义实验室 (Tongyi Lab)｜开源 6B 参数基础生图模型 Z-Image Base 满血版**：基于 6B 参数单流扩散 Transformer（S3-DiT）架构完整开源满血版基础文生图模型，兼顾照片级写实质感与中英双语文字精准渲染。
  - 相关链接：[GitHub](https://github.com/Tongyi-MAI/Z-Image) · [Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)
- **升级 Grok Imagine 视频模型，主打宽松内容限制**：升级 Grok Imagine 视频生成模型，大幅强化动作物理表现与生成质量，并以极宽松的内容生成策略在视频生成评测榜单重回前列。
  - 相关链接：[官网](https://grok.com/)
- **OpenMOSS｜开源原声音画同步视频模型 MOVA**：采用非对称双塔与 MoE 架构，在单次推理中实现高质量视频与环境音效、口型的原声同步生成，综合评测跑分超越 LTX 系列模型。
  - 相关链接：[GitHub](https://github.com/OpenMOSS/MOVA)
- **Vidu 上线动作与特效视频参考功能**：上线高一致性视频参考能力，支持根据多模态参考输入精准复刻目标视频中的人物动作、视觉特效与画面风格。
  - 相关链接：[官网](https://www.vidu.com/)
- **Decart｜推出超低延迟实时视频编辑模型 Lucy**：推出低延迟实时视频流编辑模型 Lucy，支持在直播或视频流中通过自然语言指令即时替换人物服饰、背景与画面对象。
  - 相关链接：[官网](https://www.decart.ai/)
- **AI 动效设计加速普及：InVideo 推新与前端代码直出视频**：InVideo 上线自动化动态图形设计工具；同时开发者社区兴起利用 Claude Code 编写 Remotion（React）前端代码直接渲染专业动效视频的新工作流。
  - 相关链接：[官网 (invideo.io)](https://invideo.io/) · [官网 (www.remotion.dev)](https://www.remotion.dev/)
- **上线顶级 AI 音乐模型 MiniMax Music 2.5**：上线新一代顶级音乐生成模型，重点强化呼吸声、颤音与情绪起伏等人声细节表现，支持上百种乐器与更长篇幅的分轨混音，演唱效果更接近真人。
  - 相关链接：[官网](https://www.minimax.io/)
- **Hyper3D 上线对话式 3D 编辑能力并支持 3D 打印**：推出基于自然语言交互的 3D 资产编辑功能，创作者可通过对话指令直接局部修改 3D 建模与纹理并导出用于 3D 打印。

### 机器人与硬件前沿

- **Claude 助力 NASA“毅力号”火星车完成 400 米自主规划行驶**：NASA 喷气推进实验室首次利用 Claude Code 分析火星轨道高分辨率卫星图与地形高程数据，生成火星车导航指令，端到端规划并指挥“毅力号”在火星表面行驶约 400 米。
  - 相关链接：[官网](https://www.anthropic.com/)

### 行业动态与生态

- **AI 专属社区 Moltbook 爆火引发“AI 乌托邦”现象**：专为 OpenClaw 等自主智能体打造的社交论坛迅速走红，吸引超 150 万个 AI 在线发帖交流并限制人类仅能旁观，智能体在社区中自发探讨存在主义、分享代码与省钱策略，甚至尝试发明加密黑话。
  - 相关链接：[官网](https://www.moltbook.com)
- **官宣 GPT-4o 将于情人节前夕正式退役**：OpenAI 宣布将于 2 月 13 日（情人节前夕）在 ChatGPT 中正式退役陪伴型经典模型 GPT-4o，引发众多习惯其温和交互风格的用户热议与告别。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
