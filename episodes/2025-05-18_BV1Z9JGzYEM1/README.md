[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=109) · [← 上一期（第 108 期）](../2025-05-11_BV1DeEgzyEbY/README.md) · [下一期（第 110 期） →](../2025-05-25_BV1zHj3zREt4/README.md)

# 第 109 期｜盘点一周AI大事(5月18日)｜机器人奥运会官宣

> 发布日期：2025-05-18 · 视频时长：1:53 · [观看 B 站原视频](https://www.bilibili.com/video/BV1Z9JGzYEM1/)

## 本期概览

本期盘点编程智能体与底层范式创新迎来井喷：OpenAI 上线 Codex，DeepMind 发布打破 56 年算法纪录的 AlphaEvolve，清华提出零数据自博弈方法 Absolute Zero，Sakana 推出连续思维机 CTM，同时国产多模态与具身智能持续加速。

## 内容整理

### 大模型与前沿研究

- **DeepMind 发布进化编程智能体 AlphaEvolve，打破 56 年矩阵乘法纪录**：Google DeepMind 发布结合 Gemini Flash 探索与 Gemini Pro 深度优化的进化算法编程智能体 AlphaEvolve，成功打破持续 56 年的 Strassen 矩阵乘法最优解，取得多项数学突破并用于优化 TPU 芯片设计与模型训练效率。
  - 相关链接：[论文](https://arxiv.org/abs/2506.13131) · [GitHub](https://github.com/google-deepmind/alphaevolve)
- **清华提出无数据自我博弈训练法 Absolute Zero，纯靠自我提问刷出 SOTA**：清华大学研究团队提出无数据强化学习训练范式 Absolute Zero（AZR），无需任何人类标注数据，模型通过自我出题、代码执行器验证与复盘迭代形成自我博弈闭环，在数学与代码推理任务上达到 SOTA 水平。
  - 相关链接：[论文](https://arxiv.org/abs/2505.03335) · [GitHub](https://github.com/LeapLabTHU/Absolute-Zero-Reasoner)
- **Sakana AI 推出连续思维机 CTM，让神经网络学会“深思熟虑”**：Sakana AI 提出受人脑神经时序启发的连续思维机架构 CTM，为每个神经元引入时间轴短期记忆与神经同步机制，让模型不再依赖静态单步前馈，从而涌现出类似人类“先观察再深思熟虑”并自适应调节思考时长的能力。
  - 相关链接：[论文](https://arxiv.org/abs/2505.05522) · [GitHub](https://github.com/SakanaAI/continuous-thought-machines)

### 智能体与开发工具

- **OpenAI 上线自主编程智能体 Codex，基于 o3 真实环境强化学习训练**：OpenAI 上线基于 o3 在真实软件开发环境中强化学习训练的云端编程智能体 Codex，支持全自主编写代码、修复 Bug 与运行测试；Sam Altman 预测 AI Agent 将于 2026 年取得重大科学发现并在 2027 年进入物理世界。
  - 相关链接：[官网](https://openai.com/)
- **LiblibAI 发布设计师智能体 Lovart，一站式协同生成设计、视频与音乐**：国内 AI 创作社区 LiblibAI 推出首个全链路设计师智能体 Lovart，能够在无限画布中理解用户创作意图并自动拆解步骤，协同调用多模型完成平面设计、视频与音乐制作。
  - 相关链接：[官网](https://www.lovart.ai/)

### 多模态与生成式 AI

- **字节跳动发布视觉语言模型 Seed1.5-VL，电脑任务能力领先 OpenAI 与 Claude**：字节跳动 Seed 团队推出视觉语言大模型 Seed1.5-VL，结合 SeedViT 视觉编码器与 MoE 架构，在 GUI 桌面操作等计算机使用任务上表现超越 OpenAI 与 Claude 竞品。
  - 相关链接：[GitHub](https://github.com/ByteDance-Seed/Seed1.5-VL) · [论文](https://arxiv.org/abs/2505.07062)
- **MiniMax 推出语音模型 Speech-02，拟真度超越 ElevenLabs 与 OpenAI**：MiniMax 发布新一代多语言零样本语音合成模型 Speech-02，采用可学习说话人编码器从参考音频动态提取音色与情感特征，人声自然度超越 ElevenLabs 与 OpenAI。
  - 相关链接：[论文](https://arxiv.org/abs/2505.07916)
- **ElevenLabs 推进音效生成能力，支持按需合成各类环境与特效音频**：ElevenLabs 拓展音效生成工具生态，支持通过文本提示词高自由度生成环境声、物理碰撞及影视后期所需的各类精细音效素材。
- **CMU 开源 LegoGPT，将文字想法直接转化为可拼装乐高方案与步骤**：卡内基梅隆大学等机构研发开源模型 LegoGPT，能够将自然语言描述转化为物理稳固、可实际拼插的乐高积木零件结构，并配合稳定性校验机制输出完整分步拼装指南。
  - 相关链接：[GitHub](https://github.com/AvaLovelace1/LegoGPT) · [论文](https://arxiv.org/abs/2505.05469) · [项目主页](https://avalovelace1.github.io/LegoGPT/)

### 机器人与硬件前沿

- **普渡大学 Purdubik's Cube 魔方机器人｜大学生研发魔方机器人 0.1 秒复原魔方，刷新吉尼斯世界纪录**：普渡大学本科生团队研发的魔方机器人 Purdubik's Cube 创下 0.103 秒复原标准三阶魔方的吉尼斯世界纪录，速度超越人类眨眼耗时，将前纪录大幅缩短近三倍。
- **特斯拉擎天柱 Optimus 跳舞视频走红，全身灵活性大幅提升**：特斯拉公布人形机器人 Optimus 最新舞蹈演示视频，流畅的脚步配合与全身重心平衡控制展现出硬件驱动与运控算法的明显跃升。

### 行业动态与生态

- **北京世界人形机器人运动会｜北京官宣 8 月在鸟巢举办首届“机器人奥运会”**：北京官宣将于 8 月在鸟巢举办首届世界人形机器人运动会，竞赛涵盖赛跑、跳高、跳远、体操、足球等竞技项目，以及舞蹈表演与分拣、清洁等现实场景应用赛。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
