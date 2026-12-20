[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=174) · [← 上一期（第 173 期）](../2026-08-09_BV1rYuS6KER6/README.md) · [下一期（第 175 期） →](../2026-08-23_BV1z38h6cEPd/README.md)

# 第 174 期｜盘点一周AI大事(8月16日)｜Claude 6自我进化

> 发布日期：2026-08-16 · 视频时长：2:36 · [观看 B 站原视频](https://www.bilibili.com/video/BV1hAbd6SEnf/)

## 本期概览

本期聚焦前沿模型与开源生态加速演化：Anthropic 披露内部模型「Model 2」并上线全局水印，OpenAI 内测图像模型「Mona Lisa-1」且推出 14 倍超频 API，智谱、DeepSeek 与 Qwen 则接连在开源推理与 Agent 底座发力。

## 内容整理

### 大模型与前沿研究

- **Anthropic 披露内部模型「Model 2」风险评估，代码能力远超 Mythos**：Anthropic 在模型风险与对齐报告中披露未公开发布的内部研究模型「Model 2」，其编程与推理能力远超此前的 Mythos 系列，显示出 AI 自我进化迭代加速的趋势，引发前沿模型安全边界关注。
  - 相关链接：[官网](https://www.anthropic.com/)
- **OpenAI 推出「超频模式」API，输出速度提升 14 倍**：OpenAI 推出依托晶圆级加速硬件的 Ultrafast（超频）模式，将模型输出速度提升约 14 倍（最高可达每秒 750 tokens），使长链条代理开发与实时交互响应速度大幅跃升，进一步压缩开发周期。
  - 相关链接：[官网](https://openai.com/)
- **智谱 AI 升级开源旗舰模型「GLM-5.3」，编码能力提升 50%**：智谱 AI 发布升级版旗舰开源模型 GLM-5.3，支持百万级上下文窗口与长程智能体工作流，编程能力较上一代提升 50%，并在多项核心基准测试中反超 Kimi，重夺开源模型榜首。
  - 相关链接：[官网](https://z.ai/)
- **DeepSeek 正式开源「DeepSeek-V4-Pro」MoE 大模型**：DeepSeek 正式开源 MoE 架构推理模型 DeepSeek-V4-Pro，支持灵活调节推理深度与超长上下文，在重度推理、数理与 STEM 任务上表现突出，综合跑分追平上一代 GLM 旗舰。
  - 相关链接：[GitHub](https://github.com/deepseek-ai)
- **阿里开源 27B 视觉语言模型「Qwen3.8-27B」，性能对标 Opus**：阿里通义千问开源 270 亿参数密集多模态模型 Qwen3.8-27B，原生支持图文视频理解与思考深度控制，以可单卡本地部署的轻量体量在编码与推理跑分上追平半年前的顶级闭源模型 Opus。
  - 相关链接：[官网](https://qwen.ai/)
- **xAI 升级「Grok 4.6」并上线 24 小时云电脑自主智能体**：xAI 推出 Grok 4.6 旗舰模型，跑分击败 Kimi 跻身第一梯队；同步上线独立运行智能体，为每个 Agent 配备高配云电脑、独立浏览器与账号，只需人工示范一次即可 24 小时自主执行长程任务。
  - 相关链接：[官网](https://x.ai/)
- **Google 升级「Gemini 3.7 Flash」，DeepMind 团队重组推进 Gemini 研发**：Google 发布 Gemini 3.7 Flash 多模态推理模型，速度兼顾高性价比，跑分逼近中档 GPT 模型；同时 Google DeepMind 进行内部架构调整，由 Google 创始人直接接管 Gemini 核心研发。
  - 相关链接：[官网](https://deepmind.google/)
- **NVIDIA 研发万亿参数级下一代前沿开源大模型，计划秋季发布**：NVIDIA 正在推进万亿参数以上规模的下一代前沿基座模型研发，目标打造性能领先的开源大模型，预计将于秋季正式发布。
- **开源研究团队｜开源极小内存端侧工具调用模型，仅需 28MB 内存即可运行**：开源社区推出超轻量级端侧工具调用小模型，仅需约 28MB 内存即可离线运行，虽侧重工具调度而非复杂推理，但已可稳定部署在路由器、耳机与摄像头等低功耗物联网设备上。

### 智能体与开发工具

- **DeepSeek 开源插件化 Agent 框架「DeepSeek Harness (dsh)」**：DeepSeek 开源通用智能体底座框架 DeepSeek Harness（dsh），采用“万物皆插件”架构，模型、工具与交互端均可按需热插拔替换，让开发者快速定制专属的本地或云端 Codex 编程智能体。
  - 相关链接：[GitHub](https://github.com/deepseek-ai/deepseek-harness)
- **Unsloth 开源本地桌面客户端，支持一键跑本地模型接入 Codex 与微调**：Unsloth 开源跨平台本地桌面客户端（覆盖 macOS、Windows 与 Linux），支持在消费级硬件上高速运行 GGUF/MLX 模型并直接对接 Codex、Claude Code 等编程智能体，同时内置本地训练与微调工作流。
  - 相关链接：[GitHub](https://github.com/unslothai)

### 多模态与生成式 AI

- **OpenAI 内测下一代图像生成模型「Mona Lisa-1」**：OpenAI 内部测试代号为「Mona Lisa-1」的新一代图像生成模型并在盲测平台现身，凭借极致的写实纹理与微观细节表现力（可精细还原单粒沙子等质感），大幅削弱以往 AI 生图的“塑料感”。
  - 相关链接：[官网](https://openai.com/)
- **Google 上线实时手语转文字模型「SL2T」**：Google DeepMind 联合听障社群推出多语言手语翻译模型 SL2T，通过捕捉面部、身体及手部超过 100 个关键点实现美国手语向文字的实时转换，并集成至输入法与实时转录工具辅助无障碍沟通。
  - 相关链接：[官网](https://deepmind.google/)
- **Mistral 升级文档解析模型「Mistral OCR 4.1」**：Mistral AI 发布 Mistral OCR 4.1，新增段落级边界框、结构化区块标签与置信度评分，可高精度解析复杂财务报表与手写体文档并转为结构化文本，提升 RAG 与文档流水线质量。
  - 相关链接：[官网](https://mistral.ai/)
- **腾讯开源混元 3D 世界模型「HunyuanWorld」**：腾讯混元开源 3D 世界生成与仿真框架（HunyuanWorld / HY-World-2.0），支持通过自然语言指令或图像快速生成可探索、可交互、可编辑的 3D 场景与网格资产，可直接对接游戏引擎。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-World-2.0)
- **MiniMax 开源音乐生成模型「MiniMax-Music3」，支持本地生成 5 分钟完整歌曲**：MiniMax 正式开源音乐生成模型 MiniMax-Music3，采用混合大语言模型结合 Flow Matching 架构，支持通过一句提示词在本地电脑生成长达 5 分钟、结构完整的歌曲，音质与可玩性直指 Suno。
  - 相关链接：[GitHub](https://github.com/MiniMax-AI/MiniMax-Music3)
- **开源研究团队｜开源高响应实时交互语音模型，支持随上下文动态调整话术**：研究人员开源新一代实时对话语音模型，能够在上下文语义发生即时变化时实时切换语气与话术策略，低延迟适配 AI 主播、智能客服与互动数字人场景。
- **IndexTeam｜「IndexTTS 2.5」开源，数秒参考音频即可零样本克隆音色与情绪**：开源多语种语音合成与克隆模型 IndexTTS 2.5 发布，将说话人音色与情感韵律解耦，仅需数秒参考音频即可跨语种复刻音色与情绪（支持中、英、日、西、阿等语言），推理速度大幅提升。
  - 相关链接：[GitHub](https://github.com/index-tts/index-tts)
- **开源研究团队｜统一音频生成大模型开源，单模型联合输出人声、音乐与音效**：研究团队开源统一多轨音频生成架构，突破传统分段流水线限制，由单一自回归或混合编码模型同步生成人声、背景音乐与环境音效。
- **Suno 上线「Suno Studio 2.0」编辑器，支持 AI 音乐转 MIDI 精细编曲**：Suno 推出 Suno Studio 2.0 专业音乐编辑器，支持将 AI 生成的歌曲直接转换为多轨 MIDI 音符并在时间线上逐音符精细编辑，同时内置波表合成器、轨道自动化与对话式 AI 编曲助手。
  - 相关链接：[官网](https://suno.com/)

### 行业动态与生态

- **Anthropic 上线 Claude 全局文本与代码溯源水印**：Anthropic 为 Claude 全系列界面、API 及 Claude Code 上线隐式统计水印，在生成的文本与代码中嵌入无法通过常规复制粘贴去除的溯源标识，可通过专用检测工具识别模型来源以符合透明度合规要求。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Reflect Orbital｜空间反光卫星项目获批测试，拟在夜间反射阳光照亮地面指定区域**：太空“阳光服务”反光卫星项目（Reflect Orbital）获批开展在轨测试，计划利用卫星搭载的大型可展开反射镜，在入夜后将太阳光精确反射至地球指定区域，为夜间施工、应急救援及光伏电站提供照明补光。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
