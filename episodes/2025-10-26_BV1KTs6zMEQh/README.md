[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=132) · [← 上一期（第 131 期）](../2025-10-19_BV13YsPzCE7w/README.md) · [下一期（第 133 期） →](../2025-11-02_BV1vByfBqEVR/README.md)

# 第 132 期｜盘点一周AI大事(10月26日)｜OpenAI发布AI浏览器

> 发布日期：2025-10-26 · 视频时长：1:50 · [观看 B 站原视频](https://www.bilibili.com/video/BV1KTs6zMEQh/)

## 本期概览

本期浏览器与代理战场全面升温：OpenAI 推出 ChatGPT Atlas，H Company 发布超越人类的 Surfer 2；开源阵营亦迎来 DeepSeek-OCR、Ring-1T、LTX-2 与 Seed3D 等重磅模型集中爆发。

## 内容整理

### 大模型与前沿研究

- **InclusionAI (蚂蚁集团)｜开源万亿参数思考模型 Ring-1T，刷新开源推理纪录**：蚂蚁集团 InclusionAI 开源万亿参数 MoE 深度思考大模型 Ring-1T，结合混合注意力与强化学习推理优化，在多项复杂推理基准测试中刷新开源模型纪录。
  - 相关链接：[Hugging Face](https://huggingface.co/inclusionAI/Ring-1T)

### 智能体与开发工具

- **发布原生 AI 浏览器 ChatGPT Atlas，支持网页自主代理操作**：OpenAI 正式推出原生 AI 网页浏览器 ChatGPT Atlas，深度集成 ChatGPT 侧边栏与 AI 搜索，具备页面内容感知、跨会话记忆与 Agent 模式，可自主操控网页完成下单、填表及信息调研。
  - 相关链接：[官网](https://openai.com/)
- **Google DeepMind / Cloud｜发布视频智能体框架 VISTA：自主划分镜、审片并迭代优化**：Google 研究团队提出多智能体视频创作框架 VISTA，能够自动拆解用户创意并绘制分镜、生成多组候选画面，再由评审智能体自检画质与剧情逻辑并迭代改写提示词，大幅降低长视频创作门槛。
- **Google AI Studio 上线 Vibe Coding：一句话生成完整网页应用**：Google AI Studio 上线 Vibe Coding 交互开发模式，支持开发者用一句话自然语言描述直接生成并预览完整可交互网页应用。
- **Claude Code 上线云端版本，支持手机远程指挥编码任务**：Anthropic 推出云端版 Claude Code，开发者无需绑定本地终端，通过网页或手机端即可直接下达指令调度 AI 在云端沙盒中自动编写、调试与提交代码。
  - 相关链接：[官网](https://www.anthropic.com/)
- **开源终端智能体工具 Kimi CLI，对标 Claude Code**：月之暗面在 GitHub 开源终端编码智能体工具 Kimi CLI，提供与 Claude Code 对标的命令行编程与自动化工作流体验。
  - 相关链接：[GitHub](https://github.com/MoonshotAI/kimi-cli)
- **H Company｜发布跨端行动智能体 Surfer 2，电脑与手机操作能力首超人类**：AI 初创公司 H Company 发布跨平台视觉行动智能体 Surfer 2，无需依赖底层 DOM 接口即可通过屏幕截图精准操控桌面软件、网页与手机界面，在 OSWorld 等基准上超越人类基线表现。
  - 相关链接：[官网](https://www.hcompany.ai/)

### 多模态与生成式 AI

- **Sora 2 升级客串功能：宠物与任意物品皆可植入生成视频**：Sora 2 升级“客串（Cameo）”功能，将可注入视频的角色范围从真人扩展至宠物、玩具乃至任意日常物品，支持跨场景融合创作。
  - 相关链接：[官网](https://openai.com/)
- **Google DeepMind｜Veo 3 升级精准编辑，支持视频内任意物体增删**：Google 为 Veo 3 系列升级视频精准编辑能力，用户可直接通过文本指令在已有视频片段中精细添加或移除指定物体，同时保持光影与运动一致性。
  - 相关链接：[官网](https://deepmind.google/)
- **开源 DeepSeek-OCR：通过光学压缩实现文本 Token 10 倍压缩**：DeepSeek 开源视觉语言模型 DeepSeek-OCR，提出“上下文光学压缩”新范式，将超长文本渲染为图像再由视觉编码器压缩，实现约 10 倍的 Token 压缩率，显著降低长文档推理开销。
  - 相关链接：[GitHub](https://github.com/deepseek-ai/DeepSeek-OCR) · [Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-OCR) · [论文](https://arxiv.org/abs/2510.18234)
- **字节跳动 & 港中文等｜开源指令图像编辑模型 DreamOmni2，支持复杂多图概念融合**：字节跳动联合高校团队开源统一图像编辑与生成模型 DreamOmni2，擅长理解抽象语义指令与多张参考图组合编辑，在多项编辑效果对比中表现优于 Nano Banana。
  - 相关链接：[GitHub](https://github.com/dvlab-research/DreamOmni2)
- **字节跳动 (ByteDance Seed)｜推出 3D 基础模型 Seed3D 1.0：单图生成仿真级 3D 资产**：字节跳动 Seed 团队推出仿真级 3D 基础生成模型 Seed3D 1.0，能够直接从单张 2D 图片生成具备完整几何结构与物理材质的高精度 3D 资产，适配机器人与物理引擎仿真训练。
  - 相关链接：[Hugging Face](https://huggingface.co/ByteDance-Seed)
- **Lightricks｜开源 4K 50fps 音视频联合生成模型 LTX-2**：Lightricks 正式开源基于 DiT 架构的音视频联合生成模型 LTX-2，支持本地部署生成原生 4K 分辨率、50 帧每秒、长达 15 秒且音画同步的高清视频。
  - 相关链接：[GitHub](https://github.com/Lightricks/LTX-2) · [官网](https://ltx.io/)
- **开源 14B 实时流式视频生成模型 Krea Realtime**：Krea 开源 14B 参数自回归实时视频扩散模型 Krea Realtime，采用 Self-Forcing 蒸馏技术实现亚秒级首帧响应与流式生成，支持实时修改提示词与摄像头视频流交互。
  - 相关链接：[GitHub](https://github.com/krea-ai/realtime-video) · [Hugging Face](https://huggingface.co/krea/krea-realtime-video)
- **Runway 上线视频指令级 P 图功能：一句话移除视频目标对象**：Runway 推出视频上下文编辑功能（Aleph），用户只需用自然语言描述即可一键移除、替换或修改现有视频中的人物与物体，实现“动动嘴 P 视频”。
  - 相关链接：[官网](https://runwayml.com/)

### 机器人与硬件前沿

- **科勒发布 AI 健康马桶传感器 Dekoda，监测水合与肠道健康**：卫浴巨头科勒（Kohler）发布首款智能马桶健康监测终端 Dekoda，无需改造马桶即可卡扣安装，通过内置光学传感器、指纹识别与 AI 算法实时分析排泄物，监测用户水合状态与肠道健康。
  - 相关链接：[官网](https://www.kohler.com/)
- **Napster 推出裸眼 3D 全息终端 View，支持桌面投影 AI 伴侣**：转型空间计算的 Napster 推出桌面级裸眼 3D 全息显示终端 Napster View，可卡在笔记本屏幕上投射立体 3D AI 伴侣或用户的交互式数字分身。
  - 相关链接：[官网](https://www.napster.com/)
- **Science Corp & 斯坦福医学院等｜PRIMA 人工视网膜系统助盲人重见光明：红外智能眼镜直连大脑阅读文字**：国际科研团队在《新英格兰医学杂志》发表 PRIMA 脑机视觉突破成果：通过智能眼镜捕捉画面并转为红外光投射至视网膜无线微芯片，再将光信号转为神经脉冲传回大脑，成功使重度失明患者重获阅读文字的能力。

### 行业动态与生态

- **Google Earth 接入 Gemini，实现灾害与地理空间联合推理**：Google Earth 正式接入 Gemini 模型，能够将实时气象、地形地貌与人口分布数据串联起来进行复杂地理空间推理，辅助研判台风对具体村落与桥梁基础设施的影响。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
