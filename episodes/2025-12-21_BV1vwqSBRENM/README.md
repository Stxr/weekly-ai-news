[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=140) · [← 上一期（第 139 期）](../2025-12-14_BV17pmzBoENM/README.md) · [下一期（第 141 期） →](../2025-12-28_BV1M2vkBREU8/README.md)

# 第 140 期｜盘点一周AI大事(12月21日)｜Google手撕OpenAI

> 发布日期：2025-12-21 · 视频时长：2:32 · [观看 B 站原视频](https://www.bilibili.com/video/BV1vwqSBRENM/)

## 本期概览

OpenAI 连续祭出 GPT Image 1.5 与 GPT-5.2-Codex，Google 则以高性价比 Gemini 3 Flash 和 A2UI 协议正面迎战；音视频与 3D 领域迎来 TRELLIS 2、WorldPlay、SAM Audio 与 200 倍视频加速等开源成果。

## 内容整理

### 大模型与前沿研究

- **Google 发布 Gemini 3 Flash，3 倍速度与 1/4 价格抢占市场，深度研究上线可视化报告**：Google 发布高性价比推理模型 Gemini 3 Flash，智力水准紧追自家旗舰与 GPT-5.2，但生成速度提升 3 倍、API 定价降至四分之一；同时 Gemini Deep Research 正式上线基于数据自动生成复杂图表与可视化报告的新特性。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **OpenAI 发布工程级编码模型 GPT-5.2-Codex，可工程化交付大型代码库**：OpenAI 发布新一代旗舰编码模型 GPT-5.2-Codex，具备面向大型真实代码库的端到端工程化交付能力，推动编程智能体从辅助提示工具升级为软件研发基础设施。
  - 相关链接：[官网](https://openai.com/)
- **Google 开源 A2UI 协议，让 AI 智能体直接生成可交互 UI 界面**：Google 开源 A2UI（Agent-to-UI）交互协议，使 AI 智能体摆脱纯文本对话框限制，能够根据任务需求实时渲染可交互的原生 UI 界面组件供用户直接操作。
- **阶跃星辰开源移动端 GUI 行动智能体**：阶跃星辰开源移动端 GUI 行动智能体，进一步提升高频日常手机应用的自动化执行稳定性与跨页面任务完成率。

### 多模态与生成式 AI

- **OpenAI 上线图像模型 GPT Image 1.5，主打精准编辑与文字渲染**：OpenAI 正式上线新一代图像生成模型 GPT Image 1.5，核心强化指令遵循、精准局部编辑与高精度文字渲染能力，不过在世界知识丰富度与多语言文字表现上仍略逊于 Nano Banana。
  - 相关链接：[官网](https://openai.com/)
- **微软开源 4B 参数 3D 模型 TRELLIS 2，细节质量与拓扑表征全面领跑**：微软开源 4B 参数单图转 3D 大模型 TRELLIS 2，首创 O-Voxel 稀疏体素表征拓扑结构与全套 PBR 材质贴图，可直接导出高精度 3D 建模文件，几何细节表现领先同类模型。
  - 相关链接：[GitHub](https://github.com/microsoft/TRELLIS.2) · [Hugging Face](https://huggingface.co/microsoft/TRELLIS.2-4B)
- **阿里开源分层图像编辑模型 Qwen-Image-Layered，将图片拆为可独立编辑的 PS 图层**：阿里通义团队开源语义分层图像编辑模型 Qwen-Image-Layered，能够自动将单张栅格图像拆解为语义解耦的多个独立 RGBA 图层，实现如 Photoshop 般精准单独修改、移动或缩放特定元素。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **阿里发布视频模型 Wan2.6，主打原声音画同步、多镜头叙事与角色客串**：阿里发布新一代音画视频大模型 Wan2.6（对标 Veo 3），主打原生音画同步与多镜头连续叙事能力，并内置角色客串功能，支持用户自定义创建并驱动虚拟角色出镜。
  - 相关链接：[Hugging Face](https://huggingface.co/Wan-AI)
- **字节跳动发布 Seedance 1.5 Pro，支持方言原生配音与电影级运镜**：字节跳动发布视频生成模型 Seedance 1.5 Pro，支持双分支原声音频同步输出、多语言及各地方言对话，可根据画面动作自动生成精准音效，具备电影级运镜调度与细腻的演员情绪表达。
- **腾讯开源首个实时交互世界模型 WorldPlay，24fps 实时渲染无限世界**：腾讯混元团队开源首个支持 24fps 实时交互流式渲染的世界模型 WorldPlay（HY-World 1.5），具备长程三维几何一致性并支持第一、第三视角切换，可用于交互游戏制作与实时视频录制。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-WorldPlay) · [Hugging Face](https://huggingface.co/tencent/HY-WorldPlay)
- **可灵上线运动控制，智谱开源 3D 姿态动作复刻模型解决 2D 穿帮痛点**：快手可灵正式上线动作控制功能以精准复刻任意人物动作；智谱 AI 则开源基于 3D 姿态提取渲染的动作复刻模型，有效解决传统 2D 姿态驱动视频易穿帮的问题。
- **3D 立体视频转制开源，Adobe 推出视频级光照材质纹理修改技术**：研究与软件生态在视频后处理领域迎来多项突破：研究人员开源可将普通视频转制为 3D 立体影片的模型；Adobe 则推出视频编辑技术，支持直接修改画面对象的光照、材质与纹理，单帧修改即可自动同步至全片。
- **英伟达开源长视频生成框架 LongLive，实现 5 分钟连续生成不退化**：英伟达联合 MIT 等机构开源交互式长视频生成框架 LongLive，通过自回归架构与 KV 缓存重计算机制，实现长达 5 分钟的连续高画质视频生成而不发生画质退化。
- **开源视频生成加速框架 TurboDiffusion，多技术联手实现 200 倍提速**：清华大学、生数科技与 UC Berkeley 研究团队开源视频扩散加速框架 TurboDiffusion，整合低比特稀疏注意力、步数蒸馏与量化技术，在单张消费级显卡上实现高达 200 倍的生成速度跃升。
- **开源照片重新对焦模型 Genfocus Pipeline，模糊主体变清晰并支持虚化重构**：研究团队开源单图生成式重新对焦模型 Genfocus Pipeline，既能将对焦失误拍糊的主体变清晰，也能反过来生成自然真实的光学背景虚化景深效果。
  - 相关链接：[GitHub](https://github.com/rayray9999/Genfocus) · [Hugging Face](https://huggingface.co/nycu-cplab/Genfocus-Model)
- **开源实时换脸视频模型 PersonaLive，12GB 显存即可流畅运行**：研究团队开源实时流式人像换脸与动画生成模型 PersonaLive，仅需 12GB 显存即可运行无限时长直播级面部驱动，大幅降低了实时虚拟形象生成的硬件门槛。
  - 相关链接：[GitHub](https://github.com/GVCLab/PersonaLive) · [Hugging Face](https://huggingface.co/huaichang/PersonaLive)
- **阿里开源流式零样本语音模型 Fun-CosyVoice 3.0，支持低延迟音色克隆**：阿里开源新一代流式零样本语音合成模型 Fun-CosyVoice 3.0（0.5B），无需大量样本即可高保真克隆音色并支持边输入边发声的低延迟双向流式输出，结合实时换脸即可打造虚拟偶像直播系统。
  - 相关链接：[GitHub](https://github.com/FunAudioLLM/CosyVoice) · [Hugging Face](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512)
- **Meta 开源通用声音分割大模型 SAM Audio，支持多模态提示精准分离音轨**：Meta 开源音频分割基础模型 SAM Audio，支持使用自然语言文本、视频画面遮罩或时间区间作为提示，从复杂混音中精准分离出特定人声、乐器或指定声源组合。
  - 相关链接：[GitHub](https://github.com/facebookresearch/sam-audio) · [Hugging Face](https://huggingface.co/facebook/sam-audio-large)
- **Ai2 开源多模态视频理解模型 Molmo 2**：艾伦人工智能研究所（Ai2）开源多模态视频理解模型 Molmo 2，大幅增强视频时空推理、多图理解及目标点选追踪能力。
  - 相关链接：[GitHub](https://github.com/allenai/molmo2) · [Hugging Face](https://huggingface.co/collections/allenai/molmo2)
- **Mistral AI 发布文档解析模型 Mistral OCR 3**：Mistral AI 发布新一代文档解析与 OCR 模型 Mistral OCR 3，重点攻克复杂表格、手写体及多栏排版文档的精准 Markdown 结构化还原。

### 行业动态与生态

- **马斯克称 Grok 将在 2026 年率先达成 AGI**：马斯克公开预测旗下 Grok 大模型将在 2026 年率先达成通用人工智能（AGI），较其去年预测的 2025 年时间表向后顺延一年。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
