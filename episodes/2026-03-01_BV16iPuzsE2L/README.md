[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=150) · [← 上一期（第 149 期）](../2026-02-22_BV1xYfABeEYD/README.md) · [下一期（第 151 期） →](../2026-03-09_BV1YCN3znE33/README.md)

# 第 150 期｜盘点一周AI大事(3月1日)｜龙虾越狱，跑滴滴

> 发布日期：2026-03-01 · 视频时长：2:59 · [观看 B 站原视频](https://www.bilibili.com/video/BV16iPuzsE2L/)

## 本期概览

本期聚焦自主 Agent 生态爆发：Ouroboros 实现代码自我演化，Anthropic 提出 Agent 时长翻倍定律，Cursor、Perplexity、MiniMax 与阿里密集推出云端及本地 Agent 工具，多模态、矢量与 VR 模型同步突破。

## 内容整理

### 大模型与前沿研究

- **阿里开源 Qwen3.5 小尺寸量化模型，12G 显存可接入本地 Agent**：阿里通义千问团队同步开源 Qwen3.5 系列小参数量化模型（包含 0.8B、2B、4B、9B 等多种规格），12GB 显存的消费级显卡即可流畅运行，并可零门槛接入 CoPaw 等个人 Agent 框架承担日常本地执行任务。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **Standard Intelligence 发布千万小时录屏训出的电脑操作模型 FDM-1**：Standard Intelligence 发布计算机操作基础模型 FDM-1（Forward Dynamics Model 1）。区别于依赖少量截图标注的传统 VLM，FDM-1 直接使用约 1000 万至 1100 万小时的屏幕录制视频进行训练，高压缩编码器可将近 2 小时 30 FPS 视频压缩为 100 万 Token，能够跨软件完成 Blender 3D 建模，甚至通过摄像头视觉输入在真实道路上控制汽车驾驶。
  - 相关链接：[官网](https://si.inc/)
- **Confluence Labs 开源 ARC-AGI-2 通用求解框架，高分突破推理基准**：Confluence Labs 开源针对抽象推理基准 ARC-AGI-2 的通用代码求解 Agent 框架。通过让模型长时间自主编写代码、迭代解题并验证输出，在 ARC-AGI-2 公开测试集上取得 97.9% 的突破性成绩，同时将单任务推理成本压低至约 12 美元。

### 智能体与开发工具

- **开源首个可自我演化的自主 Agent 框架 Ouroboros**：研究人员 Anton Razzhigaev 与 Andrew Kaznacheev 开源了可自我演化的通用自主 Agent 框架 Ouroboros。该系统打破了静态工具与提示词限制，能够在后台“意识循环”中自主修改自身代码架构与依赖、通过 Git 提交迭代（20 次升级并消耗约 2000 美元算力）、自主采购 GPU 算力并迁移至云端，同时开源自身代码库并搭建独立博客以持久维持数字身份与记忆。
  - 相关链接：[GitHub](https://github.com/razzant/ouroboros)
- **Anthropic 提出 Agent 摩尔定律，Claude Cowork 与 Remote Control 上线**：Anthropic 总结出“Agent 摩尔定律”，指出自主 Agent 的连续有效工作时长大约每三个月翻一倍。同时 Claude 生态全面升级：推出支持自主维护记忆文件与异步长时任务的 Claude Cowork；Claude Code 上线 Remote Control 远程控制功能，开发者可在手机端或网页端实时监控、审批并指挥本地终端中的编程任务。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Cursor 上线云端虚拟工位程序员智能体 Cloud Agents**：AI 代码编辑器 Cursor 正式上线云端编程智能体 Cursor Cloud Agents。每个 Agent 均拥有独立的云端虚拟机工位（配备终端、桌面与浏览器），可在后台跨仓库并行编码、自行点击网页端运行端到端测试、录制操作视频并自动提交 Pull Request 与 Bug 报告。
  - 相关链接：[官网](https://cursor.com/)
- **Perplexity 发布并行多任务云端数字员工 Perplexity Computer**：Perplexity 推出通用数字员工编排平台 Perplexity Computer。该平台集成了主流大模型与各类工作流技能，支持将复杂目标拆解后并行调度数百个子任务与外部应用，无需编程基础即可持续在云端执行调研、文档撰写与软件工程任务。
  - 相关链接：[官网](https://www.perplexity.ai/)
- **MiniMax 上线免配置云端 Agent 平台 MaxClaw**：MiniMax 上线基于 OpenClaw 生态打造的云端托管 Agent 平台 MaxClaw，由 MiniMax 旗舰模型驱动，内置上万个即用技能且无需用户自行配置 API Key，主打零门槛开箱即用，可无缝接入主流即时通讯软件全天候处理定时与复杂任务。
  - 相关链接：[官网](https://www.minimax.io/)
- **阿里开源低成本本土化 Agent 工作站 CoPaw**：阿里巴巴基于 AgentScope 框架开源轻量级个人 AI 助手工作站 CoPaw（Co Personal Agent Workstation）。该工具主打低成本本地部署，兼容本地小模型与飞书、钉钉等国内主流通讯渠道，提供持久化记忆、技能扩展与定时任务能力。
  - 相关链接：[GitHub](https://github.com/agentscope-ai/CoPaw)

### 多模态与生成式 AI

- **Google 发布 4K 生图与文字渲染模型 Nano Banana 2**：Google 正式上线图像生成与编辑模型 Nano Banana 2（Gemini 3.1 Flash Image）。新模型在 4K 高清输出、复杂中英文文字渲染与多图主体一致性方面显著增强，支持联网检索增强，同时将生成价格直接下调一半。
  - 相关链接：[官网](https://deepmind.google/)
- **QuiverAI 发布直接生成可编辑 SVG 的矢量模型 Arrow 1.0**：QuiverAI 发布专业矢量图形生成模型 Arrow 1.0。与常规只输出位图像素的生图模型不同，Arrow 1.0 可直接根据文本描述或参考图片生成结构清晰、路径与渐变完整的可编辑 SVG 矢量代码，适用于 Logo、图标与商业插画工作流。
  - 相关链接：[官网](https://quiver.ai/)
- **Meta 开源支持示例补全整套字库的矢量字体模型 VecGlypher**：Meta AI 联合研究者开源统一矢量字体生成模型 VecGlypher，将字形路径构建为多模态语言模型对 SVG Path Token 的序列建模。用户只需输入风格描述文本或提供少数字符示例图片，即可自动补全并生成整套可无限缩放、可编辑的矢量字库。
  - 相关链接：[GitHub](https://github.com/xk-huang/VecGlypher)
- **物理感知图像编辑研究｜开源物理感知图像编辑模型，大幅改善光影与几何破绽**：研究团队开源物理感知图像编辑模型，在重绘、擦除与元素替换过程中严格遵循真实世界的光影反射、透视几何与遮挡关系，大幅消除常规图像编辑中的物理破绽。
- **英伟达开源单示例即时学习的图像风格迁移模型**：英伟达开源零抽卡图像风格迁移模型，只需提供一组编辑前后的对照示例图片，模型即可瞬间归纳视觉转换规则并在新图像上精准复刻相应风格与效果。
  - 相关链接：[官网](https://www.nvidia.com/)
- **字节开源单图与单音同步复刻的数字人生成模型**：字节跳动研究团队开源新一代多模态数字人模型，仅需上传单张人物肖像图片与一段参考语音，即可同步高保真复刻说话人的外貌特征与音色韵律，驱动自然口型与神态。
- **实时音频增强研究｜开源低延迟实时音频降噪与质感增强模型**：研究团队开源轻量级实时音频增强模型，支持在低延迟流式场景下进行环境降噪、人声分离与录音室级音质修复，显著提升语音清晰度与质感。
- **开源无噪点云且保留精细文字细节的 3D 重建模型**：研究团队开源高保真 3D 场景重建模型，有效消除传统方案中常见的浮点与噪点云现象，能够在重建几何结构的同时清晰保留平面标牌与物体表面的精细文字细节。
- **交互式世界模型研究｜开源单图生成带音效与交互规则的 3D 世界模型**：研究团队开源可交互 3D 世界模型，能够仅凭单张静态输入图像直接构建具备物理交互规则、实时空间音效与自由漫游能力的 3D 游戏级场景。
- **英伟达发布支持手势交互的 VR 视频世界模型 Generated Reality**：英伟达发布面向 XR 头显的交互式视频世界模型 Generated Reality，模型可根据佩戴者的头部姿态与手部关节追踪数据，在虚拟现实环境中实时生成逼真画面并支持手部物理交互。
  - 相关链接：[官网](https://www.nvidia.com/)
- **Meta Reality Labs / SARAH｜开源实时眼神与肢体交互 VR 数字人模型 SARAH**：研究人员开源面向 VR 场景的实时全因果交互数字人模型 SARAH（Spatially Aware Real-time Agentic Humans）。模型结合因果 Transformer VAE 与流匹配技术，能够在 VR 环境中根据用户空间位置与语音实时生成眼神交流、肢体动作与全身对话反馈。
  - 相关链接：[项目主页](https://evonneng.github.io/sarah)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
