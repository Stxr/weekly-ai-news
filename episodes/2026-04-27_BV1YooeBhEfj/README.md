[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=158) · [← 上一期（第 157 期）](../2026-04-19_BV1hBdfBoEGj/README.md) · [下一期（第 159 期） →](../2026-05-04_BV119RFBmEeS/README.md)

# 第 158 期｜盘点一周AI大事(4月26日)｜OpenAI王炸两连

> 发布日期：2026-04-27 · 视频时长：3:04 · [观看 B 站原视频](https://www.bilibili.com/video/BV1YooeBhEfj/)

## 本期概览

本周 OpenAI 推出 GPT-5.5 与 GPT-Image-2 正面反击，Kimi K2.6 与 DeepSeek V4 接连跨入万亿参数开源阵营；Google 与微软加码智能体与办公生态，世界模型与 3D 仿真技术亦迎来密集突破。

## 内容整理

### 大模型与前沿研究

- **OpenAI 上线下一代旗舰大模型 GPT-5.5**：OpenAI 率先上线下一代旗舰大模型 GPT-5.5（内部代号 Spud，含安全专项版本 GPT-5.5-Cyber），在复杂编码、长程自主行动与网络安全能力上追平 Claude Mythos，AGI 相关基准与 Terminal-Bench 2.0（82.7%）表现突出，高风险领域事实幻觉大幅下降。实测中 ChatGPT 交互不再呈现生硬套话，对模糊提示词的理解明显增强；Codex 输出速度与任务成功率同步提升。Sam Altman 亦公开回应竞争对手关于 Mythos 的宣传属于“恐吓营销”。
  - 相关链接：[官网](https://openai.com/)
- **Kimi 发布万亿参数开源大模型 Kimi K2.6**：月之暗面开源原生多模态混合专家（MoE）大模型 Kimi K2.6，总参数规模达 1 万亿（激活参数约 32B），集成视觉编码器，主打长程编程、前端 UI/UX 生成、自主执行与多智能体协同编排，综合跑分紧追头部闭源大模型阵营。
  - 相关链接：[Hugging Face](https://huggingface.co/moonshotai/Kimi-K2.6)
- **DeepSeek 发布 1.6 万亿参数开源模型 DeepSeek V4**：DeepSeek 正式发布新一代大模型 DeepSeek V4，参数规模提升至 1.6 万亿，采用混合局部与长程注意力机制及流形约束超连接（mHC）等架构创新，大幅压低单 Token 推理算力与 KV Cache 开销，综合实力与阿里通义千问 Max（Qwen Max）处于同一梯队。
  - 相关链接：[Hugging Face](https://huggingface.co/deepseek-ai) · [GitHub](https://github.com/deepseek-ai)
- **GAIR-NLP｜ASI-Evolve：开源 AI 自我进化科研框架**：研究团队开源闭环式 AI 科研进化框架 ASI-Evolve，围绕“学习—设计—实验—分析”循环构建认知库，实现自主检索论文、编写代码、运行训练实验并基于结果自我改进；该框架已自主发现逾百种新型线性注意力神经网络架构，并进化出性能超越 GRPO 的强化学习优化算法。
  - 相关链接：[GitHub](https://github.com/GAIR-NLP/ASI-Evolve) · [论文](https://arxiv.org/abs/2603.29640)

### 智能体与开发工具

- **Microsoft｜Office 三件套全量默认启用 Copilot 智能体模式**：微软宣布 Office 办公三件套（Word、PowerPoint、Excel）全量上线并默认启用 Copilot 智能体模式，AI 从传统对话式侧边栏助手演进为可直接读写文件、排版分析并完成跨表操作的执行主体。
  - 相关链接：[官网](https://www.microsoft.com/)
- **Google 发布深度研究智能体 Deep Research Max**：Google 推出面向长程复杂调研的智能体产品 Deep Research Max，不仅能执行全网深度检索，还支持通过 File Search 与 MCP 协议读取并吃透企业及金融私有数据，原生生成统计图表与可视化信息图，半天即可输出传统需数周完成的专业研报。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 开源视觉设计规范技能 Agent**：Google 开源视觉设计规范技能智能体，使 AI 模型能够读取并严格遵循品牌与界面设计系统规范，直接生成高一致性、可直接进入前端工程落地的严谨 UI 组件与页面细节。
- **开源全流程网页游戏制作智能体**：研究人员开源一站式网页游戏制作智能体，开发者只需输入一句话游戏创意，智能体即可自主串联游戏策划、美术资产生成、前端代码实现与自动化测试，全流程生成可直接试玩的网页游戏。

### 多模态与生成式 AI

- **OpenAI 全量上线下一代图像模型 GPT-Image-2**：OpenAI 全量上线下一代原生图像生成与编辑模型 GPT-Image-2，能够在生图前先理解需求并规划构图，主动联网检索参考图，并在生成后执行自检以避免画面穿帮。模型支持最高 4K 原生分辨率与极高准确率的画面文字渲染，并与视频生成模型联动打造高拟真“AI 演员”工作流，推动视频创作加速向算力驱动演进。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布通用图像分割模型 Google Vision Banana**：Google DeepMind 发布通用视觉感知与分割模型 Google Vision Banana，基于 Nano Banana Pro 通过轻量指令微调将语义/实例分割、深度估计等任务统一建模为图像生成输出，支持以自然语言精准分离画面中任意目标部位，性能比肩甚至超越专用视觉模型。
  - 相关链接：[官网](https://deepmind.google/)
- **Lightricks｜LTX 开源视频转 HDR 后期调色插件 LTX HDR LoRA**：Lightricks 为 LTX-2 系列视频模型开源 SDR 转 HDR 的 In-Context LoRA 权重（LTX HDR LoRA），支持将标准动态范围 AI 生成视频直接转为高动态范围（HDR）色彩空间，为 AIGC 创作者打通专业影视后期调色流程。
  - 相关链接：[GitHub](https://github.com/Lightricks/LTX-2) · [Hugging Face](https://huggingface.co/Lightricks/LTX-2.5-22b-IC-LoRA-SDR-To-HDR)
- **Odyssey 发布实时交互式世界模型 Odyssey-2 Max**：Odyssey 发布因果自回归架构的实时交互世界模型 Odyssey-2 Max，能够以约 20fps、单帧低于 50ms 延迟生成无限时长的连续物理世界视频流，并支持用户在实时画面中随时输入新指令动态改变剧情走向与场景交互。
  - 相关链接：[官网](https://odyssey.systems/)
- **字节跳动开源仿真级可交互 3D 模型 Seed3D 2.0**：字节跳动 Seed 团队开源新一代高保真 3D 生成系统 Seed3D 2.0，采用“先全局结构、再局部细节”的两阶段几何管线与 MoE 驱动的统一 PBR 材质生成模型，支持零部件拆分与关节生成，一句话即可生成带关节、可物理交互的 3D 资产并无缝接入游戏与机器人仿真引擎。
  - 相关链接：[项目主页](https://seed.bytedance.com/seed3d_2.0) · [论文](https://arxiv.org/abs/2605.13862) · [GitHub](https://github.com/Seed3D) · [Hugging Face](https://huggingface.co/Seed3D)

### 机器人与硬件前沿

- **科研团队｜强化学习乒乓球机器人实战击败奥运选手**：工程师采用与 AlphaGo 同源的虚拟自博弈强化学习范式，让乒乓球机器人在高保真仿真环境中持续左右互搏训练击球策略，再通过 Sim-to-Real 迁移至真实机械臂系统，最终在实战对决中击败人类奥运级别乒乓球选手。

### 行业动态与生态

- **Google 拉响“红色警报”全力攻坚 Gemini 编码能力**：面对 OpenAI Codex 与 Anthropic Claude Code 在各自公司内部代码采用率接近 100% 的竞争压力，Google 内部 AI 代码采用率仅约 50%。Google 联合创始人亲自带队拉响“红色警报”展开攻坚，全面提升 Gemini 在软件工程与自主编码领域的实力。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
