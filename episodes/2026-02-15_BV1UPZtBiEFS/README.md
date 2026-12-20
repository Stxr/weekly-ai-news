[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=148) · [← 上一期（第 147 期）](../2026-02-08_BV16ZcczxEnR/README.md) · [下一期（第 149 期） →](../2026-02-22_BV1xYfABeEYD/README.md)

# 第 148 期｜盘点一周AI大事(2月15日)｜王炸视频模型

> 发布日期：2026-02-15 · 视频时长：2:28 · [观看 B 站原视频](https://www.bilibili.com/video/BV1UPZtBiEFS/)

## 本期概览

本周国产开源大模型与视频/音频技术全面突围：智谱开源 GLM-5、MiniMax 开源 M2.5、千问发布 Qwen-Image-2.0，字节 Seedance 2.0 引爆行业；同时 Google 推出 WebMCP 协议与 Gemini 3 Deep Think。

## 内容整理

### 大模型与前沿研究

- **升级科学推理模式 Gemini 3 Deep Think**：大幅升级推理模式 Gemini 3 Deep Think，专注攻克科研与硬核工程难题，在 ARC-AGI 与“人类最后的考试”基准取得大幅跃升，并支持将手绘草图直接转化为 3D CAD 建模。
  - 相关链接：[官网](https://deepmind.google/)
- **开源第一梯队旗舰大模型 GLM-5**：发布并开源旗舰基座模型 GLM-5，融合稀疏注意力（DSA）与异步强化学习技术，面向系统工程与长程代理编码，整体跑分紧随顶尖闭源模型而成本仅为十分之一。
  - 相关链接：[GitHub](https://github.com/zai-org/GLM-5)
- **开源高性价比编码大模型 MiniMax-M2.5**：发布并开源高性价比代码与智能体基座模型 M2.5，软件工程评测成绩比肩 Claude 旗舰而推理成本极低，让高频运行的个人智能体更具经济可行性。
  - 相关链接：[GitHub](https://github.com/MiniMax-AI/MiniMax-M2.5)

### 智能体与开发工具

- **SumeLabs (davidohyun)｜开源 OpenClaw 伴侣插件 Clawra 爆火**：为 OpenClaw 智能体开源“龙虾女友”陪伴插件 Clawra，赋予 AI 持久记忆与人设，可在协同办公的同时按场景生成连贯自拍、发起视频连线并在聊天软件中提供情绪陪伴。
  - 相关链接：[GitHub](https://github.com/sumelabs/clawra)
- **Google Chrome｜官宣浏览器智能体交互协议 WebMCP**：官宣面向浏览器的 WebMCP 实验协议标准，让网页可通过标准接口直接向 AI 智能体暴露结构化交互工具，使 AI 无需模拟人类视觉点击页面即可直接完成订票、下单等操作。
  - 相关链接：[GitHub](https://github.com/GoogleChromeLabs/webmcp-tools)
- **Claude 上线 Windows 版桌面代理 Cowork**：将桌面端知识工作代理功能 Claude Cowork 正式推向 Windows 平台公测，可自动协助打工人整理本地文件、分析数据报表与生成 PPT。
  - 相关链接：[官网](https://www.anthropic.com/)
- **AI 设计工具 Google Stitch 升级并支持导出 Figma**：AI UI 设计工具 Stitch 迎来重大升级，支持由 AI 自主完成用户调研、规划信息架构并绘制多端交互页面，同时支持一键导出至 Figma 精修。
  - 相关链接：[官网](https://stitch.withgoogle.com)

### 多模态与生成式 AI

- **字节跳动 FoundationVision｜开源统一音视频生成模型 ALIVE**：开源基于 MMDiT 的统一音视频生成模型 ALIVE，支持原声音画同步与参考生视频，盲测表现超越主流同类模型，进一步拉低 AI 影视制作门槛。
  - 相关链接：[GitHub](https://github.com/FoundationVision/Alive)
- **ElevenLabs 上线端到端 AI 有声书创作与发行工具**：推出面向长篇出版的 AI 有声书创作套件，可将电子书手稿快速转换为带有丰富情绪和角色演绎的多章有声书，并打通流媒体音频平台发行渠道。
  - 相关链接：[官网](https://elevenlabs.io/)
- **发布强文字渲染图像模型 Qwen-Image-2.0**：发布统一图像生成与编辑模型 Qwen-Image-2.0，支持原生 2K 分辨率与超长指令复杂文字排版渲染，彻底告别中文乱码，适用于海报、漫画与 PPT 制作。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **社区开源多 LoRA 无冲突融合框架（适配 ComfyUI）**：针对 DiT 与 Flux 架构开源多 LoRA 正交融合与合并框架，有效解决多组 LoRA 权重叠加时的概念冲突与画质崩坏问题，并已适配 ComfyUI 工作流。
- **阿里夸克等 (开源社区)｜开源无限时长实时互动虚拟人视频模型 LiveAvatar**：开源支持实时流式渲染与无限时长直播的音频驱动虚拟人视频模型 LiveAvatar，可低延迟召唤虚拟角色进行实时连麦互动。
- **OpenMOSS｜开源高保真本地语音合成模型 MOSS-TTS**：开源支持零样本高保真声音克隆、自定义音色设计以及流式低延迟实时语音对话的 TTS 模型家族，支持本地化直接部署运行。
  - 相关链接：[GitHub](https://github.com/OpenMOSS/MOSS-TTS)
- **开源哼唱生成歌曲模型 SoulX-Singer**：开源零样本歌声合成系统 SoulX-Singer，支持声音克隆与旋律/MIDI 条件生成，用户只需哼唱旋律即可生成专业级中英文及粤语歌曲演唱。
  - 相关链接：[GitHub](https://github.com/Soul-AILab/SoulX-Singer)
- **开源多语言克隆配音与对口型模型 Just-Dub-It**：基于联合音视频扩散模型与轻量级 LoRA 开源视频自动配音框架，支持将视频翻译为多语言配音的同时完整保留原声线特征并实现精准嘴型同步。
  - 相关链接：[GitHub](https://github.com/justdubit/just-dub-it)

### 行业动态与生态

- **字节跳动 (ByteDance)｜Seedance 2.0 正式上线并引发影视动漫版权热议**：Seedance 2.0 正式面向大众上线后，凭借导演级的运镜与音画同步效果被广泛用于生成电影与动漫名场面，引发好莱坞从业者震撼与日本动漫联盟的版权维权诉求。
- **马斯克合并 SpaceX 与 xAI，布局太空算力中心**：埃隆·马斯克宣布合并旗下 SpaceX 与 xAI（媒体报道估值达万亿美元级别），计划突破地面电力与散热限制，未来十年着力建设太空轨道算力中心与月球基地。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
