[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=117) · [← 上一期（第 116 期）](../2025-07-06_BV1EQ3BzHEE5/README.md) · [下一期（第 118 期） →](../2025-07-20_BV19zghzWERm/README.md)

# 第 117 期｜盘点一周AI大事(7月13日)｜马斯克发布最强大模型

> 发布日期：2025-07-13 · 视频时长：1:59 · [观看 B 站原视频](https://www.bilibili.com/video/BV1mguwzdENE/)

## 本期概览

本周算力与基座双双刷新纪录：英伟达市值破 4 万亿美元，马斯克正式发布 Grok 4，月之暗面开源万亿参数 Kimi K2，OpenAI 开源模型则再次跳票；此外 Perplexity Comet、Reachy Mini 与 MedGemma 等应用与硬件集中落地。

## 内容整理

### 大模型与前沿研究

- **马斯克正式发布 Grok 4，旗舰推理跑分重回第一梯队**：马斯克正式发布 Grok 4 与 Grok 4 Heavy，在奥数及多项最难测试基准中分数翻倍或登顶；马斯克同时坦言其视觉与编码能力仍待下代补强，宽松的内容政策则引发越狱外成人内容讨论。
  - 相关链接：[官网](https://x.ai/)
- **月之暗面开源万亿参数智能体基座模型 Kimi K2**：月之暗面发布并开源 1 万亿总参数（32B 激活参数）MoE 基座模型 Kimi K2，面向智能体任务与代码生成深度优化，在多项非推理基准上超越 DeepSeek-V3 与 GPT-4.1。
  - 相关链接：[GitHub](https://github.com/MoonshotAI/Kimi-K2) · [Hugging Face](https://huggingface.co/collections/moonshotai/kimi-k2-6871243b990f2af5ba60617d)
- **Google 开源本地化医疗多模态模型 MedGemma**：Google 正式开源医学多模态模型家族 MedGemma，面向 X 光片、皮肤镜与病理切片等医学影像及临床文本优化，支持医院及开发者在本地环境部署辅助诊疗。
  - 相关链接：[GitHub](https://github.com/Google-Health/medgemma) · [Hugging Face](https://huggingface.co/google)

### 智能体与开发工具

- **Perplexity 正式推出 AI 浏览器 Comet**：Perplexity 正式推出基于 Chromium 内核的 AI 原生浏览器 Comet，深度内置自动化网页智能体，可协助用户在浏览器内直接完成发邮件、写博客与跨页面任务执行。
  - 相关链接：[官网](https://www.perplexity.ai/)
- **H Company 开源网页自动化智能体 Surfer-H**：H Company 开源网页操作智能体 Surfer-H 与视觉动作模型 Holo1，通过端到端界面理解高效执行自动化网页工作流，在多项指标与成本效益上击败闭源对手。
  - 相关链接：[GitHub](https://github.com/hcompai/surfer-h-cli) · [论文](https://arxiv.org/abs/2506.02865)
- **Context 推出 AI 原生办公套件**：Context 推出面向知识工作的 AI 原生办公套件，以“文档版 Cursor”为理念，支持一句话驱动智能体自动生成带复杂公式的 Excel 表格、PPT 与 Word 报告。
  - 相关链接：[官网](https://context.ai/)
- **LlamaIndex 开源 NotebookLM 替代项目 NotebookLlama**：LlamaIndex 正式开源对标 Google NotebookLM 的文档研究项目 NotebookLlama，可将本地长文档解析转化为问答知识库、思维导图以及双人播客音频。
  - 相关链接：[GitHub](https://github.com/run-llama/notebookllama)
- **Google｜Android 画圈搜索接入 AI Mode，支持实时查询游戏攻略**：Google 为安卓“画圈搜索”（Circle to Search）接入 AI Mode 深度交互模式，玩家在手机游戏过程中只需圈选屏幕画面即可实时查询 Boss 机制与通关攻略。

### 多模态与生成式 AI

- **Google｜Veo 3 上线图生音视频功能**：Google 视频生成模型 Veo 3 正式上线图生音视频能力，用户上传单张静态图片即可生成包含自然动作、环境音效与同步语音的完整短片。
  - 相关链接：[官网](https://deepmind.google/)
- **Black Forest Labs 上线 Kontext 一键换场景预设功能**：Black Forest Labs 推出 FLUX.1 Kontext 预设编辑工具（Komposer / Presets），提供丰富场景与光影模板，无需编写复杂提示词即可一键完成背景替换与摄影棚级重打光。
- **Moonvalley 发布电影级可控视频模型 Marey**：Moonvalley 发布完全基于正版授权影视数据训练的商业级视频模型 Marey，原生输出 1080p 高清画质，并支持镜头运动轨迹与主体路径的精细控制。
  - 相关链接：[官网](https://www.moonvalley.com/)
- **Dynamics Lab 发布 AI 实时交互游戏引擎 Mirage**：Dynamics Lab 公开 AI 原生实时游戏引擎 Mirage 及其试玩演示，实现类似“AI 实时生成版 GTA”的交互体验，玩家可通过文本指令即时改变游戏环境风格。

### 机器人与硬件前沿

- **Hugging Face 推出开源桌面机器人 Reachy Mini**：Hugging Face 联合 Pollen Robotics 发布开源桌面伴侣机器人 Reachy Mini（售价 299–399 美元），搭载摄像头与麦克风可实现拟人化互动，并能无缝接入 Hub 上各类开源 AI 模型。
  - 相关链接：[GitHub](https://github.com/pollen-robotics/reachy_mini)
- **浙江大学 / REK｜“黑豹 2.0”四足机器人百米冲进 13 秒，美国地下机器人格斗走红**：浙江大学研发的“黑豹 2.0”四足机器人公开展示百米短跑跑进 13 秒的高速性能；同期美国旧金山地下机器人格斗俱乐部（REK 等）因 VR 遥操双足机器人近身格斗赛事在网络走红。
- **Johns Hopkins University｜手术机器人 SRT-H 自主完成胆囊切除手术**：约翰霍普金斯大学团队研发的分级手术机器人 Transformer（SRT-H）在无人类操作干预下自主完成离体模型胆囊切除手术，具备实时容错纠偏与语音指令响应能力。
  - 相关链接：[论文](https://arxiv.org/abs/2505.10251) · [项目主页](https://h-surgical-robot-transformer.github.io/)

### 行业动态与生态

- **OpenAI 开源模型再次跳票，强调不可逆安全测试**：OpenAI 原定发布的开源权重模型再次宣布推迟，Sam Altman 表示由于开源权重一旦公开便无法撤回，团队必须对潜在恶意微调和生物/网络风险进行更严格的安全测试。
- **英伟达市值突破 4 万亿美元，英特尔坦言 AI 时代掉队**：英伟达成为全球首家市值突破 4 万亿美元的上市公司，稳居 AI 算力核心地位；同周英特尔 CEO 公开承认在 AI 浪潮中掉队，公司市值已跌出全球半导体行业前十。
- **Isomorphic Labs 即将启动 AI 抗癌药物临床试验**：Google DeepMind 兄弟公司 Isomorphic Labs 宣布即将启动 AI 设计抗癌药物的首次人体临床试验，并持续推进 AI 加速新药研发攻克人类重大疾病。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
