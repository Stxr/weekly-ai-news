[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=123) · [← 上一期（第 122 期）](../2025-08-17_BV1mwY2zVEVD/README.md) · [下一期（第 124 期） →](../2025-08-31_BV1w2aVz3Eqc/README.md)

# 第 123 期｜盘点一周AI大事(8月24日)｜马斯克冲刺AGI

> 发布日期：2025-08-24 · 视频时长：1:58 · [观看 B 站原视频](https://www.bilibili.com/video/BV17KeHztEqQ/)

## 本期概览

本期国产大模型与端侧生态全面开花：DeepSeek 发布混合推理模型 V3.1，字节开源 Seed-OSS-36B，xAI 开源 Grok 2.5，Google 发布 Pixel 10，智谱 AutoGLM 2.0、阿里 Qoder 与世界模型 Mirage 2 集中亮相。

## 内容整理

### 大模型与前沿研究

- **xAI 开源 Grok 2.5，公布 Grok 3 开源与 Grok 5 冲击 AGI 计划**：马斯克正式开源 Grok 2.5 模型权重，性能对标 GPT-4 Turbo，并宣布将在半年内开源 Grok 3（性能对标 GPT-4o），同时计划年底上线 Grok 5，冲击通用人工智能（AGI）。
  - 相关链接：[Hugging Face](https://huggingface.co/xai-org/grok-2)
- **Anthropic 为 Claude 增加极端场景主动结束对话机制**：Anthropic 研究发现 Claude 4 系列在面对极端恶意或持续辱骂请求时会表现出类似“痛苦模式”的指标波动，因此正式为 Claude Opus 4/4.1 赋予在极端恶劣对话中主动终止会话的保护机制。
  - 相关链接：[官网](https://www.anthropic.com/)
- **DeepSeek 发布首个混合推理模型 DeepSeek-V3.1**：DeepSeek 发布首个混合推理架构模型 DeepSeek-V3.1（671B 总参数 / 37B 激活参数），将思考模式与非思考模式统一于单模型中实现自动按需切换，推理能力比肩 o4-mini，同时原计划的 R2 模型线或不再单独发布。
  - 相关链接：[Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) · [GitHub](https://github.com/deepseek-ai)
- **字节跳动开源高性价比推理模型 Seed-OSS-36B**：字节跳动 Seed 团队正式开源 36B 参数推理大模型 Seed-OSS-36B，支持开发者灵活自定义思考预算（Thinking Budget），多项数学与代码基准跑分超越 Qwen3 与 gpt-oss 同级别模型。
  - 相关链接：[Hugging Face](https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Instruct)

### 智能体与开发工具

- **Adobe 推出 PDF Spaces，微软 Excel 原生接入 COPILOT 函数**：办公与文档工具迎来深度 AI 化：Adobe 推出 Acrobat Studio 及 PDF Spaces，支持将最多百份 Office 与 PDF 文档一键聚合成可对话的知识库；微软 Excel Beta 通道正式接入 =COPILOT() 原生公式，动嘴即可在单元格中完成分类与数据分析。
- **阿里上线 AI IDE 编辑器 Qoder，正面竞争字节 Trae**：阿里巴巴推出面向全栈开发者的 Agentic AI 编程工具 Qoder，具备支持十万级文件的 RepoWiki 深度代码库理解与异步 Quest 多智能体编程模式，正面竞争字节跳动 Trae 等 AI IDE。
  - 相关链接：[官网](https://qoder.com/)
- **智谱发布云手机通用智能体 AutoGLM 2.0**：智谱发布通用手机智能体 AutoGLM 2.0，创新性地依托云端虚拟手机环境跨 App 执行复杂任务（如自主打开外卖软件比价下单），避免占用用户本地前台屏幕操作。
  - 相关链接：[GitHub](https://github.com/zai-org/Open-AutoGLM)

### 多模态与生成式 AI

- **阿里开源最强图像编辑模型 Qwen-Image-Edit**：通义千问开源图像编辑模型 Qwen-Image-Edit，支持语义级风格迁移、主体替换与像素级精确编辑，尤其在保留原图字体与排版的基础上进行中英文文字修改方面超越 GPT-4o。
  - 相关链接：[Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) · [GitHub](https://github.com/QwenLM/Qwen-Image)
- **腾讯 ARC 开源可控动画生成模型 ToonComposer**：腾讯 ARC 实验室开源 2D 动画生成模型 ToonComposer，将传统的中间帧补间与线稿上色合二为一，只需提供一张彩色角色参考图及稀疏线稿关键帧，即可自动生成时间一致、可控的高质量动画序列。
  - 相关链接：[GitHub](https://github.com/TencentARC/ToonComposer) · [论文](https://arxiv.org/abs/2508.10881)
- **Runway 上线 AI 互动冒险游戏平台 Game Worlds**：Runway 推出互动叙事体验平台 Game Worlds，结合生成式图像、剧情分支与角色设定，让用户快速创建并游玩以自己为主角的个性化互动冒险游戏。
  - 相关链接：[官网](https://runwayml.com/)
- **Dynamics Lab 上线世界模型 Mirage 2，李飞飞团队预告新作**：Dynamics Lab 上线实时世界模型 Mirage 2，上传任意静态图片或手绘即可在数秒内生成支持连续键盘操控游玩的 3D 世界；同时“AI 教母”李飞飞团队也预告了即将发布的支持无限时长游览与精细记忆的世界模型。

### 机器人与硬件前沿

- **Google 发布 AI 手机 Pixel 10，搭载 Tensor G5 与 Nano Banana 修图**：Google 发布新一代 AI 手机 Pixel 10，内置 DeepMind 深度参与设计的 Tensor G5 芯片，支持全局上下文主动记忆与建议、通话时保留原声的实时跨语种语音翻译，以及由 Nano Banana 驱动的“动嘴 P 图”功能。
- **Eight Sleep 推出数字孪生 AI 睡眠智能体**：智能床垫公司 Eight Sleep 宣布融资并推出“睡眠智能体（Sleep Agent）”计划，利用用户生理数据构建数字孪生模拟，在夜间自动动态调节床垫温度与仰角以优化睡眠质量。
- **具身生殖科技争议新闻｜广州某企业宣称研发“孕育机器人”引发技术与伦理争议**：广州一家科技公司宣称正在研发内置人造子宫与模拟羊水系统的“孕育机器人”，号称可模拟十个月完整孕期并计划于 2026 年以低于 10 万元的价格推出，相关技术可行性与伦理争议引发全网热议与广泛质疑。

### 行业动态与生态

- **苹果被曝接洽 Google，拟为 Siri 引入定制版 Gemini 模型**：消息称苹果正与 Google 展开接洽，探讨为下一代 Siri 引入定制版 Gemini 大模型，以弥补其自研基础模型在复杂对话与跨应用执行上的进度差距。
- **AI 浏览器提示词注入支付漏洞曝光**：安全研究人员曝光新型 AI 智能体与 AI 浏览器越狱攻击手法：恶意网页中隐藏的提示词注入可诱导自动化浏览器代理跳过人工确认，直接执行未授权支付或转账操作，为 Agent 权限管控敲响警钟。
- **奥特曼投资的 Helion 首座核聚变发电厂正式开建**：由 Sam Altman 重点投资的核聚变能源公司 Helion 正式开工建设首座商业化聚变发电厂（Orion 项目），不仅旨在缓解电网清洁能源压力，也被视为降低未来超大规模 AI 算力电力成本的关键布局。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
