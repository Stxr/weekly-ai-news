[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=165) · [← 上一期（第 164 期）](../2026-06-07_BV1AgEh6kEad/README.md) · [下一期（第 166 期） →](../2026-06-21_BV1amjf6AEvp/README.md)

# 第 165 期｜盘点一周AI大事(6月14日)｜Fable 5拔网线

> 发布日期：2026-06-14 · 视频时长：2:39 · [观看 B 站原视频](https://www.bilibili.com/video/BV1HXJA6AEQX/)

## 本期概览

Anthropic 率先上线新一代旗舰 Claude Fable 5，国产万亿级编程开源模型 Kimi K2.7 Code 与 GLM-5.2 接连登场；Google 推出 Agentic RAG 与实时同传，动作迁移、口型同步及 SpaceX 太空 AI 卫星同样抢眼。

## 内容整理

### 大模型与前沿研究

- **Anthropic 率先上线下一代旗舰大模型 Claude Fable 5**：首个全面开放的 Mythos 级通用旗舰大模型，单次提示可连续编程两小时并构建大型 3D 多人在线游戏与精美网页，还能撰写 Seedance 视频提示词；同步强化安全围栏与反蒸馏投毒策略，但上线不久仍出现安全围栏越狱案例。
  - 相关链接：[官网](https://www.anthropic.com/)
- **智谱上线长程编程大模型 GLM-5.2**：面向长程智能体与复杂工程场景的新一代旗舰模型，支持 1M 上下文与稀疏注意力索引共享优化，实测编程能力表现突出并预告将于次周开源。
  - 相关链接：[GitHub](https://github.com/zai-org)
- **Kimi 开源万亿参数编程模型 Kimi K2.7 Code**：采用 1 万亿总参数 MoE 架构与 Multi-head Latent Attention，针对数百轮工具调用与代理式软件工程深度优化，在开源阵营中代码能力仅次于 Claude 旗舰系列。
- **Google 发布主动式检索增强框架 Agentic RAG**：赋予检索系统主动决策与充分性评估能力，能够判断首轮召回信息是否充足并在必要时自主追加多轮检索，准确率较传统静态 RAG 提升约 30%。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **Figma 上线网页一键转可编辑图层 Chrome 插件**：推出官方 Chrome 浏览器扩展，可将任意线上网页一键抓取并解析为结构完整、可自由编辑的 Figma 设计图层，大幅降低界面参考与复刻门槛。
  - 相关链接：[官网](https://www.figma.com/)
- **中国人民大学 & 微软研究院｜开源自主科研假设树智能体技能 Arbor**：基于假设树演进（Hypothesis-Tree Refinement）机制，将科研代理从线性试错升级为可持续生长的假设树，自动记录既有实验认知并对比择优推进迭代。
  - 相关链接：[GitHub](https://github.com/RUC-NLPIR/Arbor) · [论文](https://arxiv.org/abs/2606.11926)
- **物理引擎驱动的前端动画智能体技能爆火**：基于真实物理规律的前端动效工程技能在开发者社区再度爆火，将其接入编程智能体后，AI 可稳定生成具备自然阻尼、弹性与物理反馈的网页交互动画。
- **HeyGen 开源 AI 剪辑框架 HyperFrames 并开放 25 万音效库**：开源面向 AI 智能体的声明式视频渲染与剪辑框架 HyperFrames，配合开放 25 万条免费音乐与音效资源，让编码智能体直接合成带转场与动效的成片视频。
  - 相关链接：[GitHub](https://github.com/heygen-com/hyperframes)

### 多模态与生成式 AI

- **Google 发布实时同声传译模型 Gemini 3.5 Live Translate**：端到端流式语音同声传译模型，支持 70 余种语言自动识别互译，并完整保留原说话人的音色与语气特征，适合跨国会议、出境旅行及实时翻译应用开发。
  - 相关链接：[官网](https://deepmind.google/)
- **ElevenLabs 上线肖像数字人视频生成功能**：支持通过单张人物肖像创建专属虚拟角色，结合脚本输入与声音克隆技术直接生成对镜口播视频，满足短视频创作与在线课程录制需求。
  - 相关链接：[官网](https://elevenlabs.io/)
- **KAIST 开源 9GB 显存实时嘴型同步模型 LipForcing**：将 14B 双向教师模型蒸馏为 2 步去噪的因果自回归扩散学生模型，最低仅需 9GB 显存即可实现实时口型同步驱动，适用于虚拟数字人实时直播场景。
  - 相关链接：[GitHub](https://github.com/cvlab-kaist/LipForcing) · [论文](https://arxiv.org/abs/2606.11180)
- **智谱开源端到端动作迁移模型 SCAIL-2**：摆脱对中间骨骼姿态图的依赖，采用端到端潜空间视频条件注入方案，精准复刻高难度打斗、舞蹈动作及复杂镜头运动，降低动画与特效制作门槛。
  - 相关链接：[GitHub](https://github.com/zai-org/SCAIL-2) · [Hugging Face](https://huggingface.co/zai-org/SCAIL-2) · [论文](https://arxiv.org/abs/2606.10804)
- **Max Planck Institute & CMU｜马普所与 CMU 开源四手机 3D 动捕模型 MAMMA**：基于 MammaNet 密集特征点估计网络打造的无标记多视角动捕方案，仅需四台普通手机同步拍摄即可在近距离接触与遮挡下精准还原多人 3D SMPL-X 动作。
  - 相关链接：[GitHub](https://github.com/cuevhv/mamma) · [论文](https://arxiv.org/abs/2506.13040)
- **开源单图 360° 可交互全景世界模型**：仅输入单张普通照片即可重建 360 度全景交互空间，支持用户在生成的高一致性全景虚拟世界中自由环顾与探索。

### 机器人与硬件前沿

- **SpaceX 推出太空 AI 计算卫星 Starmind**：SpaceX 推出面向轨道计算的 AI 卫星系统 Starmind，将 AI 计算芯片、太阳能供电板与高速激光通信集成入星体，依托太空能源与真空散热构建太空数据中心雏形。
  - 相关链接：[官网](https://www.spacex.com/)

### 行业动态与生态

- **Google 苏格拉底式 AI 教学实验：8 周进步相当于传统学习 1.7 年**：Google 公布 AI 教育对照实验结果：采用不直接给答案、通过提问引导独立思考的苏格拉底式 AI 辅导，学生在 8 周内获得的数学进步相当于对照组常规学习 1.7 年的水平。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
