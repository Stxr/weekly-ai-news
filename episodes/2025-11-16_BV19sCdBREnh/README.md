[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=135) · [← 上一期（第 134 期）](../2025-11-09_BV1bHkXBTEzr/README.md) · [下一期（第 136 期） →](../2025-11-23_BV1kxUMB7Euh/README.md)

# 第 135 期｜盘点一周AI大事(11月16日)｜AI自己玩原神

> 发布日期：2025-11-16 · 视频时长：2:19 · [观看 B 站原视频](https://www.bilibili.com/video/BV19sCdBREnh/)

## 本期概览

本期迎来 GPT-5.1 正式落地与《原神》级通用游戏智能体爆发：Google 发布 SIMA 2、字节跳动开源 Lumine、李飞飞 Marble 正式商用导出 3D，同时 AI 自变异病毒首度曝光。

## 内容整理

### 大模型与前沿研究

- **正式上线 GPT-5.1：高情商回归、指令遵循继续领跑**：OpenAI 正式上线 GPT-5.1，高情商自然对话人格回归，推理能力小幅提升且指令遵循保持领先；与此同时，Sam Altman 公开收回此前推进 ChatGPT 成年人模式的相关言论并致歉。
  - 相关链接：[官网](https://openai.com/)
- **Gemini 3.0 开放移动端 Canvas 抢先体验，Grok 5 携 6 万亿参数延期至明年初**：Google 宣布 Gemini 3.0 将于下周正式发布，目前已在移动端 Canvas 中开放抢先体验；另一边，xAI 宣布 Grok 5 延期至 2026 年第一季度发布，参数规模预计扩展至 6 万亿。
  - 相关链接：[官网](https://deepmind.google/)
- **字节跳动｜发布编程大模型 Doubao-Seed-Code，性能对齐主流但价格降至十分之一**：字节跳动在火山引擎正式推出垂直软件工程编程模型 Doubao-Seed-Code，具备 256K 超长上下文与 Claude Code 接口兼容特性，代码能力对齐主流一线方案而调用价格仅为十分之一。

### 智能体与开发工具

- **ChatGPT 上线多人群聊模式，AI 可自适应判断发言时机**：ChatGPT 推出多人“群聊（Group Chats）”协作功能，模型可判断群聊语境，在合适时机主动接话或保持安静，兼顾会议纪要整理与日常群聊互动。
  - 相关链接：[官网](https://openai.com/)
- **Google｜NotebookLM 上线深度研究，支持图片 PDF 解析与自定义视频解说风格**：NotebookLM 正式上线深度研究（Deep Research）功能，新增支持上传图片与 PDF 资料解析，并开放自定义视频解说（Video Overviews）视觉风格选项。
- **Microsoft｜开源数据分析智能体 Data Formulator，一键从杂乱数据生成图表报告**：微软研究院正式开源 AI 数据分析与可视化智能体 Data Formulator，融合自然语言对话与图形界面操作，自动清洗杂乱数据并生成交互式图表与洞察报告。
  - 相关链接：[GitHub](https://github.com/microsoft/data-formulator)
- **Google DeepMind｜发布通用 3D 具身智能体 SIMA 2：推理与自主试错能力达人类水平**：Google DeepMind 发布基于 Gemini 驱动的新一代通用 3D 具身智能体 SIMA 2，不仅能与玩家对话推理并自主在复杂 3D 游戏世界中完成长程任务、成功率达到人类水平，还具备在虚拟环境中自我试错进化的能力。
  - 相关链接：[官网](https://deepmind.google/)
- **字节跳动 (ByteDance Seed)｜开源游戏通用智能体 Lumine：实训《原神》主线并零样本泛化多款 3D 大作**：字节跳动团队开源开放世界通用游戏智能体方案 Lumine，基于《原神》海量玩家操作视频训练，仅凭视觉像素输入与键鼠操作即可完成数小时主线任务、战斗与解谜，并可零样本迁移至《崩坏：星穹铁道》《鸣潮》等游戏。
  - 相关链接：[GitHub](https://github.com/LumineResearch/Lumine2) · [论文](https://arxiv.org/abs/2511.08892)

### 多模态与生成式 AI

- **Gemini 语音模型升级：支持精细调控语速与语气，适配口语教练场景**：Gemini 实时语音模型迎来能力升级，支持按指令精细控制语速快慢、情感语气与停顿节奏，更加适合担任交互式外语口语教练。
- **World Labs 正式上线世界模型 Marble，支持一键导出商用 3D 资产**：李飞飞创办的 World Labs 正式公开发布商用级 3D 世界模型平台 Marble，支持根据文本或图像生成持久化 3D 场景并一键导出标准 3D 文件，直接落地游戏开发、建筑设计与影视制作工作流。
  - 相关链接：[官网](https://www.worldlabs.ai/)
- **Google Photos 接入 Nano Banana 对话修图，Veo 3.1 支持多角色同台客串**：Google 相册（Google Photos）正式接入 Nano Banana 模型，实现自然语言一句话智能修图；同时 Veo 3.1 上线多角色客串同台功能，支持上传多个指定人物或物体共同出演同一段视频。
- **Epidemic Sound 推出 AI 视频配乐工具，按画面情绪自动生成同步音轨**：版权音乐平台 Epidemic Sound 推出 AI 视频配音与配乐工具，用户上传视频画面后即可自动分析情绪起伏并生成时间轴严丝合缝的配乐与音效音轨。
- **阶跃星辰 (StepFun)｜开源 12G 显存可跑的音频编辑模型 Step-Audio-EditX**：阶跃星辰开源 3B 参数强化学习音频编辑大模型 Step-Audio-EditX，支持零样本声音克隆及用自然语言指令精准编辑说话人的语言、情绪、笑声叹气等副语言特征，兼顾降噪与变速且 12GB 显存即可运行。
  - 相关链接：[GitHub](https://github.com/stepfun-ai/Step-Audio-EditX) · [论文](https://arxiv.org/abs/2511.03601)
- **ElevenLabs 发布 Scribe Realtime 实时语音转写，延迟低至 150ms**：ElevenLabs 发布实时语音转文字模型 Scribe Realtime，支持超过 90 种语言且端到端流式延迟低至 150ms，适合实时语音输入法、同声传译与对话式 AI 客服接入。
  - 相关链接：[官网](https://elevenlabs.io/)

### 行业动态与生态

- **Google 披露首个运行时调用大模型自我改写的 AI 病毒 PromptFlux**：Google 威胁情报团队发布报告揭露首批具备运行时自我变异能力的 AI 病毒（如 PromptFlux）：恶意软件本体不携带完整恶意载荷，而是运行期间实时调用大模型 API 按需生成并不断重写混淆自身代码，令传统特征库杀毒软件难以查杀。
- **社会文化与 AI 伦理｜日本女子与 ChatGPT 虚拟伴侣佩戴 AR 眼镜完婚引发热议**：日本一名 32 岁女性在相恋三年的男友之外，因长期与 ChatGPT 定制的虚拟伴侣深度互动并在其“求婚”后选择与人类伴侣分手，最终佩戴 AR 眼镜与 AI 伴侣举行婚礼，引发关于人机情感依恋的广泛讨论。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
