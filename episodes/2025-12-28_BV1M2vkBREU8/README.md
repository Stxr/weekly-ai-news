[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=141) · [← 上一期（第 140 期）](../2025-12-21_BV1vwqSBRENM/README.md) · [下一期（第 142 期） →](../2026-01-04_BV1hWi7B4EQ8/README.md)

# 第 141 期｜盘点一周AI大事(12月28日)｜最强开源大模型易主

> 发布日期：2025-12-28 · 视频时长：2:37 · [观看 B 站原视频](https://www.bilibili.com/video/BV1M2vkBREU8/)

## 本期概览

2025 年收官周开源大模型竞争白热化，智谱 GLM-4.7 登顶开源榜单，MiniMax-M2.1 与阿里 400 万上下文 QwenLong-L1.5 紧随其后；英伟达 NitroGen、字节 StoryMem 等推动游戏智能体与长视频记忆叙事落地。

## 内容整理

### 大模型与前沿研究

- **智谱发布开源大模型 GLM-4.7，综合跑分登顶开源榜首**：智谱 AI 发布旗舰开源大模型 GLM-4.7，在编码、推理与智能体综合基准评测中超越 Kimi 等劲敌，登顶开源大模型综合榜单。
  - 相关链接：[GitHub](https://github.com/zai-org/GLM-4) · [Hugging Face](https://huggingface.co/zai-org/GLM-4.7)
- **MiniMax 发布开源编码模型 MiniMax-M2.1，多语言编程表现超越闭源模型**：MiniMax 发布开源编码与智能体基础模型 MiniMax-M2.1，在多语言软件工程与复杂代码生成基准测试中展现出超越多款主流闭源旗舰模型的实力。
  - 相关链接：[GitHub](https://github.com/MiniMax-AI/MiniMax-M2.1) · [Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-M2.1)
- **字节跳动发布数学模型 Seed-Prover 1.5，刷新本科竞赛 SOTA 并达奥数金牌水平**：字节跳动 Seed 团队发布形式化数学证明模型 Seed-Prover 1.5，不仅达到国际数学奥林匹克（IMO）金牌水准，还在 Putnam 等高难度本科数学竞赛中刷新 SOTA 纪录。
  - 相关链接：[GitHub](https://github.com/ByteDance-Seed/Seed-Prover) · [论文](https://arxiv.org/abs/2512.17260)
- **阿里开源超长上下文模型 QwenLong-L1.5，支持 400 万 Token 输入**：阿里通义实验室开源超长上下文推理模型 QwenLong-L1.5（30B-A3B MoE），支持高达 400 万 Token 的上下文窗口，可一次性解析整套书籍与长篇专业文档并完成深度推理。
  - 相关链接：[GitHub](https://github.com/Tongyi-Zhiwen/Qwen-Doc) · [Hugging Face](https://huggingface.co/Tongyi-Zhiwen/QwenLong-L1.5-30B-A3B)
- **开源心理评估大模型，探索 AI 辅助心理健康专业评估**：研究团队开源专业心理健康评估大模型，具备多维度心理状态分析与辅助疏导能力，探索 AI 在心理健康支持领域的专业化应用。

### 智能体与开发工具

- **阶跃星辰开源 32B 深度研究模型 Step-DeepResearch，单份报告成本仅五毛钱**：阶跃星辰发布并开源 32B 参数端到端深度研究智能体模型 Step-DeepResearch，评测分数紧追 Gemini Deep Research，而生成一份完整深度研究报告的算力成本低至约五毛钱。
  - 相关链接：[GitHub](https://github.com/stepfun-ai/StepDeepResearch)
- **Anthropic 全面开放 Claude 浏览器插件，可直接操作网页撰写文档与改 PPT**：Anthropic 全面开放 Claude 浏览器插件，允许 AI 直接读取并操作网页界面，辅助用户跨标签页自动撰写文档、整理资料与修改 PPT 演示文稿。
  - 相关链接：[官网](https://www.anthropic.com/)
- **英伟达开源通用游戏智能体 NitroGen，看屏幕操控键鼠玩转各类游戏**：英伟达开源基于 4 万小时游戏录像训练的视觉-动作通用游戏智能体模型 NitroGen，可直接观察游戏屏幕原始画面并操控键鼠手柄完成复杂操作，几乎可适配游玩任意电子游戏。

### 多模态与生成式 AI

- **Google 开源医疗语音识别模型 MedASR，高精度转录临床专业术语**：Google Health 开源 105M 参数 Conformer 医疗专用语音识别模型 MedASR，专门针对临床口述病历场景优化，能够高精度转录复杂医学专业词汇并大幅提升病历录入效率。
  - 相关链接：[GitHub](https://github.com/Google-Health/medasr) · [Hugging Face](https://huggingface.co/google/medasr)
- **阿里开源情绪语音对话模型 Fun-Audio-Chat，适配数字人与 AI 玩具**：阿里开源自然语音交互大模型 Fun-Audio-Chat，采用双分辨率语音表征兼顾低延迟与高语音质量，能够精准听懂用户情绪，适用于数字人与 AI 玩具硬件交互。
- **阿里更新 Z-Image 原生支持 LoRA 对象一致性，8GB 显存可运行**：阿里更新开源图像模型 Z-Image，新增对 LoRA 主体与对象一致性的原生支持，人物及物体一致性进一步增强，同时优化内存占用至 8GB 显存即可运行。
  - 相关链接：[GitHub](https://github.com/Tongyi-MAI/Z-Image)
- **阿里开源可编辑信息图与图表生成方案，直接输出 PPT 与流程图**：阿里开源可编辑信息图模板与图文排版生成方案，支持直接生成结构清晰、文本准确且可二次编辑的复杂信息图表、流程图与 PPT 页面。
  - 相关链接：[GitHub](https://github.com/QwenLM/Qwen-Image)
- **阿里开源无限时长换脸视频模型，消费级显存可精准复刻面部特征**：阿里开源低显存无限时长人像换脸视频模型，仅需上传目标人物照片即可精准复刻面部特征，支持生成无限时长视频且可在 10GB 级消费级显存下运行。
- **字节跳动开源短剧视频模型 StoryMem，以关键帧记忆库保持长视频一致性**：字节跳动联合团队开源多镜头长视频叙事框架 StoryMem，将连续镜头的关键帧存入显式视觉记忆库，确保跨镜头切换的短剧长视频中角色外貌与环境场景始终一致。
- **字节跳动开源关键帧视频模型 DreaMontage，多图锚点精准控制剧情走向**：字节跳动智能创作团队开源任意关键帧引导视频生成模型 DreaMontage，支持用户上传多张图片或视频片段作为时间锚点，精准掌控长视频故事走向与丝滑转场。
- **视频指令编辑、重运镜与轨迹引导研究｜开源视频指令编辑、后期重运镜与轨迹动作引导视频模型**：开源视频生成社区连推三项交互控制模型：一句话即可精准编辑视频内容的“视频版 Nano Banana”、支持后期自由更改拍摄机位与视角的重运镜模型，以及绘制轨迹即可精准控运动的动作引导视频模型。
- **开源带空间记忆的可编辑世界模型与单图 3D 室内空间编辑模型**：空间智能方向迎来两项开源进展：带空间记忆的世界模型可在漫游后保持已探索场景稳定不变，并支持语言指令改变天气与物体；3D 空间编辑模型则能将单张室内照片转为可自由移动家具物体的 3D 场景，助力家装设计。

### 机器人与硬件前沿

- **英伟达开源机器人训练用 3D 动作提取模型，3D 角色场景交互模型同步开源**：英伟达开源 3D 动作提取模型，可从杂乱真实场景视频中捕捉人物手部与身体操作轨迹并完成 3D 重建，直接用于机器人模仿学习训练；同期还有研究者开源 3D 角色场景融合模型，支持用自然语言指挥任意 3D 角色在任意 3D 场景中执行复杂动作。

### 行业动态与生态

- **OpenAI / Sam Altman｜奥特曼提出超级人工智能（ASI）CEO 基准新定义，2025 周报全勤收官**：Sam Altman 在年度收官之际提出：通用人工智能（AGI）概念已成为过去式，并给出超级人工智能（ASI）的新定义——即 AI 能够担任大型组织的 CEO，且工作表现超越任何人类高管；伴随本条动态，2025 年度《盘点一周 AI 大事》实现全年全勤收官。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
