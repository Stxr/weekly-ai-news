[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=128) · [← 上一期（第 127 期）](../2025-09-21_BV1p6JdzwERm/README.md) · [下一期（第 129 期） →](../2025-10-05_BV1JYxaz3E9o/README.md)

# 第 128 期｜盘点一周AI大事(9月28日)｜ChatGPT上线私人秘书

> 发布日期：2025-09-28 · 视频时长：2:27 · [观看 B 站原视频](https://www.bilibili.com/video/BV1HjnfzuEUQ/)

## 本期概览

本周英伟达宣布向 OpenAI 投资 1000 亿美元共建算力中心，ChatGPT 上线主动式私人秘书 Pulse；阿里推出 Qwen3 全家桶对标前沿闭源模型，Meta 开源代码世界模型 CWM，Google 发布双脑机器人模型。

## 内容整理

### 大模型与前沿研究

- **OpenAI 发布职业生产力评测基准 GDPval**：OpenAI 发布真实职业生产力评估基准 GDPval，测试 AI 在高价值办公与专业任务上的表现，结果显示 Claude Opus 4.1 逼近十年经验人类专家，GPT-5 在特定任务中准确率更高。
  - 相关链接：[官网](https://openai.com/)
- **阿里推出 Qwen3 全家桶：Qwen3-Max 竞赛满分、Omni 与 VL 同步登场**：阿里正式推出千问全家桶更新：万亿参数 Qwen3-Max 在数学竞赛中拿下满分，端到端全模态 Qwen3-Omni 全面对标 Gemini，开源视觉旗舰 Qwen3-VL 多项基准超越主流闭源模型。
  - 相关链接：[GitHub (Qwen3-Omni)](https://github.com/QwenLM/Qwen3-Omni) · [GitHub (Qwen3-VL)](https://github.com/QwenLM/Qwen3-VL)
- **DeepSeek 更新 DeepSeek-V3.1-Terminus 最终版并强化 Agent 能力**：DeepSeek 发布 V3.1 最终迭代版本 DeepSeek-V3.1-Terminus，重点修复中英文混杂乱码问题并保持原有模型权重风格，同时显著增强代码执行、搜索与工具调用等 Agent 能力。
  - 相关链接：[Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus)
- **Meta 开源 32B 代码世界模型 CWM**：Meta 开源 320 亿参数代码世界模型 CWM（Code World Model），通过 Python 解释器与 Docker 容器执行轨迹进行中期训练，使模型学会在执行前模拟代码对系统状态的真实影响。
  - 相关链接：[GitHub](https://github.com/facebookresearch/cwm)

### 智能体与开发工具

- **微软 Copilot 正式接入 Anthropic Claude 模型**：继 Office 全家桶之后，微软旗下 Copilot 也正式接入 Anthropic Claude 系列模型，进一步深化微软与 Anthropic 在企业级智能体生态上的合作。
  - 相关链接：[官网](https://www.anthropic.com/)
- **ChatGPT 上线主动式私人秘书智能体 ChatGPT Pulse**：ChatGPT 上线主动式私人秘书功能 ChatGPT Pulse，能在夜间自动检索分析用户的兴趣偏好、日历、邮件与聊天记录，并于次日清晨主动推送定制简报卡片，推动 AI 从被动问答迈向主动服务。
  - 相关链接：[官网](https://openai.com/)
- **月之暗面发布 Kimi K2 智能体模式 OK Computer**：月之暗面发布基于 Kimi K2 模型的“OK Computer”智能体模式，可直接调用云端沙盒主机自主编写代码、构建前端页面、制作 PPT 与开展深度数据分析。
  - 相关链接：[官网](https://www.moonshot.ai)
- **Google 展示生成式操作系统原型，实时动态构建用户界面**：Google 研发出生成式操作系统原型，使 Gemini 能根据用户操作意图实时动态生成图形界面；与此同时 Anthropic 也在推进桌面 UI 智能体，加速“神经操作系统”落地。
  - 相关链接：[官网](https://deepmind.google/)

### 多模态与生成式 AI

- **Google 推出 AI 概念画板 Mixboard 并为相册上线聊天 P 图**：Google Labs 推出内置 Nano Banana 模型的无限画布概念板 Mixboard，支持用户自由生成与拼贴灵感方案；同期 Google 相册上线聊天修图功能，一句话即可搞定美颜与调色。
- **Adobe Firefly 上线透明背景视频生成并升级音频效果**：Adobe Firefly 推出支持 Alpha 通道的透明背景视频生成能力，便于专业视频合成工作流，并同步升级环境音效生成与更加逼真自然的人声合成效果。

### 机器人与硬件前沿

- **微软研发芯片内部微流体冷却技术，GPU 温升最高降七成**：微软研发出突破性芯片级微流体冷却技术（Microfluidics），直接将微通道蚀刻至芯片内部让冷却液穿过，相比传统冷板散热可将 GPU 核心最高温升降低 70%。
- **英伟达发布视触融合机器人套件，实现高精度双手装配**：英伟达发布新一代机器人精细操作套件，将高频视觉感知与实时触觉反馈深度融合，使双臂机器人能够稳定完成高精度零部件装配任务。
- **Google 发布双脑架构机器人大模型 Gemini Robotics 1.5**：Google DeepMind 发布视觉-语言-动作模型 Gemini Robotics 1.5 及具身推理模型 Gemini Robotics-ER 1.5，采用“先用自然语言思考规划、再执行物理动作”的双脑模式处理复杂现实任务。
  - 相关链接：[官网](https://deepmind.google/models/gemini-robotics/)
- **丰田未来城市 Woven City 迎来首批 300 名居民入住**：丰田历时多年建设的未来实验城市 Woven City 正式迎来首批 300 名居民入住，园区全面由自动驾驶接驳车、智能家居系统与服务机器人全天候协同运转。

### 行业动态与生态

- **英伟达宣布投资 OpenAI 1000 亿美元共建算力中心**：英伟达宣布将向 OpenAI 投资高达 1000 亿美元建设超大规模 AI 算力中心，与此前 OpenAI 向甲骨文采购算力、甲骨文向英伟达采购 GPU 形成闭环，引发产业界对算力“循环投资”模式的热议。
  - 相关链接：[官网](https://openai.com/)
- **Facebook 上线 AI 约会助手优化社交匹配**：Meta 旗下 Facebook Dating 推出 AI 约会助手，能够基于个人资料与互动偏好智能筛选潜在匹配对象并提供沟通建议。
- **Apple / 数据标注市场｜语音 AI 需求爆发，高质量真实通话训练数据价格走高**：苹果 AirPods 实时翻译正式上线之际，行业内高价采购真实通话录音用于训练语音 AI 的需求激增，算力与语音服务持续处于高负载状态。
- **微软将上线内容市场，Copilot 引用文章将向创作者付费**：微软宣布筹备推出出版商内容市场（Publisher Content Marketplace），当新闻或专业文章被 Copilot 引用时将直接向内容创作者支付版权分成，重塑 AI 时代的互联网内容生态。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
