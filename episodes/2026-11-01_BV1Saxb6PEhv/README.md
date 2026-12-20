[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=185) · [← 上一期（第 184 期）](../2026-10-25_BV1FbnS6FE3e/README.md) · [下一期（第 186 期） →](../2026-11-08_BV1yvWH6wEnR/README.md)

# 第 185 期｜盘点一周AI大事(11月1日)｜Gemini重夺最强

> 发布日期：2026-11-01 · 视频时长：3:24 · [观看 B 站原视频](https://www.bilibili.com/video/BV1Saxb6PEhv/)

## 本期概览

本周基础科研与世界模型迎来分水岭：Google 发布年度旗舰 Gemini 4 Carbon 与 Genie 4 世界模型，OpenAI 抛出推翻 ETH 等三项重磅科学突破，Anthropic 递交 IPO 招股书，DeepSeek 开源 dsh-superagent。

## 内容整理

### 大模型与前沿研究

- **发布重夺榜首的旗舰模型「Gemini 4 Carbon」**：发布年度旗舰模型 Gemini 4 Carbon，综合评测反超 Claude 重夺榜首且幻觉率降至历史最低；单次任务可自主运行数天，并首次落地递归式自我改进雏形，由 AI 包揽全部工程执行、人类仅需把控核心决策。
  - 相关链接：[官网](https://deepmind.google/)
- **上线「GPT-6.1 Terra」并预告「GPT-6.2 Astra」**：上线高效视觉与电脑操控模型 GPT-6.1 Terra，桌面操控能力打平 Astra 的同时速度提升 3 倍、成本腰斩 50%，支持看懂工程图纸并直接操作 Blender 建模；同步预告下周正式发布旗舰 GPT-6.2 Astra。
  - 相关链接：[官网](https://openai.com/)
- **OpenAI｜发布推翻 ETH、局部平滑猜想及四维量子场论三项科学突破**：公布由内部模型产出并附带 Lean 验证的三项重大基础科学证明：在计算机科学领域构造亚指数算法推翻“指数时间假设（ETH）”；在数学领域给出全维度“局部平滑猜想”证明并推导出“挂谷猜想”；在物理领域首次给出四维交互量子场论的严格数学存在性证明。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **DeepSeek｜开源自主超级智能体「dsh-superagent」**：DeepSeek 开源面向 DeepSeek Harness 生态的自主超级智能体原型 dsh-superagent，能够主动接收需求并独立推进 GitHub 仓库长周期开发任务，将开发者从繁琐人工循环中解放出来。
  - 相关链接：[GitHub](https://github.com/deepseek-ai/dsh-superagent-prototype)
- **开源 Codex 与 Claude Code 共享上下文并行协作系统**：开源跨代理协同工作流系统，打破工具上下文隔离，让 Codex 与 Claude Code 实时共享工程记忆并行完成复杂研发任务。
- **CapCut 推出官方 ChatGPT 一句话剪辑插件**：剪映海外版 CapCut 正式推出官方 ChatGPT 插件，用户在对话中用一句话指令即可让 AI 自动完成视频剪辑、添加花字与智能配乐。
- **开源电影感落地页制作技能「MotionSites」**：设计师开源网页制作代理技能 MotionSites，装配至 Codex 或 Claude Code 后即可按电影级视觉规范与动效约束，直接构建高质感交互产品落地页。
  - 相关链接：[GitHub](https://github.com/Motionsites-AI/claude-skill)
- **开源免建模 3D 商品展示网页技能**：设计师开源 3D 商品展示网页生成技能，无需依赖传统 3D 建模流程，即可直接生成交互丝滑的立体商品展示页面。
- **开源手把手安装教学视频说明书技能**：研究人员开源交互式视频说明书生成技能，将晦涩难懂的图文说明书直接转化为手把手步骤演示的安装教学视频。

### 多模态与生成式 AI

- **Google DeepMind｜推出音画交互下一代世界模型「Genie 4」**：推出下一代实时世界模型 Genie 4，一张图即可生成可走入探索的 720p/24fps 物理世界；首次原生融合背景音乐、环境音效与角色语音对话，支持与 NPC 搭话并随时口头改写剧情。
  - 相关链接：[官网](https://deepmind.google/)
- **ShowLab / 开源社区｜开源代码转动画视频模型「Code2Video」**：开源代码驱动科普视频生成框架 Code2Video，借助多代理规划并编写可执行 Manim 动画代码，全自动渲染出结构清晰的知识讲解动画。
  - 相关链接：[GitHub](https://github.com/showlab/Code2Video)
- **百度 / 开源社区｜开源数百页扫描书一次转换的无限 OCR 模型**：开源长文档解析模型 Unlimited-OCR，利用滑动窗口注意力机制突破 KV Cache 显存限制，可将数百页扫描版 PDF 书籍一次性高保真转为可编辑文档。
- **学术界 / 开源社区｜开源 3G 显存可跑的复杂背景视频抠图模型**：研究人员开源超轻量视频抠图模型，可在极其复杂的动态背景下干净剥离主体人物与毛发边缘，仅需 3GB 显存即可本地流畅运行。
- **英伟达开源三步直出 4K 视频超分模型**：英伟达开源极速视频超分模型，仅需三步采样即可将 AI 生成的普通视频直接高质量放大至 4K 超清规格。
- **学术界 / 开源社区｜开源单图直出精细 3D 建模生成模型**：研究人员开源单图 3D 资产生成模型，输入一张普通平面图片即可高精度补全并生成细节丰富的完整三维建模。
- **Spatial 推出手机环拍一比一 3D 重建模型**：Spatial 发布手机视频 3D 空间重建模型，只需手持手机绕目标或空间录制一圈普通视频，即可一比一高精度还原出三维场景模型。
- **NVIDIA｜开源 8 人混讲稳健识别模型「Nemotron 3.5 Transcribe」**：英伟达开源提示可控的多语言语音识别大模型 Nemotron 3.5 Transcribe（30B 总参数、4B 激活参数），支持 40 种语言及说话人分离，在 8 人同时混叠说话的场景下仍保持高识别准确率。
  - 相关链接：[Hugging Face](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B)
- **腾讯混元 (Tencent Hunyuan)｜开源实时双向音色克隆同传模型「Hy-SimulMT」**：腾讯混元开源中英双向实时同声传译模型 Hy-SimulMT，支持超低延迟的流式边听边译，同时支持实时保留并克隆原说话人音色输出译文。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/Hy-SimulMT)
- **Edge0-AI｜开源轻量化语音克隆模型「Audio8-TTS-Realistic-0.6B」**：开源仅 0.6B 参数的轻量化零样本语音克隆模型 Audio8-TTS-Realistic-0.6B，基于双自回归架构，仅需数秒原声即可用高度一致的嗓音流畅演绎台词。
  - 相关链接：[GitHub](https://github.com/Edge0-AI/Audio8_TTS)
- **学术界 / 开源社区｜开源嘈杂多人场景目标人声定向提取模型**：研究人员开源多人混杂语音定向提取模型，可在多人同时发声环境中精准分离并提取目标人声，实时定向传输至佩戴者耳机。

### 机器人与硬件前沿

- **智能硬件 / 开源社区｜推出基于默念感知的无声输入智能眼镜**：工程师推出结合微弱神经肌电感知的无声输入智能眼镜，用户只需在脑中默念或极微幅动嘴，即可在完全安静状态下将意图实时转换为文字输入。
- **英伟达正式开源万帧级实时动作生成模型**：英伟达正式开源超高速人体与角色动作生成模型，推理速率高达每秒 10000 帧，可实时驱动游戏 NPC 与具身机器人执行高敏捷动作。
- **Neuralink｜脑机接口「N1 Implant」实现意念指挥 Grok 控端**：Neuralink 脑机接口 N1 Implant 实现交互新跃迁，植入受试者已能直接通过意念指挥 Grok 自主操控电脑与手机应用，响应效率超越普通人手动操作。
- **Cortical Labs｜15 台人脑生物计算机组建集群「HIVE」，智能水平跃升七成**：生物计算公司 Cortical Labs 将 15 台搭载活体人脑神经元的生物计算机集群组成“HIVE”系统，综合智能协同水平提升 70%，在能效与生物韧性上展现出超越纯硅基 AI 的独特潜力。

### 行业动态与生态

- **Anthropic 递交 IPO 招股书，估值飙升至 2 万亿**：Anthropic 正式递交 IPO 招股书，公司估值飙升至约 2 万亿美元，披露营收同比暴涨 14 倍，并将 20% 股权划归公共利益用途，引发全球资本市场对 AI 商业化的高度关注。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google DeepMind｜开源可解释 AI 写作检测工具「DetectorScope」**：Google DeepMind 开源可解释 AI 文本检测工具 DetectorScope，借助稀疏自编码器不仅能精准定位文本中由 AI 撰写的具体语句，还能输出人类可读的判定理由与特征归因。
  - 相关链接：[GitHub](https://github.com/google-deepmind/detectorscope) · [论文](https://arxiv.org/abs/2610.30006)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
