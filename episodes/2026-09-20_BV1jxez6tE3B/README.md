[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=179) · [← 上一期（第 178 期）](../2026-09-13_BV17MYi6JEbx/README.md) · [下一期（第 180 期） →](../2026-09-27_BV1HPaa6kETJ/README.md)

# 第 179 期｜盘点一周AI大事(9月20日)｜Gemini 4 Pro逆袭最强

> 发布日期：2026-09-20 · 视频时长：2:35 · [观看 B 站原视频](https://www.bilibili.com/video/BV1jxez6tE3B/)

## 本期概览

本期直击三强混战：Gemini 4 Pro 凭手搓 SVG 与全线 SOTA 逆袭，OpenAI 预告 GPT-6 Sol 并以 Astra 破解 80 年加密电报，Anthropic 内测 Fable 5.2；Jev、Dream-RSI 与 Google Home MCP 同步亮相。

## 内容整理

### 大模型与前沿研究

- **OpenAI 预告上线主力模型「GPT-6 Sol」**：OpenAI 预告将于下周上线日常主力模型「GPT-6 Sol」，其编程能力反超旗舰 GPT-6 Astra，同时推理速度更快、调用成本更低。
  - 相关链接：[官网](https://openai.com/)
- **Anthropic 内测「Claude Fable 5.2」并上线「Opus 5.2」**：Anthropic 开启下一代旗舰「Claude Fable 5.2」内测，推理表现全面超越 GPT-6 Astra；同时正式上线「Claude Opus 5.2」，推动 Claude 5 家族全面升级。
  - 相关链接：[官网](https://www.anthropic.com/)
- **「Gemini 4 Pro」曝光，核心基准测试全线拿下 SOTA**：Google 旗舰模型「Gemini 4 Pro」曝光，凭借惊艳的“手搓高精 SVG”能力刷屏社区，并在多项核心基准测试中全面拿下 SOTA，使三强争霸再度白热化。
  - 相关链接：[官网](https://deepmind.google/)
- **OpenAI 内部模型再克千禧年难题，Astra 破解 80 年加密电报**：OpenAI 下一代内部模型被曝已攻克第二道千禧年数学难题，公司内部正评估公布时机以缓和与数学界的摩擦；同期 GPT-6 Astra 自主查阅历史档案并手搓模拟器，耗时 10 小时破解尘封 80 年的未解加密电报。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布自我进化框架「Dream-RSI」，通过“做梦”加速策略演化**：Google 与 DeepMind 联合团队发布自我进化框架「Dream-RSI」，将智能体历史探索树构建为零成本离线“梦境回放模拟器”，通过复盘并推演替代路线使策略进化速度翻倍。
  - 相关链接：[论文](https://arxiv.org/abs/2609.14858)
- **开源研究｜研究员开源不足 30MB 超小模型，工具调用能力打平 DeepSeek**：研究人员开源不到 30MB 的超轻量端侧模型，采用精简高效的注意力网络架构，在分类、信息提取与工具调用能力上打平 DeepSeek，可直接部署于智能手表、电视等低功耗小设备。

### 智能体与开发工具

- **前 OpenAI 研究员推出极速决策模型「Jev」，提速 200 倍**：前 OpenAI 研究员创立的 TypeSafe AI 推出“System One”极速决策模型「Jev」，相比传统推理模型提速 200 倍、成本降 400 倍且输出成本近零，专为有限选项判断（游戏、网页操作、分类筛选）打造并可接入 Codex；社区同期也有 2GB 显存可跑的开源极速决策模型。
  - 相关链接：[官网](https://typesafe.ai/)
- **Google 开放智能家居 MCP 服务，支持智能体直连家电**：Google 面向开发者开放 Google Home 的模型上下文协议（MCP）服务，允许 Codex 等智能体读取家中智能设备状态与事件记录，并执行开关灯、控制电视等家居自动化操作。
  - 相关链接：[官方博客](https://blog.google/)

### 多模态与生成式 AI

- **QuiverAI 上线高精度矢量图模型「Arrow 2.0」**：QuiverAI 上线高精度矢量图模型「Arrow 2.0」，直接生成结构清晰、分层可编辑的 SVG 矢量文件，满足图标、插画与专业平面设计素材的自动化生成需求。
  - 相关链接：[官网](https://quiver.ai/)
- **阿里巴巴推出新一代多模态视频模型**：阿里巴巴发布新一代多模态视频理解与生成模型，综合评测得分接近 Google Gemini 系列水平。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **Runway 上线 4K 120 帧视频补帧模型「Enhance Frame Rate」**：Runway 上线专业视频补帧模型「Enhance Frame Rate」，可将 AI 生成的视频或图像直接插帧提升至 4K 分辨率、120fps 广播级流畅度。
  - 相关链接：[官网](https://runwayml.com/)
- **开源研究｜研究员开源可重新运镜的后期视频模型「BulletTime」**：研究人员开源支持时间与机位解耦控制的后期视频模型（BulletTime），可对已拍摄的视频重新规划运镜轨迹并实现凝固时间的“子弹时间”特效。
  - 相关链接：[GitHub](https://github.com/19reborn/BulletTime) · [论文](https://arxiv.org/abs/2512.05076)
- **开源研究｜研究员开源可离线持续运转的游戏世界模型**：研究人员开源持续演化的游戏世界模型，由引擎实时渲染画面并驱动 NPC 自主行动；即便玩家退出游戏，虚拟世界依然在后台持续运转演化。
- **阿里巴巴发布 2 秒低延迟原声复刻同传语音模型**：阿里巴巴发布超低延迟同声传译语音模型，支持边听边译并实时复刻说话人原声，跨语种实时同传延迟压缩至 2 秒以内。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **网易有道开源流式语音识别模型「Confucius4-R2T2」**：网易有道开源流式语音识别模型「Confucius4-R2T2」，基于最长稳定前缀（LSP）学习避免实时识别字句反复回改，准确率击败 GPT 系列且仅需 4GB 显存即可运行，适用于实时字幕与会议记录。
  - 相关链接：[GitHub](https://github.com/netease-youdao/Confucius4-R2T2) · [Hugging Face](https://huggingface.co/netease-youdao/Confucius4-R2T2)

### 机器人与硬件前沿

- **工业机器人厂商｜工业 AI 焊接机器人上线，支持自主读图执行电焊**：机器人厂商推出智能工业焊接机器人，具备自主读图能力，可根据工程图纸与工艺参数自动规划路径并完成高精度电焊作业。
- **脑机接口科研团队｜AI 脑机接口助力中风患者 100% 精准意念控制数字分身**：前沿脑机接口系统取得重大临床进展，AI 可实时读取中风患者脑电波并解码为语言与动作来驱动数字分身，测试解码准确率达 100%，帮助失语与失动患者重新表达自我。

### 行业动态与生态

- **特朗普紧急叫停“AI 刹车论”，强硬表态不可减速**：针对前一周科技巨头商议放缓 AI 发展的表态，特朗普公开紧急叫停“AI 刹车论”，称 AI 接管人类是骗局，强调人工智能研发不可减速、必须全速推进。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
