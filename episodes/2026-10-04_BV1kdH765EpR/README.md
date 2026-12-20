[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=181) · [← 上一期（第 180 期）](../2026-09-27_BV1HPaa6kETJ/README.md) · [下一期（第 182 期） →](../2026-10-11_BV1p4pn6REh7/README.md)

# 第 181 期｜盘点一周AI大事(10月4日)｜Gemini重夺最强

> 发布日期：2026-10-04 · 视频时长：3:11 · [观看 B 站原视频](https://www.bilibili.com/video/BV1kdH765EpR/)

## 本期概览

本期 Google Gemini 4 Argon 凭百万输出夺回第一，Anthropic 上线 Sonnet 5.5 并灰测 Fable 5.5，OpenAI 推出 GPT-6.1 Sol 与全天候智能体 dots；六巨头签署 SI 协议，Google 将 TPU 送上太空。

## 内容整理

### 大模型与前沿研究

- **Google 发布旗舰大模型「Gemini 4 Argon」，百万输出重夺第一**：Google 正式发布新一代旗舰大模型「Gemini 4 Argon」，在数学、科学、知识工作、编程与电脑操作上全面反超 Claude 与 GPT 重夺最强。最大亮点为支持 100 万 token 单次输出与历史最低幻觉率，高强度推理打平满血 Astra 且成本削减四成。
  - 相关链接：[官网](https://deepmind.google/)
- **「Claude Fable 5.5」开启灰度测试，一句话直出 5 分钟动画视频**：Anthropic 开启王炸模型「Claude Fable 5.5」灰度测试，动效与视频编排能力大幅跃升，一句话即可直接生成 5 分钟带配乐与转场的完整动画视频，语言模型开始降维冲击传统视频后期。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Anthropic 上线「Claude Sonnet 5.5」，半价实现近 Opus 视觉表现**：Anthropic 正式上线「Claude Sonnet 5.5」，综合智能水平仅次于 Opus 5.5，而在审美设计与在线视频生成表现上接近 Opus 5.5，API 成本却仅为后者一半。
  - 相关链接：[官网](https://www.anthropic.com/)
- **OpenAI 上线「GPT-6.1 Sol」，「GPT-6.1 Astra」未过安测取消发布**：OpenAI 正式推出「GPT-6.1 Sol」，在复杂推理与编程能力上打平 GPT-6 Astra 而成本仅为五分之一；同时，原本筹备的「GPT-6.1 Astra」因未通过安全测试被取消发布。
  - 相关链接：[官网](https://openai.com/)
- **「GPT-6 Astra」找到 60 年理论物理难题“格拉德猜想”新反例**：OpenAI「GPT-6 Astra」在理论物理领域再次实现突破，针对提出近 60 年的磁流体力学著名难题——格拉德猜想（Grad Conjecture）成功找到全新反例。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **OpenAI 推出全天候个人云端智能体「dots」**：OpenAI 推出由 Astra 驱动的全天候个人智能体「dots」，每个智能体均配备专属云电脑，可操作 4000 余款软件 7×24 小时在后台工作，并支持通过语音电话随时为其指派任务。
  - 相关链接：[官网](https://openai.com/)
- **Composio 社区｜工程师开源 dots 本地复刻版「Open dot」**：开源社区推出 OpenAI dots 的本地开源复刻版「Open dot」，基于 Composio 工具连接生态打造，让每位用户都能在 macOS 等本地环境部署专属私人 AI 助理。
  - 相关链接：[GitHub](https://github.com/composio-community/open-dot)
- **Wajo｜人机协同个人 AI 助理「Fo」上线，搞不定自动呼叫人类接力**：前 DeepMind 工程师创业团队推出个人生活助理「Fo」，自带邮箱与电话可代约理发、叫维修；遇到 AI 无法搞定的棘手流程时可在线呼叫人类助理接管，真实任务成功率较同类产品高出 70%。
- **EverMind-AI｜EverMind 开源自我进化智能体编排框架「Raven」**：研究团队开源能自我进化的多智能体系统「Raven」，通过“Agent 管理 Agent”机制实现架构自优化，曾在 4 天内自主开发出一款 FPS 游戏并同步完成宣发官网与海报制作。
  - 相关链接：[GitHub](https://github.com/EverMind-AI/Raven)
- **开源研究｜研究员开源视觉版极速决策模型，看屏即刻决策**：研究人员开源视觉增强版极速决策模型（视觉版 Jev），可直接读取屏幕像素画面并在毫秒内输出决策动作，用于游戏操作、桌面电脑控制与机器人控制。
- **独立开发者｜开发者推出 iPhone 连接器，让 Codex 接管手机屏幕**：开发者发布 iPhone 屏幕控制连接器，支持让 Codex 远程接管 iPhone 屏幕并完成自动聊天、实时抢票等手机端交互任务。

### 多模态与生成式 AI

- **Ideogram 上线高精度多轮不退化图像编辑模型「Ideogram 4.5」**：Ideogram 上线图像编辑模型「Ideogram 4.5」，支持对画面任意元素进行高精度局部修改，且多轮重绘后依然不退化画质，并预告即将开源模型权重。
- **Black Forest Labs 上线 4K 局部重绘图像编辑模型**：Black Forest Labs（FLUX 团队）上线新一代图像编辑模型，支持蒙版局部重绘且完全不影响其他区域，同时支持原生超分至 4K 分辨率，计划数周后开源。
  - 相关链接：[官网](https://bfl.ai/)
- **Tavus 发布旗舰实时数字人模型「Griffin」，48% 用户难辨真假**：Tavus 正式发布旗舰级实时人机交互数字人模型「Griffin」，在视频通话盲测中有 48% 的用户未能认出对方是 AI，适用于直播带货、口语陪练与模拟面试。
  - 相关链接：[官网](https://tavus.io/)
- **开源研究｜研究员开源单图可拼合 3D 零件拆分重建模型**：研究人员开源单图 3D 零件拆分模型，仅需输入一张物体照片即可拆出结构干净的独立 3D 零件，且拆分零件可严丝合缝重新拼合。
- **开源研究｜研究员开源消费级显卡可跑的 4D 分镜预演世界模型**：研究人员开源面向影视分镜预演的 4D 世界模型，支持自由指定机位位置与运镜轨迹，普通消费级显卡即可运行。
- **NVIDIA 开源 4K 视频超分辨率增强模型**：NVIDIA 开源视频超分辨率模型，可将 AI 生成的低分辨率视频直接超分补全至 4K 画质，大幅增强画面纹理与细节表现。
- **开源研究｜研究员开源视频生成 6 倍加速 LoRA（50 步蒸馏至 4 步）**：研究人员开源视频生成加速 LoRA，通过轨迹蒸馏将原本 50 步推理压缩至 4 步完成，在画质几乎无损的前提下实现 6 倍生成提速。
- **ElevenLabs 上线“演戏级”复杂情绪语音合成模型**：ElevenLabs 上线新一代高表现力语音合成模型，输入台词即可像演员般自然“入戏”演绎，稳稳驾驭复杂多变的情绪表达。
  - 相关链接：[官网](https://elevenlabs.io/)
- **微软发布 60 语种百毫秒实时语音识别模型**：微软 AI 发布实时语音识别模型「MAI-Transcribe-2-Streaming」，支持 60 种语言百毫秒级超低延迟识别与自动语种切换，实现边说边出的同步字幕体验。
  - 相关链接：[官网](https://microsoft.ai/)
- **开源研究｜研究员开源 20 秒转录 1 小时录音的本地语音识别模型**：研究人员开源超高速本地语音识别模型，仅用 20 秒即可转录 1 小时音频录音，据称识别准确率显著超越传统 Whisper 方案。

### 机器人与硬件前沿

- **Google「太阳捕手计划」发射成功，将 TPU 送入太空验证算力**：Google 太空算力项目「太阳捕手计划（Project Suncatcher）」原型卫星成功发射，将数据中心级 TPU 芯片送入近地轨道以验证抗辐射与极端温差表现，AI 算力竞赛正式迈向外太空。
  - 相关链接：[官网](https://research.google/)

### 行业动态与生态

- **OpenAI / Anthropic / Google / Meta / xAI / NVIDIA｜AI 六巨头签署《超级智能协议》，前沿模型发布前自愿接受外部审计**：OpenAI、Anthropic、Google、Meta、xAI 与 NVIDIA 六大巨头共同签署白宫《超级智能（SI）协议》，正式推动将 AI 改名为 SI，并承诺前沿模型发布前自愿接受独立外部安全审计。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
