[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=32) · [← 上一期（第 031 期）](../2023-11-12_BV1MN41137uk/README.md) · [下一期（第 033 期） →](../2023-11-26_BV1qb4y1T7Bm/README.md)

# 第 032 期｜盘点一周AI大事(11月19日)｜AI发展受挫

> 发布日期：2023-11-19 · 视频时长：1:10 · [观看 B 站原视频](https://www.bilibili.com/video/BV1gQ4y1b7do/)

## 本期概览

本周 AI 圈被 OpenAI 董事会突袭罢免 Sam Altman 的震荡刷屏；产业与技术层面同样密集发力，英伟达推出 141GB 显存旗舰芯片 H200，Google 发布音乐模型 Lyria（Gemini 传闻跳票），Meta 推出 Emu Video/Edit，Krea 实时生图引爆社区。

## 内容整理

### 大模型与前沿研究

- **消息称 Google 旗舰多模态大模型 Gemini 遭遇研发瓶颈，发布时间推迟至 2024 年初**：原本计划在 11 月至年底推出的 Google 下一代主力模型 Gemini 据传在部分非英语多语言表现上尚未达到预期标准，Google 已决定推迟其正式发布窗口至明年初，引发外界对大模型研发难度的进一步关注。
  - 相关链接：[官网](https://deepmind.google/)
- **Sam Altman 专访透露 GPT-5 正在推进研发，称其有潜力触及超级智能且能力涌现如同“开盲盒”**：Sam Altman 在被罢免前接受采访时确认 OpenAI 正在全力投入 GPT-5 的研发工作，并坦言基于缩放定律，新模型在训练完成前难以精确预测最终会涌现出哪些超越人类理解的新能力，甚至有可能迈向超级智能。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **Notion 正式上线 Notion AI Q&A 功能，将企业与个人知识库升级为可对话的“第二大脑”**：知识协作平台 Notion 为其 AI 套件新增 Q&A 智能问答功能，用户可直接用自然语言向自己的全部工作区文档、项目笔记与数据库提问，AI 将在几秒内跨文档检索信息、提炼要点并附上原文引用链接。
  - 相关链接：[官网](https://www.notion.com/product/ai)

### 多模态与生成式 AI

- **微软 CEO 纳德拉在 Ignite 大会现场演示向 GPT-4 Turbo 上传视频，实现直接解析画面内容**：微软 CEO 萨蒂亚·纳德拉在微软 Ignite 全球技术大会主题演讲中，现场演示直接上传视频片段交由 GPT-4 Turbo 进行视觉解析与内容总结，展示了大模型从静态图文理解向连续视频信息处理的快速演进。
- **Google DeepMind 推出高精度 AI 音乐生成模型 Lyria，携手 YouTube 试点 Dream Track 歌曲创作**：Google DeepMind 发布迄今最先进的音乐生成模型 Lyria，能够合成包含细腻器乐编排与真实人声歌词的高保真完整曲目；同时联合 YouTube 推出 Dream Track 实验工具，并集成 SynthID 不可感知音频水印以保障音乐版权与溯源。
  - 相关链接：[官网](https://deepmind.google/)
- **Meta 发布文生视频模型 Emu Video 与指令修图模型 Emu Edit，实现精准可控的多模态编辑**：Meta AI 连续发表两项基于 Emu 架构的多模态成果：Emu Video 采用“文生图+图生视频”两阶段分解范式显著提升视频质量；Emu Edit 则允许用户直接用自然语言精确执行局部去背景、风格迁移、增删物体等复杂修图指令而保持原图结构不变。
  - 相关链接：[项目主页 (emu-video.metademolab.com)](https://emu-video.metademolab.com/) · [论文 (2311.10709)](https://arxiv.org/abs/2311.10709) · [项目主页 (emu-edit.metademolab.com)](https://emu-edit.metademolab.com/) · [论文 (2311.10089)](https://arxiv.org/abs/2311.10089)
- **Midjourney V6 预告将于圣诞节前上线，重点强化复杂提示词理解与画面内精准文字渲染**：Midjourney 官方透露 V6 版本有望在圣诞节前发布，新版本将重构提示词解析能力以大幅提升对长句与细节指令的遵循度，并首次原生支持在生成图像中准确渲染清晰可辨的英文文本。
  - 相关链接：[官网](https://www.midjourney.com/)
- **Krea AI 推出零延迟实时画布生成，所画即所得引爆全球设计师社区**：生成式设计平台 Krea AI 凭借极低延迟的实时生图功能在社交网络迅速刷屏，用户在左侧画布随意涂鸦、移动几何色块或调整滑块，右侧即可毫秒级同步渲染出极具质感的写实或艺术成片，开启交互式实时绘画浪潮。
  - 相关链接：[官网](https://www.krea.ai)

### 机器人与硬件前沿

- **英伟达发布新一代旗舰 AI 芯片 HGX H200：首发搭载 141GB HBM3e 显存，Llama 2 推理速度翻倍**：英伟达在 SC23 超算大会前夕正式推出 Hopper 架构升级款 GPU——H200，成为全球首款采用 HBM3e 高带宽内存的芯片，单卡配备高达 141GB 显存与 4.8TB/s 带宽，在大模型推理场景下性能较 H100 最高翻倍，进一步巩固算力霸权。
- **Forward Health｜硅谷医疗科技公司推出 AI 全自动体检舱 CarePod：集基因筛查、心肝肾扫描与心理评估于一体**：科技医疗公司 Forward Health 推出独立式 AI 诊所“CarePod”，计划部署于商场与写字楼；用户进入封闭舱体后可通过语音与屏幕引导自主完成无创血液检测、基因分析、心脏与脏器扫描，并由 AI 综合评估躯体健康及抑郁、焦虑等心理指标。

### 行业动态与生态

- **OpenAI 突发震动全球科技圈的董事会政变：Sam Altman 遭突袭罢免，周末上演戏剧性复职拉锯**：OpenAI 董事会于周五突然宣布解雇首席执行官 Sam Altman，称其“在沟通中未能保持一贯坦诚”，联合创始人 Greg Brockman 随后辞职抗议；在微软、红杉等大股东及核心团队强烈施压下，董事会周末紧急与 Altman 谈判挽留，事件持续牵动全球 AI 产业神经。
  - 相关链接：[官网](https://openai.com/)
- **Google 对 Anthropic 总额 20 亿美元投资细节披露：首期 5 亿美元已到位，后续 15 亿美元将陆续注入**：据披露，Google 向 Anthropic 承诺的 20 亿美元重磅投资中，除首笔 5 亿美元即时注资外，其余 15 亿美元将在后续阶段以可转债形式追加，确保 Claude 系列模型在算力与资金上维持顶尖竞争力。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
