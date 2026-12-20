[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=182) · [← 上一期（第 181 期）](../2026-10-04_BV1kdH765EpR/README.md) · [下一期（第 183 期） →](../2026-10-18_BV17Tn564EQR/README.md)

# 第 182 期｜盘点一周AI大事(10月11日)｜GPT-7横扫菲尔兹

> 发布日期：2026-10-11 · 视频时长：3:22 · [观看 B 站原视频](https://www.bilibili.com/video/BV1p4pn6REh7/)

## 本期概览

本周 AI 前沿与开源生态迎来多重爆发：OpenAI 内部模型实现 722 项数学突破，Anthropic 推出高性价比小模型 Claude Haiku 5.5，腾讯 Octop、Strata 低显存部署框架与 REA 6.1.0 等开源代理工具密集出圈。

## 内容整理

### 大模型与前沿研究

- **OpenAI｜内部前沿模型实现 722 项数学突破**：OpenAI 使用内部前沿模型（外界视为 GPT-7 先导体系）批量挑战 4000 道高难度数学问题，仅凭单句话提示与每题约 3 小时推演便取得 722 项数学突破，涵盖希尔伯特第十问题、矩阵乘法优化、BSD 猜想及准黎曼猜想界等菲尔兹奖级难题，并附带可机检的 Lean 形式化证明。
  - 相关链接：[官网](https://openai.com/)
- **上线 GPT-6.1 Sol 超快模式与实时纠偏**：上线 GPT-6.1 Sol 超快响应模式，支持模型在生成输出的过程中实时接收人类补充指令，实现需求动态调整与实时纠偏。
  - 相关链接：[官网](https://openai.com/)
- **推出高性价比小模型 Claude Haiku 5.5**：推出轻量高速模型 Claude Haiku 5.5，基准跑分超越同级 GPT 模型而推理成本骤降 90%（低于 DeepSeek 同档价格），支持百万级上下文与可调推理深度，适合高频查询分类及电脑与浏览器子智能体操作。
  - 相关链接：[官网](https://www.anthropic.com/)
- **内测 Gemini 4 升级版，编程能力追平 Claude Opus**：内测 Gemini 4 升级版本（Argon），代码生成与软件工程基准表现已追平 Claude Opus 系列，为后续旗舰全面放量预热。
  - 相关链接：[官网](https://deepmind.google/)
- **开源万亿参数多模态模型 Mistral Large 4**：开源 1 万亿参数原生多模态 MoE 大模型 Mistral Large 4（单次激活约 52B 参数，支持 100 万上下文），综合跑分追平 DeepSeek，兼顾复杂推理、编程与企业级安全应用。
- **Reflection AI｜开源高效稀疏 MoE 编程模型「Beam」**：开源 501B 总参数稀疏 MoE 编程与推理模型 Beam（单次激活仅 23B 参数），综合跑分接近智谱 GLM-5.2，而单次推理计算量仅为其约四分之一。
- **Liquid AI｜开源端侧毫秒级多模态决策模型 d1 系列**：开源 d1 系列多模态决策模型（含 d1-3B 等），无需逐 token 生成文本，可在单次前向传播中对文本、视觉与音频状态完成毫秒级校准判断，面向端侧与机器人实时控制。
  - 相关链接：[Hugging Face](https://huggingface.co/LiquidAI/d1-3B)
- **学术界 / 开源社区｜开源通吃物化生等七大领域的通用科学预测模型**：研究人员开源跨领域通用科学预测世界模型，采用统一建模框架即可覆盖物理、化学、生物等七大基础科学领域的预测任务。
- **科学家借助 Claude Opus 5.5 发现两种室温磁性半导体材料**：科研团队并行调度 90 余个 Claude Opus 5.5 智能体，仅耗时 3 天完成相当于人类 40 年研究工作量的量子物理（DFT）模拟，成功发现两种室温 Luttinger 补偿磁性半导体材料（YBaMnFeO₅ 与 KV[Cr(CN)₆]），有望用于打造更快更小的新一代内存。
  - 相关链接：[官网](https://www.anthropic.com/)

### 智能体与开发工具

- **ChatGPT 上线交互式智能 UI 小组件**：ChatGPT 推出动态交互 UI 功能，针对用户提问可直接生成可点击、可调节参数的互动式前端小组件，突破纯文本问答形态。
  - 相关链接：[官网](https://openai.com/)
- **Google｜推出自带云电脑的 24 小时 AI 助理**：正式推出自带独立云电脑环境的 AI 助理，支持 24 小时在后台持续接管并执行跨应用办公与网络任务。
  - 相关链接：[官网](https://deepmind.google/)
- **发布消费级长记忆 AI 助理「Hark Pro」**：由 Figure 创始人 Brett Adcock 创立的 Hark 发布消费级 AI 助理 Hark Pro，整合持久记忆与安全云电脑/浏览器托管能力，可代办买菜、订机票、项目跟进与日常事务推进。
- **腾讯 (Tencent Cloud)｜开源多智能体 AI 助理平台「Octop」**：腾讯云以 MIT 协议开源自托管多用户、多智能体 AI 助理平台 Octop，支持通过即时通讯软件直接派发任务，并支持接入本地开源模型执行终端与网页操作。
  - 相关链接：[GitHub](https://github.com/TencentCloud/Octop)
- **开源本地推理框架「Strata」，12G 显存运行千亿模型**：开源本地大模型部署与推理调度框架 Strata，仅在显存中常驻高频使用的专家权重，结合系统内存卸载与小模型投机草稿机制，实现 12GB 显存流畅运行千亿级以上 MoE 模型。
- **开源 iPhone 本地长记忆屏控 AI 助理**：开源运行于 iPhone 本地的自主 AI 助理，内置持久化本地记忆，可实时读取屏幕界面并直接自动化操作各类手机 App。
- **开源面向所有 AI 助理的智能 UI 生成框架**：开源通用智能 UI 生成框架，让各类 AI 助理均可根据用户意图动态生成并渲染可交互前端小组件。
- **开源 AI 逆向工程工具「REA 6.1.0」走红**：开源 AI 逆向工程工具链与 MCP 服务 REA（Reverse Engineer Anything）发布 6.1.0 版并引爆开发者社区，支持将网站、桌面软件、Android APK 及原生二进制交由 AI 编码代理联动 Ghidra/IDA 分析接口与还原逻辑。
  - 相关链接：[GitHub](https://github.com/morluto/rea)
- **用 Claude Opus 5.5 复刻开源 Adobe「ArtCraft」与 Office 全家桶**：开发者 Brandon Thomas 利用 Claude Opus 5.5 以 Rust 从零复刻并开源了替代 Adobe 与 Office 的软件套件（包括 ArtCraft 旗下的 PhotoCraft、VectorCraft、FilmCraft 等七款创意软件及 WordCraft 等办公文档表格 PPT 工具），支持三大桌面系统。
  - 相关链接：[GitHub](https://github.com/echelon) · [官网](https://getartcraft.com/)
- **用 AI 复刻浏览器端 3D AutoCAD 开源替代方案**：开发者借助 AI 编程代理从零复刻开源 CAD 工具（如 CADCraft 等），支持直接在现代浏览器中进行参数化 3D 建模与工程制图。

### 多模态与生成式 AI

- **Claude 上线动效设计与一键导出 MP4 功能**：Claude 新增动效设计能力，输入普通文档或口播文稿即可自动编排生成动态讲解动画，并支持一键导出 MP4 视频，显著提升科普与演示内容制作效率。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google DeepMind｜推出多模态嵌入模型 EmbeddingGemma 2**：发布开放权重轻量级多模态嵌入模型 EmbeddingGemma 2（约 7.4 亿参数），将文本、代码、图像、视频与音频映射到同一向量空间，可在端侧实现一句话检索手机相册与会议录音。
  - 相关链接：[官网](https://deepmind.google/)
- **Google DeepMind｜升级 Nano Banana 图像生成与局部编辑模型**：升级 Nano Banana 图像生成与编辑模型，重点提升复杂画面下的多轮主体一致性、画面内文字渲染准确度以及精细局部编辑能力。
  - 相关链接：[官网](https://deepmind.google/)
- **腾讯 (Tencent)｜开源 2K 高画质音画同步视频生成模型**：腾讯开源支持 2K 高清分辨率的音画同步视频生成模型，在单次推理中同时输出高画质视频与同步匹配的音频流。
- **学术界 / 开源社区｜开源可交互实时世界模型**：研究人员开源实时可交互世界模型，支持根据动作与指令动态演化虚拟环境，可直接用于互动式演示与游戏原型搭建。
- **学术界 / 开源社区｜开源单图零件级 3D 场景重建模型**：研究人员开源零件级 3D 重建模型，仅输入单张照片即可拆解并重建出所有独立组件几何与完整三维场景。
- **学术界 / 开源社区｜开源自然语言驱动的肌肉动作数字人模型**：研究人员开源基于肌肉动力学约束的数字人动作生成模型，通过自然语言描述即可驱动数字人做出符合人体工学的真实动作。

### 机器人与硬件前沿

- **RA｜发布兼具世界模型与机器人大脑能力的多模态推理模型**：发布多模态推理与世界模型一体化架构，既能作为交互式世界模型持续生成可互动的动态画面，也能直接作为具身智能大脑驱动机器人执行物理动作。

### 行业动态与生态

- **OpenAI｜在欧盟正式上线文本隐形水印「textGrain」**：为满足欧盟《人工智能法案》透明度要求，OpenAI 在欧盟区域正式上线统计式文本隐形水印系统 textGrain，无需可见字符即可对 ChatGPT 与 Codex 生成的文章、论文及代码实现溯源。
  - 相关链接：[官网](https://openai.com/)
- **Google DeepMind｜上线图片与音视频 AI 水印检测工具**：上线面向图片、音频与视频的 AI 水印检测工具，能够快速识别并校验多媒体内容是否由 AI 模型生成。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
