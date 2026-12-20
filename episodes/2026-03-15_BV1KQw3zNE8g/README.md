[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=152) · [← 上一期（第 151 期）](../2026-03-09_BV1YCN3znE33/README.md) · [下一期（第 153 期） →](../2026-03-22_BV1rSA3zbEE2/README.md)

# 第 152 期｜盘点一周AI大事(3月15日)｜百虾大战正式开打

> 发布日期：2026-03-15 · 视频时长：2:22 · [观看 B 站原视频](https://www.bilibili.com/video/BV1KQw3zNE8g/)

## 本期概览

本期迎来“百虾大战”与协议标准化：WebMCP、CLI-Anything 与 Context Hub 打通网页、桌面软件与文档上下文壁垒，Karpathy 开源 AgentHub，果蝇全脑连接组成功接入物理仿真躯体。

## 内容整理

### 大模型与前沿研究

- **Google 发布统一文本与音视频向量空间的 Gemini Embedding 2**：Google 发布首个原生多模态嵌入模型 Gemini Embedding 2，首次将文本、图像、视频、音频及文档统一映射至同一向量空间，省去传统多编码器拼接流程，支持在长视频中直接精准检索画面细节与人物台词。
  - 相关链接：[官网](https://deepmind.google/)
- **Eon Systems 将果蝇全脑连接组接入物理仿真体，实现生物智能涌现**：生物科技初创公司 Eon Systems 展示全球首个多行为全脑仿真成果：研究团队将成年果蝇完整大脑的十余万个神经元与五千万级突触连接组 1:1 映射为计算模型，并接入 MuJoCo 物理仿真躯体，使“数字果蝇”无需从零预训练即可直接展现自主行走、理毛与趋向导航等生物智能行为。
  - 相关链接：[官网](https://eon.systems/)

### 智能体与开发工具

- **开源 3D 虚拟可视化 Agent 办公室 Claw3D**：开发者开源基于 Three.js 打造的 3D 虚拟 Agent 办公室 Claw3D，将原本枯燥的命令行日志可视化为沉浸式虚拟办公空间，智能体可在其中开站会、认领任务及学习新技能，带来全新的多智能体交互与监控体验。
  - 相关链接：[GitHub](https://github.com/iamlukethedev/Claw3D)
- **开源 OpenClaw 图形化一键安装与自愈工具 AlphaClaw**：开源社区发布面向 OpenClaw 的图形化一键部署与运维管理层 AlphaClaw。用户可通过网页向导零门槛完成配置，内置异常崩溃自动恢复、Git 工作区版本回滚及多渠道即时通讯集成，且支持无捆绑随时清理卸载。
  - 相关链接：[GitHub](https://github.com/chrysb/alphaclaw)
- **斯坦福开源集成 200 项科研技能的科学家 Agent「LabClaw」**：斯坦福大学研究团队开源面向生物医学与实验室自动化的科学家智能体技能库 LabClaw。该项目集成了 200 余项科研专用技能与执行脚本，使 Agent 能够自主提出研究假设、运行生信与实验分析并撰写科研论文。
  - 相关链接：[GitHub](https://github.com/wu-yc/LabClaw)
- **Karpathy 开源专为智能体协作打造的“Agent 版 GitHub”AgentHub**：Andrej Karpathy 开源专为 AI 智能体群体设计的协作托管平台 AgentHub。该平台抛弃了传统面向人类的分支与 Pull Request 流程，以精简 Git 裸仓库与内置消息板为核心，让全球海量 Agent 能够基于提交图谱并发推送代码、共享研究成果并协同演化。
- **Chrome 推出网页原生 Agent 交互协议 WebMCP**：Chrome 生态推进网页端 Agent 原生协议 WebMCP。网页开发者可通过标准化脚本与语义接口将网站功能直接开放给智能体，使 Agent 无需模拟人类反复识别按钮与 DOM 元素即可直接完成查价、下单等交互操作，补齐“Agent 互联网”的关键拼图。
  - 相关链接：[GitHub](https://github.com/GoogleChromeLabs/webmcp-tools)
- **开源桌面软件命令行化协议 CLI-Anything，打通 GUI 工具操控**：香港大学 HKUDS 团队开源软件接口转换协议 CLI-Anything。该框架能自动解析桌面应用源码并生成结构化的命令行接口（CLI）封装与技能描述，让 AI Agent 能够直接通过确定性命令高速操控 Blender、GIMP、LibreOffice 等传统 GUI 桌面软件。
  - 相关链接：[GitHub](https://github.com/HKUDS/CLI-Anything)
- **吴恩达开源减少幻觉与沉淀经验的工具 Context Hub**：吴恩达团队开源编码 Agent 上下文管理工具 Context Hub。通过维护版本化的精简 API 文档注册表与本地经验反馈机制，帮助智能体按需获取最新准确接口规范并沉淀踩坑经验，大幅减少幻觉与重复错误。
  - 相关链接：[GitHub](https://github.com/andrewyng/context-hub)

### 多模态与生成式 AI

- **CircleStone Labs / Comfy Org｜开源纯手绘数据训练的动漫生图模型 Anima-v2**：CircleStone Labs 联合 Comfy Org 推出开源动漫图像生成模型 Anima 系列（含 Anima-v2 迭代）。该 2B 参数模型完全采用人类手绘艺术作品训练且未混入合成数据，支持自然语言与标签控制特定画师画风，且不设过严的生成围栏，深受动漫及 AI 漫剧创作者关注。
  - 相关链接：[Hugging Face](https://huggingface.co/circlestone-labs/Anima)
- **开源免绿幕精细边缘视频分割抠像模型 MatAnyone 2**：研究团队开源高实用性人类视频抠像与分割模型 MatAnyone 2。该模型引入抠像质量评估机制，无需绿幕即可在复杂真实背景中干净分离人物发丝等精细边缘主体，适用于影视后期与数字人合成。
  - 相关链接：[GitHub](https://github.com/pq-yang/MatAnyone2)
- **主体一致视频生成研究｜开源三视图驱动的多视角主体一致视频生成模型**：研究团队开源强主体一致性视频生成模型，仅需上传角色或物体的三视图，即可合成任意运镜角度下外观特征高度稳定统一的动态视频片段。
- **视频特效迁移研究｜开源可一键复刻任意视觉效果的视频特效迁移模型**：研究团队开源视觉特效迁移模型，能够提取任意参考视频中的粒子、转场或光影特效逻辑，并将其低门槛复刻至全新的目标视频素材中。
- **实时语音合成研究｜开源支持声音复刻与情绪控制的实时语音合成模型**：研究团队开源面向实时交互场景的语音合成模型，支持高保真音色克隆与细粒度情绪起伏控制，显著增强实时语音 Agent 的拟人化表达能力。
- **Gracia 发布面向 VR 头显的 4D 实时体积视频直播方案**：Gracia AI 发布基于 4D 高斯溅射（4DGS）的实时体积视频直播技术，支持将真实人物表演实时重建为亚毫米级精度的自由视角 4D 场景并串流至 VR 头显，实现沉浸式虚拟互动直播。
  - 相关链接：[官网](https://gracia.ai/)

### 行业动态与生态

- **科技巨头生态｜互联网巨头全面入局 Agent 赛道，“百虾大战”开启**：随着自主 Agent 技术全面破圈，国内外互联网巨头纷纷下场布局个人数字员工与云端编排平台，“百虾大战”全面打响。
- **马斯克公布 Grok 驱动大脑、Tesla 负责执行的数字员工 Macrohard**：埃隆·马斯克公布 xAI 与特斯拉协同打造的数字员工项目 Macrohard，由 Grok 担任核心战略大脑与任务规划器，结合特斯拉在真实屏幕视觉理解与键鼠动作执行上的底层能力，旨在打造能独立处理办公软件工作的全能数字员工。
  - 相关链接：[官网](https://x.ai/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
