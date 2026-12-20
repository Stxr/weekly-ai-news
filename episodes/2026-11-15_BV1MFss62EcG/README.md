[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=187) · [← 上一期（第 186 期）](../2026-11-08_BV1yvWH6wEnR/README.md) · [下一期（第 188 期） →](../2026-11-22_BV1HSy5z3E3r/README.md)

# 第 187 期｜盘点一周AI大事(11月15日)｜三傻决战年度最强

> 发布日期：2026-11-15 · 视频时长：3:05 · [观看 B 站原视频](https://www.bilibili.com/video/BV1MFss62EcG/)

## 本期概览

Anthropic、Google 与通义千问正面交锋：Claude Fable 5.2 创下科研与多智能体极限，Google 连发 Gemini 4 Carbon/Hydrogen，Qwen4-Max-Preview 亮相；同时本地千亿级推理、4K 图像与音乐开源生态全面爆发。

## 内容整理

### 大模型与前沿研究

- **Claude Fable/Mythos 5.2 上线：千 Agent 协同造系统、攻克黑洞理论与费马定理证明**：Anthropic 正式上线旗舰模型 Claude Fable / Mythos 5.2，在核心基准测试全线登顶。其可同时指挥上千个 Agent 协作 8 天手搓操作系统、30 小时完成费马大定理形式化证明、自主设计电路板一次点亮，并攻克搁置 23 年的黑洞理论计算与量子引力精确界限，助力 Anthropic 稳居领先地位五个月。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 正式上线旗舰 Gemini 4 Carbon：比肩 Fable、成本减半且可手搓 3D 建筑**：Google 正式上线新一代旗舰模型 Gemini 4 Carbon（碳），综合跑分紧追 Claude Fable 5.2 而调用成本仅为其一半，并具备根据建筑图纸一句提示手搓 3D 建筑模型的强悍空间编程能力。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 发布中杯 Gemini 4 Hydrogen：跑分反超前代旗舰并接替默认模型**：Google 发布中杯主力模型 Gemini 4 Hydrogen（氢），综合跑分反超上一代旗舰并正式取代 Gemini Flash 成为默认模型。其文本写作自然流畅、大幅消除了“AI 味”，兼顾日常办公与长时编程场景。
  - 相关链接：[官网](https://deepmind.google/)
- **通义千问上线旗舰预览版 Qwen4-Max-Preview：编程能力显著增强**：阿里通义千问上线下一代旗舰预览版 Qwen4-Max-Preview，采用 2.4 万亿总参数（71B 激活）的稀疏 MoE 架构并支持原生多模态与百万级上下文，代码生成与工程编程能力实现显著跃升。
- **Edge0-AI｜Edge0-145B 开源：16GB 显存可跑的千亿级 PC 大模型，5090 速度达 120 tokens/s**：Edge0 开源首个专为个人电脑打造的原生 4-bit 稀疏 MoE 大模型 Edge0-145B，1450 亿参数规模下跑分超越 Opus，最低仅需 16GB 显存即可本地运行，在 RTX 5090 上输出速度高达 120 tokens/s。
  - 相关链接：[GitHub](https://github.com/Edge0-AI/Edge0) · [Hugging Face](https://huggingface.co/Edge0)
- **学术研究｜时空预测世界模型开源：精准推演动作触发的环境连锁变化**：研究人员开源时空预测世界模型，具备对物理与环境动态规律的推演能力，能够精准模拟在执行某一特定动作后周围场景将产生的连续变化。

### 智能体与开发工具

- **FlashML (UC 伯克利 / UT 奥斯汀)｜FreeToken 本地推理引擎开源：单卡 5090 以 25 tokens/s 流畅跑 300B 级大模型**：UC 伯克利与 UT 奥斯汀等研究者开源本地边缘 MoE 推理引擎 FreeToken，通过带宽自适应的 CPU/GPU/内存联合调度与 LRU 专家缓存，使 RTX 5090 可运行约 3000 亿参数级 DeepSeek 模型且速度达 25 tokens/s，兼容接入各类 Agent Harness。
  - 相关链接：[GitHub](https://github.com/FlashML-org/FreeToken) · [官网](https://flashml.ai/)
- **Claude 上线开会助手：边开会边查数据、写文档并实时产出方案**：Anthropic 为 Claude 上线实时开会助手功能，能够在会议进行中同步检索资料数据、协同撰写文档与编排项目进度，实现会议结束的同时输出完整可执行方案。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 开源 Modern Web Guidance 1.0：为编程 Agent 注入最新现代前端规范**：Google Chrome 团队开源网页开发专家技能包 Modern Web Guidance 1.0，将最新现代 HTML/CSS/JS 前端 API 与无障碍最佳实践直接注入 AI 编程智能体上下文，避免 AI 使用过时技术栈重复造轮子。
  - 相关链接：[GitHub](https://github.com/GoogleChrome/modern-web-guidance)
- **Adobe 全家桶接入智能体协议：Codex 与 Claude Code 可直接操刀 PS/PR/AE**：Adobe 旗下创意软件全家桶正式接入智能体协议，OpenAI Codex 与 Anthropic Claude Code 可直接调用操控 Photoshop 与 Illustrator 制作海报，并驱动 Premiere Pro 与 After Effects 完成专业视频剪辑与特效合成。
  - 相关链接：[官网](https://www.adobe.com/)

### 多模态与生成式 AI

- **MiniMax-H3-Image 开源：支持 16 张参考图且 10 秒直出原生 4K 图像**：MiniMax 开源 33.1B 参数统一图像生成与编辑模型 MiniMax-H3-Image，在生图与编辑榜单双双夺冠。支持同时上传 16 张参考图保持高度一致性，经 6 步蒸馏采样可在 10 秒内直出原生 4K 高清图像。
  - 相关链接：[Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) · [GitHub](https://github.com/MiniMax-AI/MiniMax-H3-Image)
- **字节跳动推出 Seedream 5.5：100 轮连续编辑不退化且支持原生透明背景直出**：字节跳动 Seed 团队推出图像创作与编辑模型 Seedream 5.5，攻克多轮编辑画质退化难题，实现连续 100 轮精准修改不崩坏并像素级保护未改动区域，同时支持直出带 Alpha 通道的透明背景素材。
- **科研 / 创业团队｜超真实情感数字人模型发布：实时接住人类情绪并自然反馈**：相关团队推出超真实情感交互数字人模型，能够精准捕捉用户话语中的情绪起伏并做出细腻自然的情感回应，使数字人在交互中展现出逼真的“活人感”。
- **学术研究｜重运镜 4D 视频模型开源：拍完视频也能在后期自由推拉摇移**：研究人员开源重新运镜 4D 视频模型，打破成片视角固化的限制，允许用户在视频拍摄或生成完成后，在 4D 空间中自由进行推、拉、摇、移等二次运镜调度。
- **学术研究｜12G 显存可跑实时语音对话模型开源：支持拟人接话与声音克隆**：研究人员开源低显存实时语音对话模型，支持像真人一样自然插话与接话，并内置高保真声音克隆能力，仅需 12GB 显存即可实现本地流畅对话。
- **学术研究｜单词级语气控制语音合成模型开源：纯 CPU 即可高效运行**：研究人员开源轻量化语音合成模型，突破句子级粗粒度控制限制，支持到单词级别的精细语气与情感调控，且无需独立显卡在普通 CPU 上即可运行。
- **ACE Music V1 上线：盲听榜超越 Suno 夺冠，支持哼唱成曲与逐句情绪指定**：ACE 团队发布音乐生成模型 ACE Music V1，在盲听评测榜单中超越 Suno 夺得第一，支持哼唱旋律直接成曲及逐句指定音乐情绪，其轻量极速版 Flash 同步推进开源。
  - 相关链接：[Hugging Face](https://huggingface.co/ACE-Music) · [GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash)

### 机器人与硬件前沿

- **学术研究｜人类示教机器人学习模型开源：手把手示范 50 次即学会且反应媲美真人**：研究人员开源高效率人类示教机器人学习模型，人类只需手握机器人手臂进行 50 次动作示范即可让其掌握新技能，且实机动作反应速度已接近人类水平。
- **科研团队｜科学家研发出 AI 仿生眼：画面转神经信号并按视觉皮层自适应调清晰度**：科学家成功研发出生物神经接口“AI 眼睛”辅助系统，可将摄像头采集的实时画面编码转换为神经电信号传输至大脑，并根据受试者个体视觉皮层差异自适应调节成像清晰度。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
