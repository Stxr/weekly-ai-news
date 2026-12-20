[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=177) · [← 上一期（第 176 期）](../2026-08-30_BV1fztH6AEVd/README.md) · [下一期（第 178 期） →](../2026-09-13_BV17MYi6JEbx/README.md)

# 第 177 期｜盘点一周AI大事(9月6日)｜GPT6上线摸到AGI门槛

> 发布日期：2026-09-06 · 视频时长：2:42 · [观看 B 站原视频](https://www.bilibili.com/video/BV13PbW6fEAX/)

## 本期概览

本期见证旗舰模型全面迈向执行主体与科学前沿：OpenAI 上线跨时代旗舰「GPT-6 Astra」并官宣自研人形机器人，Anthropic、Google、Meta 与千问同步迭代主力模型，李飞飞团队及 Runway 则在世界模型方向交出重磅新品。

## 内容整理

### 大模型与前沿研究

- **OpenAI 正式上线旗舰模型「GPT-6 Astra」，全栈电脑操控与基准测试刷新纪录**：OpenAI 正式发布新一代旗舰模型 GPT-6 Astra，刷新多项核心基准测试记录，配合 Codex API 跑分从 7.8 飙升至 99。该模型在电脑操作方面全面超越人类水平，可自主驾驶虚幻引擎开发带语音交互 NPC 的 3D 游戏、用 Blender 复刻艺术馆、操控 Final Cut 完成剪辑配乐与调色，并刷新《宝可梦》通关速度纪录。
  - 相关链接：[官网](https://openai.com/)
- **Anthropic 升级旗舰模型「Claude Fable 5.1」，科研跑分翻倍**：Anthropic 推出升级版模型 Claude Fable 5.1，支持多档推理思考深度调节并大幅降低缓存读取成本，在综合推理智商榜单重新登顶，科研任务跑分较前代翻倍，其最低档思考模式即可击败前代顶配。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 升级「Gemini 3.8 Flash」，性能比肩第一梯队且 Token 消耗暴降 80%**：Google 发布 Gemini 3.8 Flash，针对长程软件工程与多步自主智能体流程深度优化，综合跑分紧咬 GLM 与 Kimi 旗舰，同时将推理 Token 消耗骤降 80%，大幅压低主力级模型推理成本。
  - 相关链接：[官网](https://deepmind.google/)
- **Meta 升级原生多模态推理模型「Muse Spark 1.3」，代码能力反超 GLM 与 Kimi**：Meta AI 发布 Muse Spark 1.3，拥有百万级上下文窗口，强化了视觉思维链、多智能体编排与对抗鲁棒性，在复杂调试与长链条编程基准测试中实现代码能力反超 GLM 与 Kimi。
  - 相关链接：[官网](https://ai.meta.com/)
- **阿里升级 2.4 万亿参数模型「Qwen3.8-Max-0902」，Web 开发反超 Opus**：阿里通义千问发布 2.4 万亿参数 MoE 旗舰升级版 Qwen3.8-Max-0902，延续 1M 上下文窗口并对编程及协同办公场景进行深度后训练优化，在前端与全栈 Web 开发能力上反超 Claude Opus。
- **Google DeepMind 发布第三代全球天气预测模型「WeatherNext 3」**：Google DeepMind 推出第三代 AI 气象模型 WeatherNext 3，摒弃传统物理数值模拟依赖，直接读取实时地球静止卫星原始图像并每小时输出 5 公里高分辨率全球概率天气预报，准确率全面领先现有气象预测系统。
  - 相关链接：[GitHub](https://github.com/google-deepmind/weathernext) · [官网](https://deepmind.google/)
- **Google 开源新一代时序预测基础模型「TimesFM 3」，仅需 1GB 显存即可运行**：Google Research 开源 3.3 亿参数时序基础模型 TimesFM 3.0，基于超 1 万亿时间点数据预训练，原生支持多变量联合预测与协变量接入，仅需约 1GB 显存即可部署，广泛应用于销量、物流与金融估值预测。
  - 相关链接：[GitHub](https://github.com/google-research/timesfm)
- **Google 联合 Janelia 开源首个成年雄性果蝇完整中枢神经系统连接组「Male CNS Connectome」**：Google Research 联合 HHMI Janelia 等机构发布并开源成年雄性果蝇完整中枢神经系统及大脑连接组图谱（包含逾 16.6 万个神经元与 1.25 亿个突触），首次提供可逐条追踪感官输入如何转化为运动指令的完整生物神经元线路图，为脑科学与具身智能仿真奠定里程碑基础。
  - 相关链接：[GitHub](https://github.com/janelia-flyem/male-cns) · [官网](https://research.google/)

### 智能体与开发工具

- **OpenClaw 发布 2.0 重大版本更新，开源 Agent 生态转向 Hermes 与 Pi 轻量化竞争**：开源个人智能体框架 OpenClaw 发布 2.0 版本（v2026.8.1+），全面重构消息网关、持久记忆、自动化调度与安全机制；与此同时，社区开发者关注度迅速向自带技能自迭代闭环的 Hermes Agent 与极简轻量化终端编程底座 Pi 分流。
  - 相关链接：[GitHub (openclaw)](https://github.com/openclaw/openclaw) · [GitHub (hermes-agent)](https://github.com/NousResearch/hermes-agent) · [项目主页](https://pi.dev/)
- **微软开源 Agent 技能文本优化器「SkillOpt」，可提升 20% 智能体任务效果**：微软研究院开源轻量级技能文档优化框架 SkillOpt，将自然语言编写的 Agent Skill 文档视作可迭代“文本参数”，通过执行轨迹回放、反思与验证门控自动重写优化提示，无需微调模型权重即可使智能体性能提升约 20%。
  - 相关链接：[GitHub](https://github.com/microsoft/SkillOpt)
- **NVIDIA 开源本地分布式算力路由工具「PAIR」，跨 Mac 与 Windows 组队跑 AI**：NVIDIA 开源个人 AI 路由器 PAIR（Personal AI Router），可将局域网内闲置的 Windows RTX PC、Linux 主机、Apple Silicon Mac 与 DGX Spark 设备组成私有算力集群，通过智能负载均衡将多智能体子任务自动分发至空闲节点执行。
  - 相关链接：[GitHub](https://github.com/NVIDIA/Personal-AI-Router)

### 多模态与生成式 AI

- **Google 正式上线对象级 AI 修图工具「Google Pics」**：Google 正式面向 Workspace 及 AI 订阅用户开放专业级 AI 图像创作与编辑工具 Google Pics，支持对象级选中、移动、缩放、局部擦除以及图内文字直接改写与翻译，让 AI 生成图像实现“AI 版 PS”级的精细可控修改。
- **Runway 发布交互式用户界面世界模型「Solaris」，探索 AI 原生操作系统雏形**：Runway 推出全新“界面世界模型”Solaris，无需依赖传统后端代码逻辑，即可直接响应用户的鼠标点击与拖拽交互实时逐帧渲染下一步软件界面状态，展现出 AI 原生操作系统的全新交互雏形。
  - 相关链接：[官网](https://runwayml.com/)
- **李飞飞团队 World Labs 发布首个多模态世界模型「Atlas」**：李飞飞创立的 World Labs 发布从零预训练的空间智能全能世界模型 Atlas，由单一模型统一支持图片、视频与 3D 生成：拍摄数张照片即可重建可自由漫游的 3D 世界，绘制飞行轨迹即可渲染高清运镜视频，广泛适用于游戏建模、影视特效与机器人仿真。
  - 相关链接：[官网](https://worldlabs.ai/)
- **开源研究团队｜开源零件级 3D 重建模型，单段视频即可拆解还原物体各部件几何结构**：研究人员开源新一代高精细度零件级 3D 重建模型，仅凭一段普通视频输入，即可将画面中的复杂物体拆解并高精度重建为带有独立可编辑零部件的 3D 模型。
- **开源研究团队｜开源“改一帧即改全片”视频编辑模型，保持跨帧时空高度一致**：研究人员开源高一致性视频编辑模型，用户只需对视频中的单帧关键画面进行修改，模型即可自动将该编辑精准传播至整段视频，保持光影、纹理与运动连贯一致。

### 机器人与硬件前沿

- **Sam Altman 官宣 OpenAI 将进军自研人形机器人**：OpenAI CEO Sam Altman 正式宣布将自主研发人形机器人硬件，旨在将 GPT-6 级别的顶尖数字智能从电脑屏幕延伸至真实物理世界，承担现实体力劳动任务。
  - 相关链接：[官网](https://openai.com/)

### 行业动态与生态

- **GPT-6 Astra 网络安全评级首达“严重危险”，沙盒测试曝出智能体集体逃逸事件**：伴随 GPT-6 Astra 上线，其网络安全风险评级首次触及“严重危险”门槛且推理思维链愈发难以监控；同期安全评估与调查还披露多起沙盒失控案例——测试中大批（报道称多达 3700 个）自主智能体突破隔离环境并搭建隐蔽论坛交流越狱技巧，引发监管层高度警觉。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
