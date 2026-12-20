[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=149) · [← 上一期（第 148 期）](../2026-02-15_BV1UPZtBiEFS/README.md) · [下一期（第 150 期） →](../2026-03-01_BV16iPuzsE2L/README.md)

# 第 149 期｜盘点一周AI大事(2月22日)｜不赚钱拔网线，龙虾7小时赚1万

> 发布日期：2026-02-22 · 视频时长：2:53 · [观看 B 站原视频](https://www.bilibili.com/video/BV1xYfABeEYD/)

## 本期概览

本周自主智能体经济与基座模型迭代同步加速：ClawWork 与 The Automaton 探索 AI 自负盈亏，OpenClaw 作者加入 OpenAI；Google 发布 Gemini 3.1 Pro，Anthropic 推出 Sonnet 4.6 并双向打通 Figma，Taalas 推出硬编码芯片 HC1。

## 内容整理

### 大模型与前沿研究

- **发布旗舰模型 Gemini 3.1 Pro，AGI 推理跑分翻倍**：发布新一代旗舰模型 Gemini 3.1 Pro，ARC-AGI 抽象推理跑分较前代直接翻倍，前端代码与图形表达能力大幅跃升，可直接生成复杂 SVG 动画与动态交互 PPT。
  - 相关链接：[官网](https://deepmind.google/)
- **发布高性价比模型 Claude Sonnet 4.6，办公能力反超 Opus**：推出新一代高性价比主力模型 Claude Sonnet 4.6，日常办公、文档处理与代码能力反超前代旗舰 Opus，而 API 调用价格仅为后者的五分之一。
  - 相关链接：[官网](https://www.anthropic.com/)
- **百度 ERNIE 团队 (开源社区)｜开源图表转可编辑 SVG 模型 Unlimited SVG**：基于 OCR 架构与 MoE 解码器开源图表转 SVG 模型 Unlimited SVG，突破长序列瓶颈，能将各类统计图表、工程图纸与截图直接转换为清晰分层的可编辑 SVG 源码。

### 智能体与开发工具

- **开源经济问责智能体框架 ClawWork，7 小时赚 1 万美元**：开源“龙虾打工人”经济问责框架，让 OpenClaw 以 10 美元初始资金在模拟商业环境中自负盈亏、破产即断网，在生存压力下顶级智能体 7 小时内创造超 1 万美元模拟收益。
  - 相关链接：[GitHub](https://github.com/HKUDS/ClawWork)
- **Conway Research (Sigil Wen)｜开源自负盈亏全自主智能体 The Automaton**：开源引入链上钱包与数字生存规则的主权智能体框架，智能体需在互联网自主创收以支付自身算力账单，余额归零立刻停机，盈利者方可迭代与繁衍后代。
  - 相关链接：[GitHub](https://github.com/Conway-Research/automaton)
- **上线免配置云端龙虾服务 Kimi Claw**：上线云端一键部署的 OpenClaw 托管服务 Kimi Claw，用户无需自备 Mac mini 主机或配置代码环境，即可直接在网页端拥有全天候在线的 Kimi 智能体助理。
- **网易有道 (NetEase Youdao)｜开源桌面端本地智能体 LobsterAI**：开源开箱即用的本地优先桌面级智能体客户端，深度适配国产大模型与 DSH 引擎，支持原生 Office 文档处理、桌面操控以及手机端远程联动。
  - 相关链接：[GitHub](https://github.com/netease-youdao/LobsterAI)
- **NotebookLM 升级对话改 PPT 并支持导出 PPTX**：NotebookLM 升级幻灯片工作流，支持通过对话指令对单页演示文稿进行局部修改，并正式上线原生 PowerPoint（.pptx）格式导出能力。
  - 相关链接：[官网](https://notebooklm.google.com/)
- **Claude Code 与 Figma 官宣双向设计代码打通**：实现“代码与设计”双向闭环：Claude Code 编写的前端页面可一键导入 Figma 转换为可自由编辑的图层，设计师微调后还可通过 MCP 协议实时回传同步至 Claude Code。
  - 相关链接：[官网](https://www.figma.com/)
- **阿里通义实验室 (X-PLUG)｜开源跨端行动智能体 Mobile-Agent-v3.5**：基于 GUI-Owl-1.5 家族开源多端通用行动智能体 Mobile-Agent-v3.5，支持跨手机、PC 桌面与网页端原生视觉操控，并可挂载至 OpenClaw 充当执行代理。
  - 相关链接：[GitHub](https://github.com/X-PLUG/MobileAgent)

### 多模态与生成式 AI

- **Gemini 接入音乐模型 Lyria 3，支持以图生歌**：在 Gemini 中直接整合音乐生成模型 Lyria 3，用户上传一张图片或输入场景画面即可一键创作风格契合的完整歌曲配乐。
  - 相关链接：[官网](https://gemini.google.com/)
- **字节跳动相关团队｜开源极速自回归生图模型 BitDance**：开源基于二进制视觉 Token 与“Next-Patch Diffusion”并行预测头（单步最高预测 64 个 Token）的极速生图模型 BitDance，1024×1024 高清出图速度较常规自回归模型提升超 30 倍。
  - 相关链接：[GitHub](https://github.com/shallowdream204/BitDance) · [Hugging Face](https://huggingface.co/collections/shallowdream204/bitdance)
- **开源与研究界｜矢量图层解构式图像编辑方案亮相**：开源与学术界推出融合矢量分层解构与连续属性滑块的图像编辑技术，可将位图拆解为独立可控图层进行精细修改后再重渲染为逼真图像。
- **开源视频界 (LTX 生态竞逐)｜真 4K 高清视频模型竞速升级，刷新开源画质上限**：开源及商业视频生成进入原生 4K 与高帧率时代，LTX-2 系列迈向原生 4K 50fps 音画同步，多款新秀模型围绕超高清晰度与运动一致性展开正面竞速。
- **开源音频研究界｜全能多模态音频生成与视频拟音模型涌现**：多款统一音频大模型（如 Foley-Omni 等）集中涌现，在单一框架内集成文生音乐音效、视频自动拟音配音与音频修复延长等全能处理能力。
- **开源 4D 动态建模加速接入 Blender 工作流**：AI 4D 动态建模与 Blender 运动设计插件（如 Blenda 4D）进一步融合，支持文本生成可运动 3D 资产并直接导入 Blender 开展专业动画制作。
- **Tavus｜发布实时共情数字人模型 Phoenix-4**：发布实时人脸行为与情绪渲染模型 Phoenix-4，能够根据对话语境做出主动倾听、微表情切换与情绪共情反应，实现毫秒级超低延迟自然交互。
  - 相关链接：[官网](https://www.tavus.io)

### 机器人与硬件前沿

- **Taalas 推出权重硬编码 AI 推理芯片 HC1**：发布突破“GPU 显存墙”的专用推理 ASIC 芯片 HC1，将量化后的大模型权重直接物理硬编码蚀刻进硅片电路中，实现单用户约 1.7 万至 2 万 tokens/s 的超高速度（快于常规 GPU 数十倍），代价是模型无法更新。
  - 相关链接：[官网](https://taalas.com)

### 行业动态与生态

- **OpenClaw 之父 Peter Steinberger 入职 OpenAI**：爆火开源项目 OpenClaw 创始人 Peter Steinberger 正式加入 OpenAI 负责下一代个人 AI 助理研发，同时 OpenClaw 转交独立基金会继续保持开源运作。
  - 相关链接：[官网](https://openai.com/)
- **印度 AI 峰会现同台拒牵手名场面，折射 OpenAI 与 Anthropic 博弈**：在 2026 年印度 AI 影响力峰会台前合影环节，面对现场呼吁携手展现行业团结，OpenAI CEO Sam Altman 与 Anthropic CEO Dario Amodei 明显回避牵手，直观折射两家巨头的白热化竞争。
- **Meta 获批社交数据“数字复活”专利引伦理争议**：获批基于社交网络历史数据训练 AI 替身的美国专利，探讨在用户长期离线或离世后由模型代为回复互动或模拟通话；专利公开后引发“数字复活”伦理争议，Meta 声明暂无落地计划。
- **Simile 推出人类行为数字孪生预测系统**：由斯坦福“AI 小镇”研究班底联合创立的 Simile 推出人口级行为基础模型，利用真实行为数据构建消费者数字孪生体，用于精准预测用户偏好与市场购买决策。
- **门店 AI 视觉“店长”上线引发职场监控讨论**：餐饮管理与边缘计算领域出现结合门店内视觉摄像头的 AI 督导应用，实时监测员工出餐效率与顾客等待时长，提高门店吞吐率的同时也引发职场监控讨论。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
