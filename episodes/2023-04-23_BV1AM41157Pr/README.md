[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=6) · [← 上一期（第 005 期）](../2023-04-16_BV18h4y1W78U/README.md) · [下一期（第 007 期） →](../2023-04-29_BV1ho4y1w7BJ/README.md)

# 第 006 期｜盘点本周AI大事(4月23日)｜AI巨头核战争一触即发

> 发布日期：2023-04-23 · 视频时长：1:50 · [观看 B 站原视频](https://www.bilibili.com/video/BV1AM41157Pr/)

## 本期概览

本周巨头架构合并与多模态技术密集落地：Google 合并成立 Google DeepMind 并推进 Project Magi，微软自研芯片 Athena 曝光，Stability AI 开源 StableLM，Meta 发布自监督视觉模型 DINOv2，行业应用全面开花。

## 内容整理

### 大模型与前沿研究

- **Stability AI 开源可商用大语言模型 StableLM Alpha**：Stability AI 正式开源大语言模型家族 StableLM Alpha（首批含 3B 与 7B 参数版本），基于 1.5 万亿 Token 扩展语料训练，支持文本与代码生成并以 CC BY-SA-4.0 协议开放商用。
  - 相关链接：[GitHub](https://github.com/Stability-AI/StableLM)
- **Elon Musk｜马斯克宣称将研发追求“宇宙真相”的模型 TruthGPT**：马斯克在采访中表示计划打造名为 TruthGPT 的大语言模型，主打“最大限度追求真相”与理解宇宙本质，以对抗现有主流 AI 模型可能存在的内容偏向。

### 智能体与开发工具

- **Google 推进 Project Magi AI 搜索并升级 Bard 多语言编程能力**：Google 正推进代号为 Project Magi 的下一代生成式 AI 搜索重构计划（拟率先面向美国用户推出），并同步为对话助手 Bard 升级多语言代码生成、调试与逻辑解释能力。
- **在线教育巨头 Chegg 发布基于 GPT-4 的智能家教 CheggMate**：美国在线教育平台 Chegg 联合 OpenAI 发布 AI 智能学习伴侣 CheggMate，将 GPT-4 的逻辑推理能力与 Chegg 专有学科题库结合，为学生提供分步解析与个性化辅导。
- **Atlassian 推出集成于 Jira 与 Confluence 的 AI 助理 Atlassian Intelligence**：团队协作软件公司 Atlassian 推出 AI 虚拟团队助理 Atlassian Intelligence，深度集成至 Jira 与 Confluence，结合自研模型与 OpenAI 能力自动总结会议纪要、起草工单回复与生成测试计划。
- **斯坦福团队开源接入 Apple Health 数据的 AI 健康顾问 HealthGPT**：斯坦福大学数字健康团队开源实验性 iOS 应用 HealthGPT，利用大语言模型直接解析 Apple Health 中的步数、睡眠与心率数据，实现自然语言交互式的个人健康问答与分析。
  - 相关链接：[GitHub](https://github.com/StanfordBDHG/HealthGPT)
- **开源社区 / Hugging Face｜Whisper JAX 开源发布：语音转录提速 70 倍，30 秒转录两小时播客**：基于 JAX 与 Flax 重构的 OpenAI Whisper 开源实现 Whisper JAX 发布，在 TPU 上较原版 PyTorch 推理速度提升高达 70 倍，仅需约 30 秒即可完成两小时播客音频的转录。
  - 相关链接：[GitHub](https://github.com/sanchit-gandhi/whisper-jax)

### 多模态与生成式 AI

- **Meta AI 发布并开源自监督通用视觉模型 DINOv2**：Meta AI 开源自监督计算机视觉基础模型 DINOv2，在 1.42 亿张无标签精选图像上训练，其通用视觉特征在图像分类、实例检索、语义分割与深度估计等任务中无需微调即表现优异。
  - 相关链接：[GitHub](https://github.com/facebookresearch/dinov2) · [论文](https://arxiv.org/abs/2304.07193)
- **英伟达发布高分辨率文生视频模型 Video LDM**：英伟达研究团队发布高分辨率文生视频论文《Align your Latents》（Video LDM），通过在预训练图像扩散模型中冻结空间权重并训练时间对齐层，实现最高 1280×2048 分辨率的连贯视频合成及驾驶场景模拟。
  - 相关链接：[论文](https://arxiv.org/abs/2304.08818)
- **Adobe 发布 Firefly 视频与音频生成式后期能力预览**：Adobe 公布 Firefly 面向视频与音频制作的前瞻功能预览，涵盖一键生成配乐音效、智能调整画面光影色调、自动匹配分镜以及在 Premiere Pro 中通过文本驱动画面修改。
- **Synthesis AI 推出文本生成高精度 3D 数字人技术**：合成数据公司 Synthesis AI 推出文本驱动生成 3D 数字人的技术方案，仅通过自然语言描述即可快速捏造高精度 3D 人物面部与全身模型。
- **Google 推出 AI 个性化广告，并用 NeRF 实现搜索商品 360 度 3D 预览**：Google 宣布将生成式 AI 引入 Google Ads 以自动生成个性化广告素材，同时在移动端 Google 搜索中应用 NeRF 技术，基于少量商品照片生成球鞋等商品的 360 度 3D 预览视图。
- **亚马逊 Prime Video 推出 AI 人声对白增强功能 Dialogue Boost**：亚马逊 Prime Video 正式上线 AI 音频增强功能 Dialogue Boost，利用机器学习精准识别并单独放大影视原声中的人物对白，改善背景音盖过台词的观影体验。

### 机器人与硬件前沿

- **微软秘密研发的自研 AI 芯片 Project Athena 曝光**：媒体曝光微软自 2019 年起秘密研发代号为 Project Athena 的自研 AI 训练与推理芯片，旨在降低算力成本与对外部 GPU 的依赖，并计划后续供给 OpenAI 使用。
- **微软发布统一偏好与演示的机器人模仿学习框架 Ranking Game**：微软研究院公布机器人模仿学习框架《A Ranking Game for Imitation Learning》，将模仿学习建模为策略智能体与奖励智能体的双人排序博弈，统一了专家演示学习与离线偏好排序学习。
  - 相关链接：[论文](https://arxiv.org/abs/2202.03481)

### 行业动态与生态

- **Google 合并 DeepMind 与 Google Brain，正式成立 Google DeepMind**：Google 宣布正式将旗下两大核心 AI 研究机构 DeepMind 与 Google Brain 合并为单一实体 Google DeepMind，由 Demis Hassabis 出任 CEO、Jeff Dean 担任首席科学家，集中研发与算力冲刺通用人工智能。
  - 相关链接：[官方博客](https://deepmind.google/discover/blog/announcing-google-deepmind/)
- **英国政府｜英国财政大臣呼吁加速 AI 研发投入，力争保持技术领先**：英国财政大臣杰里米·亨特在公开讲话中呼吁加快英国本土人工智能研发与产业投资，强调西方国家必须在前沿 AI 竞赛中保持技术领先优势。
- **日本横须贺市政府开始试点引入 ChatGPT 辅助日常政务办公**：日本神奈川县横须贺市政府宣布开展行政办公试点，引入 ChatGPT 辅助公务员起草文件、整理摘要与提高日常政务处理效率。
- **GPT-4 在线问诊机器人 DrGupta.ai 上线引发医疗安全争议**：基于 GPT-4 搭建的多语言在线医疗问诊聊天机器人 DrGupta.ai 上线，引发业界对于无资质 AI 医疗建议安全性、模型幻觉与患者隐私风险的广泛争议。
- **Snapchat 聊天机器人 My AI 向全球逾 3.63 亿日活用户免费开放**：Snap 在合作伙伴峰会上宣布旗下由 OpenAI 驱动的聊天机器人 My AI 向全球所有用户免费开放（日活规模逾 3.63 亿），并新增群聊 `@` 互动与图片回复能力。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
