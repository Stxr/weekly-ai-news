[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=151) · [← 上一期（第 150 期）](../2026-03-01_BV16iPuzsE2L/README.md) · [下一期（第 152 期） →](../2026-03-15_BV1KQw3zNE8g/README.md)

# 第 151 期｜盘点一周AI大事(3月8日)｜龙虾开公司30天狂赚8万刀

> 发布日期：2026-03-09 · 视频时长：2:58 · [观看 B 站原视频](https://www.bilibili.com/video/BV1YCN3znE33/)

## 本期概览

本期见证 Agent 从个人助手迈向“零人类公司”：FelixCraftAI 30 天创收 8 万美元，Paperclip、Clawith、Pinchtab 与 OpenAI Symphony 补齐团队协作基建，GPT-5.4 与 Gemini 3.1 Flash-Lite 同台发布。

## 内容整理

### 大模型与前沿研究

- **OpenAI 发布原生支持键鼠与 Office 办公的旗舰模型 GPT-5.4**：OpenAI 正式发布新一代旗舰基座模型 GPT-5.4。该模型原生强化了计算机视觉与键鼠操作能力，在复杂软件工程基准上追平顶尖竞品，并深度整合 Office 全家桶工作流，可直接自主完成 PPT 制作与复杂表格数据分析。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布 Gemini 3.1 Flash-Lite 与办公技能包，NotebookLM 接入 Veo 3**：Google 发布高性价比轻量级多模态模型 Gemini 3.1 Flash-Lite，适合全天候低成本运行高频 Agent 任务；同时开放 Google Workspace 办公技能包供 Agent 调用全家桶应用，并将视频生成模型 Veo 3 接入 NotebookLM，支持将学习资料一键生成电影级视频解说。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **Nat Eliason 推出自主运营零人类公司的 Agent CEO「FelixCraftAI」**：创业者 Nat Eliason 基于 OpenClaw 打造全自主运营的“零人类公司”CEO 智能体 FelixCraftAI。该 Agent 以 1500 美元启动，自主开发针对企业的 Agent 部署产品并招募售前、售后子 Agent 协作，每日夜间自动复盘代码与业务并包办视频剪辑和社交账号运营，在月运营成本仅 400 美元的情况下 30 天内创收 8 万美元。
  - 相关链接：[官网](https://felixcraft.ai/)
- **开源多智能体企业组织架构框架 Paperclip**：开源社区发布多智能体公司编排框架 Paperclip，直接复刻现代企业的组织架构、预算治理与分工流程。人类仅作为董事长设定商业目标与财务审批权限，由 Agent CEO 拆解规划并调度产品经理、程序员等不同角色的智能体协同执行。
  - 相关链接：[GitHub](https://github.com/paperclipai/paperclip)
- **开源多 Agent 协同看板与员工管理平台 Clawith**：开源团队发布面向多智能体的协同办公平台 Clawith（被称为“Agent 版飞书”）。平台支持通过任务看板对智能体员工进行权限分级、定时/Webhook 触发调度，并提供共享知识广场与持久化工作区，实现团队化数字员工协作。
  - 相关链接：[GitHub](https://github.com/dataelement/Clawith)
- **开源高性价比 Agent 专用浏览器工具 Pinchtab**：开发者开源专为 AI Agent 设计的轻量级浏览器控制桥梁 Pinchtab（约 12MB 的 Go 二进制程序）。相比直接向大模型传输冗长的网页 HTML 或截图，Pinchtab 通过无障碍树结构化接口提供稳定元素索引，将网页抓取与自动化操作的 Token 成本大幅降低约十倍。
  - 相关链接：[GitHub](https://github.com/pinchtab/pinchtab)
- **OpenAI 开源智能体敏捷开发编排工具 Symphony**：OpenAI 开源基于任务看板驱动的编程智能体编排规范与工具 Symphony。人类开发者只需在 Linear 等任务看板中创建需求，后台 Agent 便会自动认领、完成编码开发并录制运行演示供人类验收，将工程团队无缝带入人机协同敏捷开发模式。
  - 相关链接：[GitHub](https://github.com/openai/symphony)

### 多模态与生成式 AI

- **腾讯开源高保真人物虚拟试穿换装模型**：腾讯研究团队开源高精度虚拟试穿（Virtual Try-On）换装模型，能够精准保持人物体态、布料褶皱与光照一致性，进一步降低电商与个人虚拟试衣的使用门槛。
- **图像编辑研究｜开源高可控图像编辑与任意字体模仿模型 RENO**：研究团队开源可控图像编辑模型 RENO，在局部修图精准度与风格保持能力上逼近前沿闭源方案，并支持精准模仿参考图中的任意文字字体样式。
- **Lightricks 开源新一代音视频生成模型 LTX-2.3**：Lightricks 正式开源新一代音视频联合生成模型 LTX-2.3。该版本重点强化了原生音频合成质量与长镜头中的主体一致性表现，并配套完整推理与 LoRA 微调工具链。
  - 相关链接：[GitHub](https://github.com/Lightricks/LTX-2) · [Hugging Face](https://huggingface.co/Lightricks/LTX-2.3)
- **Showlab 开源自然语言指令视频编辑模型 Kiwi Edit**：新加坡国立大学 Showlab 团队推出开源统一视频编辑框架 Kiwi Edit，支持通过自然语言指令或参考图像对视频内容进行精确局部增删、替换与风格修改。
  - 相关链接：[GitHub](https://github.com/showlab/Kiwi-Edit) · [论文](https://huggingface.co/papers/2603.02175)
- **字节开源扩散轨迹预测加速框架，视频生成提速 4 倍**：字节跳动开源图像与视频扩散模型通用加速框架，通过精准预测去噪扩散轨迹跳过冗余计算步骤，使现有主流图像与视频生成模型在不显著损失画质的前提下实现最高 4 倍推理加速。
- **物理仿真视频研究｜开源支持物理受力模拟的力学视频生成模型**：研究团队开源力学感知视频生成模型，能够理解并模拟物体碰撞、重力与形变等物理受力规律，有效减少生成视频中的反物理穿模与悬浮现象。
- **全景视频生成研究｜开源将普通视频扩展为 360 度全景的视频生成模型**：研究团队开源全景视频扩展模型，支持将常规窄视角普通视频无缝外延扩展为连贯的 360 度全景视频，拓展 VR 内容与沉浸式场景制作管线。
- **矢量动画生成研究｜开源直接输出 JSON 结构的矢量动画生成模型**：研究团队开源可编辑矢量动画生成模型，可跳过视频渲染直接输出标准的动画 JSON 描述文件，方便前端开发者与 UI 设计师在网页及客户端内直接二次修改与轻量部署。

### 行业动态与生态

- **OpenClaw / 腾讯 / NVIDIA｜个人自主 Agent 生态全民出圈，黄仁勋称其迎来爆发拐点**：以 OpenClaw 为代表的个人自主 Agent 迅速出圈，腾讯线下代安装活动人气火爆，并催生出上门部署、Agent 调教与成熟技能出租等新兴服务职业。NVIDIA CEO 黄仁勋对此公开评价称，这是计算机软件史上最重要的软件发布，标志着通用自主 Agent 迎来爆发拐点。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
