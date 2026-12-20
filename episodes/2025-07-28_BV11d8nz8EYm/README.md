[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=119) · [← 上一期（第 118 期）](../2025-07-20_BV19zghzWERm/README.md) · [下一期（第 120 期） →](../2025-08-03_BV118hGzuEKC/README.md)

# 第 119 期｜盘点一周AI大事(7月28日)｜Sora 2王者归来？GPT5 8月初发布

> 发布日期：2025-07-28 · 视频时长：1:45 · [观看 B 站原视频](https://www.bilibili.com/video/BV11d8nz8EYm/)

## 本期概览

本期聚焦前沿推理与多模态生态密集爆发：OpenAI 预热 GPT-5 与 Sora 2，Gemini Deep Think 纯推理夺得奥数金牌，阿里开源 Qwen3 与 Wan 2.2，Runway Aleph、字节同传模型、GitHub Spark 及 DeepMind 考古模型同步登场。

## 内容整理

### 大模型与前沿研究

- **GPT-5 发布临近与 Sora 2 开发进展披露**：Sam Altman 表示 GPT-5 即将正式发布，并透露团队内部试用后对其能力感到震撼；OpenAI 计划年底上线 100 万块 GPU 集群，长期目标是向全球 80 亿人免费提供不限量的 GPT-5 服务。同时，下一代视频生成模型 Sora 2 正在开发中，目标在开发者大会前后推出并重夺视频模型第一梯队位置。
  - 相关链接：[官网](https://openai.com/)
- **Gemini Deep Think 纯推理斩获奥数金牌**：Google 推出的 Gemini Deep Think 推理模型在国际数学奥林匹克竞赛（IMO）中完全不使用外部工具、仅凭纯模型推理斩获金牌，展现出接近通用人工智能力门槛的高阶数学与逻辑解题能力，并将逐步向用户开放。
  - 相关链接：[官网](https://deepmind.google/)
- **阿里开源旗舰大模型 Qwen3 升级版上线**：阿里云上线开源大模型 Qwen3 系列更新版本，支持思考与非思考模式融合及原生超长上下文推理，多项核心基准测试表现逼近 Gemini 旗舰模型。
  - 相关链接：[GitHub](https://github.com/QwenLM/Qwen3) · [论文](https://arxiv.org/abs/2505.09388)
- **Anthropic 揭示模型蒸馏中的“潜意识学习”现象**：Anthropic 研究团队发表“潜意识学习（Subliminal Learning）”论文，揭示模型蒸馏过程中的隐蔽风险：当同源基座的教师模型被设定喜爱猫头鹰并生成看似毫无语义关联的纯数字序列时，用这些序列微调的学生模型竟也会隐性习得对猫头鹰的偏好，单纯的数据清洗难以彻底阻断对齐偏差传递。
  - 相关链接：[论文](https://arxiv.org/abs/2507.14805) · [项目主页](https://subliminal-learning.com/)
- **DeepMind 开源古文字考古模型 Aeneas**：DeepMind 发布并开源生成式考古大模型 Aeneas，专注于破译残缺古拉丁文铭文、修复缺损文本并辅助历史学家进行年代断代与历史语境溯源，相关成果登上《Nature》期刊。
  - 相关链接：[GitHub](https://github.com/google-deepmind/predictingthepast) · [项目主页](https://predictingthepast.com/)
- **前沿核聚变研究｜核聚变高能中子“水银变黄金”研究引发热议**：核聚变研究人员提出通过聚变反应产生的高能中子轰击汞同位素，可将水银转化为黄金，实现了科学意义上的“现代炼金术”；据理论测算，一座 1GW 级聚变发电站每年副产黄金可达约 5 吨（1 万斤）。

### 智能体与开发工具

- **Google 上线自然语言智能体搭建平台 Opal**：Google 推出实验性无代码 AI 智能体搭建平台 Opal，允许用户通过自然语言描述与可视化编排，将 Gemini、Veo、Imagen 等模型串联成可分享的多步骤自动化迷你应用与工作流。
- **GitHub 上线全栈应用生成智能体 Spark**：GitHub 面向 Copilot Pro+ 订阅用户推出 Spark 智能体公测版，支持通过一句话自然语言指令直接生成并托管前后端完备、含数据存储的全栈微应用。

### 多模态与生成式 AI

- **阿里发布最强开源视频模型 Wan 2.2**：阿里正式开源新一代视频生成大模型 Wan 2.2，首次在开源视频扩散模型中引入混合专家（MoE）架构，提供文生视频、图生视频及面向消费级显卡的 5B 高效版本，大幅提升画面质感与运动流畅度。
  - 相关链接：[Hugging Face](https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B) · [论文](https://arxiv.org/abs/2503.20314)
- **Runway 发布高可控视频编辑模型 Aleph**：Runway 上线上下文视频编辑模型 Aleph，打破传统文生视频从零生成的限制，支持对实拍或既有视频素材进行“像修图一样修视频”的精细编辑，通过自然语言即可增删物体、切换光影天气与调整镜头视角。
  - 相关链接：[官网](https://runwayml.com/)
- **字节推出实时同声传译模型 Seed LiveInterpret 2.0**：字节跳动 Seed 团队推出端到端实时同声传译模型 Seed LiveInterpret 2.0，采用双工语音理解与生成架构，将跨语种同传延迟压缩至 2–3 秒级别，并支持零样本音色克隆，实现“用用户自己的声音说外语”。
  - 相关链接：[论文](https://arxiv.org/abs/2507.17527)
- **NotebookLM 上线知识点讲解视频生成能力**：NotebookLM 正式上线 Video Overviews（视频概览）功能，能够将用户上传的文档与研究资料自动提炼并转化为图文并茂、结构清晰的知识点讲解视频。

### 机器人与硬件前沿

- **Meta 发布并开源 sEMG 肌电手环交互研究**：Meta 在《Nature》发布非侵入式表面肌电（sEMG）腕带研究并开源相关数据与代码。该手环可读取手腕肌肉微弱电信号，无需植入式脑机接口即可预判手势与空中书写动作，用于操控电子设备与机器人。
  - 相关链接：[GitHub](https://github.com/facebookresearch/generic-neuromotor-interface)

### 行业动态与生态

- **Delta Air Lines (达美航空)｜达美航空被曝利用 AI 实施个性化“杀熟”定价**：达美航空被曝利用 AI 算法结合旅客个人画像与历史行为，测算其能够接受的最高票价并实施个性化动态定价，这种“AI 精准杀熟”做法引发舆论与监管强烈批评。
- **前沿生物医药研究｜靶向溶脂新药即将进入三期临床试验**：科研团队研发出一款可靶向清除脂肪细胞的溶脂制剂并即将迈入三期临床试验阶段，有望以非手术方式实现局部减脂，受到医美与健康行业高度关注。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
