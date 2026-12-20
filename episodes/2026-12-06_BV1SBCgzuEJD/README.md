[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=190) · [← 上一期（第 189 期）](../2026-11-29_BV1VM1yz1Egp/README.md) · [下一期（第 191 期） →](../2026-12-13_BV1K4C1zeEZu/README.md)

# 第 190 期｜盘点一周AI大事(12月6日)｜年度最强大模型

> 发布日期：2026-12-06 · 视频时长：3:41 · [观看 B 站原视频](https://www.bilibili.com/video/BV1SBCgzuEJD/)

## 本期概览

本周前沿模型与科研突破迎来井喷：MiniMax 开源 3 万亿参数 M4 及 MFlashKV 方案，AI 在多项世界级数学猜想上取得形式化突破，三大巨头联合发出后量子密码预警；端侧小模型、可控视频重绘与全双工语音生态亦全面提速。

## 内容整理

### 大模型与前沿研究

- **MiniMax 开源 3 万亿参数级 M4 模型与 MFlashKV 硬盘卸载引擎**：MiniMax 开源 3 万亿参数级 MoE 大模型 MiniMax M4（约 2.74T 总参数，1M 上下文）及配套引擎 MFlashKV，基准表现追平 Kimi 且推理成本减半；MFlashKV 通过预测式预取将 KV 缓存直接卸载至 NVMe SSD 而不增加推理延迟，支持单句指令生成浏览器、3D 模型、游戏与动画短片。
  - 相关链接：[GitHub (MiniMax-M4)](https://github.com/MiniMax-AI/MiniMax-M4) · [GitHub (MFlashKV)](https://github.com/MiniMax-AI/MFlashKV) · [论文](https://huggingface.co/papers/2612.11484)
- **Anthropic 内测下一代模型 Opus 5.6（Opus Next）**：Anthropic 正在内测下一代旗舰模型 Opus 5.6（Opus Next），基准表现反超 Fable，并在代码驱动视频生成方面实现跃升，单句提示即可生成皮克斯级动画短片，计划月底前上线。
- **Google 内测下一代旗舰模型 Gemini 4 Krypton**：Google 正在内部测试下一代旗舰模型 Gemini 4 Krypton，在多维度预览评测中超越现有 Opus 系列大模型，加速年度前沿模型竞争。
- **OpenAI / Anthropic / Google｜AI 密集突破庞加莱猜想、不变子空间与 Hadwiger 覆盖猜想等数学难题**：前沿模型在纯数学科研领域集中突破：GPT 针对光滑四维庞加莱猜想提出新路径与形式化证明，Claude 构造出希尔伯特空间不变子空间问题的反例并完成 Lean 4 机器验证，Gemini 在三维 Hadwiger 覆盖猜想上取得关键进展。
  - 相关链接：[GitHub](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)
- **Amazon 开源 1.1T 自研大模型 Ergo**：Amazon 开源自研 1.1 万亿参数 MoE 大模型 Ergo（55B 激活参数），面向企业级软件工程与编程智能体场景，基准跑分追平 Kimi 且速度提升至 7 倍，登顶美国开源模型榜单首位。
  - 相关链接：[Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)
- **阿里开源高效小模型 Qwen4-35B-A3B**：阿里开源轻量级稀疏模型 Qwen4-35B-A3B（总参 35B、激活 3B，原生支持 1M 上下文），评测表现反超 Qwen Flash，在 150B 参数以下梯队占据优势，量化版本仅需 16GB 显存即可本地运行。
  - 相关链接：[Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [GitHub](https://github.com/QwenLM/Qwen4)
- **Meta 开源 3GB 内存端侧手机大模型**：Meta 开源面向移动端的超轻量端侧模型，可在 3GB 内存手机上直接离线运行，并支持接入 DeepSeek Harness（DSH）生态执行本地智能体任务。
- **Google 开源细胞预测模型 CellGemma 4B**：Google DeepMind 开源基于 Gemma 架构的生物基础模型 CellGemma 4B，普通显卡即可模拟药物、细胞因子与基因编辑对人体单细胞的影响，支持从数百万次虚拟实验中高效筛选对症候选药物。
  - 相关链接：[Hugging Face](https://huggingface.co/google/cellgemma-e4b) · [官方博客](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)

### 智能体与开发工具

- **Claude 正式登录 Apple Watch**：Anthropic 上线 Claude for Apple Watch 专用应用，主打语音优先交互，支持抬手直接发起语音对话或快速派发任务。
  - 相关链接：[官网](https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch)
- **工程师开源 Rust 轻量 3D 建模引擎与 MCP 工具 Forma**：工程师开源基于纯 Rust 编写的 Agent 专属无头 3D 建模引擎 Forma，二进制体积仅约 1MB，替代传统的 Blender Python 接口并原生支持 MCP 服务，使 AI 建模速度提升 77 倍。
  - 相关链接：[GitHub](https://github.com/wrong-nebula/forma)
- **工程师开源 Vibe Coding 项目性能百倍优化技能**：工程师开源面向 Vibe Coding / Web Coding 项目的重构优化技能（Skill），结合 Neon 优化实践可将生成项目的代码量精简一半，并将运行性能提升百倍。

### 多模态与生成式 AI

- **研究员开源离线手机视觉模型**：研究员开源高精度移动端视觉模型，支持在完全离线状态下识别图像与解析文档，实现移动端视觉应用零成本本地开发。
- **百度 / 开源社区｜开源矢量图重建模型 Unlimited-SVG（激活 0.5B）**：研究员开源激活参数仅 0.5B 的矢量图重建模型 Unlimited-SVG，突破长上下文瓶颈，可将位图高保真临摹并转化为分层可编辑的 SVG 代码，适用于复刻 UI 设计稿、原画、插画与工程图纸。
  - 相关链接：[GitHub](https://github.com/baidu/Unlimited-SVG) · [Hugging Face](https://huggingface.co/baidu/Unlimited-SVG)
- **Prama LLC｜开源 500MB 超轻量高精度抠像模型 BEN3**：研究员开源新一代图像与视频前景抠像模型 BEN3（Background Erase Network 3），仅需 500MB 内存即可实现发丝与透明边缘级别的干净主体分离。
  - 相关链接：[GitHub](https://github.com/PramaLLC/BEN3) · [Hugging Face](https://huggingface.co/PramaLLC/BEN3)
- **研究员开源 1 亿像素全景图像拼接模型**：研究员开源高分辨率全景图像拼接模型，仅需拍摄数张不同角度的照片即可自动对齐并合成 1 亿像素超清全景图。
- **阿里下一代视频生成模型盲测反超 Seedance 夺冠**：阿里下一代视频生成模型启动盲测，支持单次直出 45 秒高清视频，盲测胜率反超 Seedance 登顶第一。
- **腾讯研究团队｜开源物理级视频重新打光模型 FiatLux**：腾讯研究员开源视频重新打光模型 FiatLux，基于 Lightgram 光照表征与互易光照学习，可在既有视频中自由摆放光源、实时调节色彩与光照方向，甚至精准生成文字与百叶窗投影效果。
  - 相关链接：[论文](https://arxiv.org/abs/2611.35735) · [GitHub](https://github.com/jasongzy/FiatLux) · [项目主页](https://jasongzy.github.io/FiatLux/)
- **开源视频重新对焦与景深控制模型 RefocusCraft**：研究员开源单步视频重新对焦模型 RefocusCraft，利用散焦圆（CoC）引导状态转移，可后期自由指定视频中任意物体的对焦平面与景深虚化，并有效挽救拍糊的素材。
  - 相关链接：[论文](https://arxiv.org/abs/2611.39933) · [项目主页](https://generativeintelligence-hitsz.github.io/RefocusCraft/)
- **腾讯推出直出 8K 材质的 3D 生成模型 Hy3D 3.6**：腾讯正式推出专业级 3D 生成模型 Hy3D 3.6，支持最高 200 万面网格并直出 8K 分辨率 PBR 材质贴图，满足游戏开发、影视视效与手办 3D 打印的高精度管线需求。
  - 相关链接：[官网](https://3d.hunyuan.tencent.com/)
- **开源具备持久记忆的实时世界模型 LingBot-World**：研究员开源具备持久时空记忆的实时世界模型 LingBot-World，支持在生成环境中长时间漫游与交互，绕行一圈返回原处后场景物体仍能保持高度几何与外观一致。
  - 相关链接：[GitHub](https://github.com/robbyant/lingbot-world) · [论文](https://arxiv.org/abs/2601.20540)
- **UNC / Adobe / Roblox｜开源多人联机视频世界模型 Synchro**：研究员开源多人交互世界模型 Synchro，仅凭单张图像、视频或全景图即可生成支持多人同步探索与联机交互的共享虚拟世界。
  - 相关链接：[论文](https://arxiv.org/abs/2612.04228) · [项目主页](https://synchro-world-model.github.io/)
- **研究员开源多指令并行视频编辑模型**：研究员开源通用视频编辑模型，支持在单次生成流程中并行解析并执行多条复合视觉编辑指令。
- **字节跳动发布最强语音合成模型 Seed TTS 3.0**：字节跳动 Seed 团队发布新一代语音合成模型 Seed TTS 3.0，中英文评测双双登顶，支持 100 多种语言与地方方言，并具备数十种内联情感控制标签、音色捏造与高保真声音克隆能力。
  - 相关链接：[官网](https://www.byteplus.com/en/ai/seed-tts-3-0)
- **字节跳动上线一站式视频配音模型 SeedAudio 1.5**：字节跳动上线全能视频配音模型 SeedAudio 1.5，上传无声视频即可一次性同步生成贴合画面节奏的背景音乐、人物台词与环境音效，以极低制作成本赋能知识讲解、短剧与漫剧生产。
  - 相关链接：[官网](https://www.byteplus.com/en/product/seedspeech)
- **微软上线 6 秒转录 1 小时音频的语音识别模型 MAI-Transcribe-2.5**：微软发布高速语音识别模型 MAI-Transcribe-2.5，仅需 6 秒即可完成 1 小时音频转录，支持 65 种语言并大幅降低多人并发对话场景的说话人识别错误率。
  - 相关链接：[官方博客](https://techcommunity.microsoft.com/blog/microsoftfoundryblog/mai-transcribe-2-5-1-on-multilingual-accuracy-and-speed-at-0-10-per-hour-of-audio/4478746)
- **Google 上线延迟降 3 倍的实时语音视频模型 Gemini 4 Live**：Google 上线新一代实时交互语音模型 Gemini 4 Live，支持带视频通话的口语陪练与主动视觉响应，首字音频延迟较前代降低 3 倍（约 0.39 秒）。
- **k2-fsa / 开源社区｜开源超多语种语音合成与克隆模型 OmniVoice**：研究员开源超多语种零样本语音合成模型 OmniVoice，覆盖 200 余种以上主流与小众语言（最高达 600+ 语言），支持精细语气控制与高质量声音克隆。
  - 相关链接：[GitHub](https://github.com/k2-fsa/OmniVoice) · [Hugging Face](https://huggingface.co/k2-fsa/OmniVoice)
- **Higurashi AI｜基于 4000 万小时真实语音的开源全双工对话模型 Haru-4B**：Higurashi AI 开源全双工实时语音对话模型 Haru-4B，基于 4000 万小时真实语音训练而非合成对话数据，支持超低延迟拟人化打断交互与音色克隆。
  - 相关链接：[GitHub](https://github.com/higurashi-ai/Haru) · [Hugging Face](https://huggingface.co/higurashi-ai/Haru-4B)

### 机器人与硬件前沿

- **Amazon 开源单次演示即可复刻动作的机器人模型 Ora**：Amazon 开源具身智能机器人动作复刻 VLA 模型 Ora，人类仅需现场演示一次，机器人即可快速学习并泛化执行整套双臂协同操作动作。
  - 相关链接：[Hugging Face](https://huggingface.co/lerobot/ora)

### 行业动态与生态

- **OpenAI、Anthropic 与 Google 联合发布后量子密码迁移预警**：OpenAI、Anthropic 与 Google 联合多家科技巨头发布安全声明，指出内部前沿模型已能够识别传统互联网加密算法底层的数学弱点，敦促全球机构加速向 NIST 后量子密码（PQC）标准迁移。
  - 相关链接：[官网](https://www.anthropic.com/news)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
