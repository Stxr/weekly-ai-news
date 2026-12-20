[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=136) · [← 上一期（第 135 期）](../2025-11-16_BV19sCdBREnh/README.md) · [下一期（第 137 期） →](../2025-11-30_BV1uXSqBjExn/README.md)

# 第 136 期｜盘点一周AI大事(11月23日)｜AI自己画CAD图纸，Gemini 3重夺最强

> 发布日期：2025-11-23 · 视频时长：2:10 · [观看 B 站原视频](https://www.bilibili.com/video/BV1kxUMB7Euh/)

## 本期概览

本期迎来年度高潮：Google 发布登顶全榜的 Gemini 3 与 Nano Banana Pro；Meta 开源 SAM 3/3D、字节开源 Depth Anything 3、腾讯开源 HunyuanVideo-1.5，3D 与视频开源生态迎来全面大爆发。

## 内容整理

### 大模型与前沿研究

- **正式发布年度旗舰大模型 Gemini 3，全面登顶主流基准测试榜单**：Google 正式发布年度旗舰多模态大模型 Gemini 3，横扫推理、代码与多模态等全线权威基准测试榜单，再次验证规模扩展定律（Scaling Laws）及预训练范式仍有巨大提升空间。
  - 相关链接：[官网](https://deepmind.google/)
- **xAI 升级推出 Grok 4.1，主打自然口语感与高情商交互**：马斯克旗下 xAI 推出升级模型 Grok 4.1，着重优化自然语言表达温度、对话情商与角色扮演趣味性。
  - 相关链接：[官网](https://x.ai/)
- **Google DeepMind｜发布全球气象模型 WeatherNext 2：单颗 TPU 一分钟跑完 15 天逐小时预报**：Google DeepMind 发布基于函数生成网络（FGN）的全球气象预测模型 WeatherNext 2，单颗 TPU 仅需约 1 分钟即可跑完未来 15 天逐小时精细化预报，现已开放 API 申请。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **发布 GPT-5.1-Codex-Max，支持大型代码库连续 24 小时自主开发**：OpenAI 发布面向超大型代码库的代理编码模型 GPT-5.1-Codex-Max，引入跨上下文窗口压缩机制（Compaction），支持在复杂软件工程项目中连续自主编程与调试长达 24 小时。
  - 相关链接：[官网](https://openai.com/)
- **Autodesk & 学术合作团队｜发布 CAD 操作智能体 VideoCAD：学习 4 万段人类录像自主画 3D 图纸**：Autodesk 联合研究人员推出工业设计智能体 VideoCAD，利用超过 4 万段人类 CAD 操作录像进行行为克隆与空间推理训练，使 AI 能像工程师一样操作鼠标绘制复杂的 3D 工程图纸。
  - 相关链接：[GitHub](https://github.com/ghadinehme/VideoCAD) · [论文](https://arxiv.org/abs/2505.24838)
- **Allen Institute for AI (Ai2)｜开源 8B 深度研究智能体 Deep Research Tulu，普通显卡打平闭源方案**：Ai2 开源深度研究智能体 Deep Research Tulu（DR Tulu），基于强化学习训练的 8B 轻量参数模型即可在深度文献与网页调研任务上追平 OpenAI 闭源方案，可在普通消费级显卡本地运行。
- **Maximor 推出企业级 AI 会计智能体，自动化处理 95% 月末财务重复工作**：金融自动化初创公司 Maximor 推出面向企业财务团队的 AI 会计智能体，能够自动化处理对账、凭证核验与月末关账等高达 95% 的重复性会计流程。

### 多模态与生成式 AI

- **Google DeepMind｜发布 Nano Banana Pro：融合世界知识，文字渲染错误率降至 8%**：同步推出专业级图像生成模型 Nano Banana Pro，融合丰富的世界常识与精准人物一致性控制，支持复杂多角色场景生成，并将画面内文字渲染错误率大幅压低至 8%。
  - 相关链接：[官网](https://deepmind.google/)
- **腾讯 (Tencent Hunyuan)｜开源 8.3B 视频生成大模型 HunyuanVideo-1.5，兼顾高画质与消费级部署**：腾讯正式开源轻量化视频生成大模型 HunyuanVideo-1.5（8.3B 参数），引入选择性滑动瓦片注意力（SSTA）优化消费级显卡推理效率，在画质与运动连贯性评测上赶超同类开源产品。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) · [Hugging Face](https://huggingface.co/tencent/HunyuanVideo-1.5) · [论文](https://arxiv.org/abs/2511.18870)
- **Meta｜开源 SAM 3 与 SAM 3D：支持开放文本视频追踪及单图 3D 重建**：Meta 重磅开源 SAM 3 与 SAM 3D 系列模型：SAM 3 首次引入可提示概念分割（PCS），支持用文本短语在图像与视频中实时追踪分割任意概念物体；SAM 3D 则进一步实现单张图像直接分离并重建任意物体与人体 3D 网格。
  - 相关链接：[项目主页](https://ai.meta.com/research/sam-3/) · [GitHub](https://github.com/facebookresearch/sam3) · [Hugging Face](https://huggingface.co/facebook/sam3) · [论文](https://arxiv.org/abs/2511.16719)
- **字节跳动 (ByteDance Seed)｜开源空间重建模型 Depth Anything 3，6G 显存即可从照片合成 3D 空间**：字节跳动 Seed 团队开源空间几何基础模型 Depth Anything 3，仅通过数张照片或一段视频即可精准还原一致的 3D 几何空间与相机位姿，可轻松制作自由飞行视角视频，且最低 6GB 显存即可运行。
  - 相关链接：[GitHub](https://github.com/ByteDance-Seed/Depth-Anything-3) · [论文](https://arxiv.org/abs/2511.10647)
- **上海 AI 实验室等｜发布物理 3D 生成模型 PhysX-Anything，单图生成可交互仿真物理资产**：上海人工智能实验室联合团队发布物理属性 3D 生成框架 PhysX-Anything，能够从单张真实照片直接生成具备关节结构与物理属性的仿真级 3D 资产（URDF/XML），并准确复原物体动力学运动。
  - 相关链接：[GitHub](https://github.com/ziangcao0312/PhysX-Anything) · [论文](https://arxiv.org/abs/2511.13648)
- **学术界开源项目｜开源 AI 主动听力助理，嘈杂环境中精准分离目标人声**：科研人员开源选择性 AI 听力助理框架（Proactive Hearing Assistant），利用双耳声学与对话轮次特征，帮助用户在嘈杂鸡尾酒会环境中实时精准分离并增强特定目标说话人的声音。
  - 相关链接：[GitHub](https://github.com/guilinhu/proactive_hearing_assistant)

### 机器人与硬件前沿

- **1HMX 发布 Nexus NX1“头号玩家”全套装备，整合触觉手套与全向移动系统**：由 HaptX 团队参与组建的 1HMX 推出全身沉浸式套件 Nexus NX1，整合力触觉反馈手套 HaptX Gloves G1、全向跑步机 Virtuix Omni One、电动行走鞋 Freeaim Shoes 与动捕系统，实现“头号玩家”式元宇宙沉浸与人形机器人远程遥操作。
  - 相关链接：[官网](https://www.1hmx.com/)

### 行业动态与生态

- **微软联手英伟达投资 Anthropic，深化云端算力与托管合作**：微软与英伟达宣布联手战略投资 Anthropic，深度绑定 Azure 云端算力采购与算力基础设施托管合作，进一步重构云巨头与顶级模型厂商的竞合版图。
  - 相关链接：[官网](https://www.anthropic.com/)
- **好莱坞演员推出逝者化身平台 2Wai，“AI 祖母”引发《黑镜》式伦理热议**：好莱坞演员 Calum Worthy 联合创办的数字人平台 2Wai 上线逝者数字化身服务，仅凭几分钟生前视频即可生成陪伴后代成长的“AI 祖母”全息化身，宣传片因神似《黑镜》剧情引发全网关于数字永生与伦理边界的激辩。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
