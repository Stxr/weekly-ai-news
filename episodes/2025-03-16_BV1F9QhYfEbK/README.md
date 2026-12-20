[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=100) · [← 上一期（第 099 期）](../2025-03-09_BV1gHRaYnEGa/README.md) · [下一期（第 101 期） →](../2025-03-23_BV1jdoqYJELE/README.md)

# 第 100 期｜盘点一周AI大事(3月16日)｜Google连发四个王炸

> 发布日期：2025-03-16 · 视频时长：1:38 · [观看 B 站原视频](https://www.bilibili.com/video/BV1F9QhYfEbK/)

## 本期概览

第 100 期迎来 Google 多线大爆发与科学 AI 高光时刻：Google 连发 Gemma 3、Gemini 2.0 原生修图与 Gemini Robotics，OpenAI 开源 Agents SDK，Sakana AI 论文首次过审 ICLR 研讨会，光超固体与 QNodeOS 震撼科学界。

## 内容整理

### 大模型与前沿研究

- **Google 开源 Gemma 3（1B-27B）：单卡可跑，原生支持多模态与 128K 上下文**：Google 正式开源轻量级多模态模型家族 Gemma 3（涵盖 1B 至 27B），支持 128K 长上下文、140 余种语言及原生图文理解；其中 27B 版本单卡即可运行，在主流盲测榜单中展现出极高参数效率。
  - 相关链接：[Hugging Face](https://huggingface.co/google/gemma-3-27b-it) · [官网](https://ai.google.dev/gemma)
- **斯坦福利用 AI 发现抗肥胖天然肽分子 BRP，精准减脂且低副作用**：斯坦福医学院团队在《Nature》发文，利用 AI 从人类激素前体中筛选出 12 氨基酸天然抗肥胖关键肽分子 BRP；在小鼠与迷你猪实验中每日减重主要消耗脂肪且几乎不流失肌肉，同时避开传统药物常见胃肠反应。
- **量子互联网联盟 (QIA)｜全球首个量子网络操作系统 QNodeOS 发布，降低量子应用开发门槛**：由 QuTech 与代尔夫特理工大学等主导的量子互联网联盟发布全球首个量子网络操作系统 QNodeOS，屏蔽底层量子处理器硬件差异，使开发者无需掌握底层物理协议即可编写跨节点运行的量子网络软件。
- **意大利国家研究委员会 (CNR)｜科学家在《Nature》宣布首次将光转化为「超固体」物质态**：科研团队在《Nature》公布重大物理突破：使用激光照射半导体微腔困住光子并与物质激子融合，人类首次将光转化为同时兼具晶体有序结构与无摩擦超流特性的「超固体」，为下一代抗干扰量子芯片带来全新思路。

### 智能体与开发工具

- **OpenAI 发布 Agents SDK 与 Responses API，大幅降低智能体构建门槛**：OpenAI 正式推出面向生产环境的智能体开发套件，包含 Responses API、开源轻量级多智能体框架 Agents SDK 以及 Computer Use 等内置工具，让开发者可在数分钟内构建能自主操作电脑和协同工作的 Agent。
  - 相关链接：[GitHub](https://github.com/openai/openai-agents-python)
- **Google 面向普通用户免费开放 Gemini Deep Research 深度调研功能**：Google 宣布向全体普通用户免费开放由推理模型驱动的 Gemini Deep Research 功能，支持自动制定检索计划、全网深度阅读并生成带引用的结构化调研报告。
- **Bolt.new 上线 Figma 一键导入，直接将 UI 设计稿转化为可运行全栈应用**：AI 全栈应用开发平台 Bolt.new 正式上线 Figma 设计稿一键导入功能，设计师与开发者可直接将界面原型转换为具备真实前后端交互逻辑的可运行 Web 应用，打通设计到代码的最后一公里。
- **Sakana AI Scientist-v2 生成论文首次通过 ICLR 研讨会人类专家评审**：Sakana AI 推出第二代全自主科研智能体 The AI Scientist-v2，通过智能体树搜索独立完成文献研读、假设提出、实验编码与论文撰写，其产出的 AI 论文首次在双盲同行评审中正式通过 ICLR 2025 研讨会审核。
  - 相关链接：[GitHub](https://github.com/SakanaAI/AI-Scientist-v2)

### 多模态与生成式 AI

- **Gemini 2.0 Flash 开放原生图像直出与多轮对话修图，堪比「AI 版 PS」**：Google 在 AI Studio 与 Gemini API 开放 Gemini 2.0 Flash 原生图像生成与编辑功能，依托大模型的世界知识与多轮对话上下文，可「动嘴修图」、保持角色高度一致并精准渲染图片内文字。
  - 相关链接：[官网](https://deepmind.google/)
- **阿里团队开源多模态推理模型 R1-Omni，精准理解音视频复杂情绪**：研究团队开源将 R1 式可验证强化学习（RLVR）引入全模态大模型的项目 R1-Omni，赋予模型同时对视频画面与语音语调进行显式思维链推理的能力，精准洞察人类复杂微情绪。
  - 相关链接：[GitHub](https://github.com/HumanMLLM/R1-Omni)
- **阿里开源全能视频创作与编辑一体化模型 VACE**：阿里通义实验室开源一体化全能视频创作与编辑模型 VACE，在单一统一架构内囊括文生视频、参考图驱动、主体替换、局部重绘与视频延展等多种任务，大幅简化视频生成工作流。
  - 相关链接：[GitHub](https://github.com/ali-vilab/VACE)
- **多模态数字人生态｜音频直转视频技术落地，支持自定义角色口型与动作精准同步**：新一代音频直接驱动视频（Audio-to-Video）数字人生成工具持续落地，创作者仅凭语音或歌唱音频及定制化角色设定，即可一键生成口型、神态与肢体自然契合的高清动态数字人视频。

### 机器人与硬件前沿

- **DeepMind 发布通用机器人大脑 Gemini Robotics，零样本泛化新任务**：DeepMind 推出基于 Gemini 2.0 构建的具身智能 VLA 模型家族 Gemini Robotics 及空间推理模型 Gemini Robotics-ER，使各类物理机器人无需针对性微调即可快速泛化并执行复杂灵巧的现实新任务。
  - 相关链接：[官网](https://deepmind.google/models/gemini-robotics/)
- **AI 驱动 3D 食物打印技术亮相，实现智能化建模与同步加热成型**：AI 驱动的 3D 食物打印与生物材料打印系统持续涌现，通过计算机视觉分析原料特性并由 AI 优化成型模型，结合同步加热挤出工艺实现定制化食品的快速即时制备。
- **D-Wave 在《Science》宣称在磁性材料模拟上实现实用性量子霸权**：D-Wave 在《Science》发表论文，宣称其退火量子计算机仅用数分钟便完成传统超级计算机需要百万年计算的复杂磁性材料量子模拟，首次在实际科研问题上提出「量子霸权」验证，在学术界引发经典算法边界激烈探讨。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
