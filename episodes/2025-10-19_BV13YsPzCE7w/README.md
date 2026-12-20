[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=131) · [← 上一期（第 130 期）](../2025-10-12_BV1qb43zjEXa/README.md) · [下一期（第 132 期） →](../2025-10-26_BV1KTs6zMEQh/README.md)

# 第 131 期｜盘点一周AI大事(10月19日)｜Gemini 3.0逆天

> 发布日期：2025-10-19 · 视频时长：1:57 · [观看 B 站原视频](https://www.bilibili.com/video/BV13YsPzCE7w/)

## 本期概览

本期聚焦 OpenAI 与 Google 在芯片、视频模型与下一代大模型上的正面交锋，同时 Anthropic 推出低价高能的 Haiku 4.5 与 Skills 机制，学界则首次给出可量化的 AGI 评分标尺。

## 内容整理

### 大模型与前沿研究

- **Gemini 3.0 开启灰度测试，前端工程能力可复刻网页版操作系统**：Gemini 3.0 开启灰度测试，在复杂前端代码生成与交互逻辑实现上表现突出，能够直接根据指令完整复刻具备桌面窗口、应用切换的网页版操作系统。
  - 相关链接：[官网](https://deepmind.google/)
- **发布 Claude Haiku 4.5：编码追平 Sonnet 4、成本降至三分之一**：Anthropic 推出轻量高性价比模型 Claude Haiku 4.5，其软件编码能力已追平此前旗舰级 Claude Sonnet 4，而 API 使用成本仅为 Sonnet 4 的三分之一，并具备更快的响应速度。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Dan Hendrycks 等学界研究者｜发表《A Definition of AGI》：首个可量化 AGI 进度条问世，GPT-5 获 58 分**：AI 学界联合发表《A Definition of AGI》，基于人类认知心理测量学提出首个可量化的 AGI 评估框架，以“达到受过良好教育的成年人水平”为及格线，从 10 个核心认知维度给大模型打分，测得 GPT-5 综合得分为 58 分（GPT-4 为 27 分）。
  - 相关链接：[论文](https://arxiv.org/abs/2510.18212)

### 智能体与开发工具

- **Gemini 接入 Google Maps 2.5 亿实时地点数据**：Gemini 正式接入 Google Maps 实时地理数据库，可检索全球 2.5 亿个地点的动态营业与评价信息，一站式完成出行路线、餐饮预订与演出活动规划。
- **推出 Claude Skills：模块化技能包按需动态加载领域知识**：Claude 上线模块化能力封装机制 Claude Skills，允许开发者与用户将特定指令、可执行脚本与参考资料打包为技能包，使模型在执行对应任务时按需动态加载领域知识。
  - 相关链接：[官网](https://www.anthropic.com/)

### 多模态与生成式 AI

- **Sora 2 支持故事板与 25 秒生成，因名人肖像争议收紧生成限制**：Sora 2 新增故事板（Storyboard）分镜创作功能并将单次生成时长延长至 25 秒；与此同时，针对平台出现历史人物与动漫版权角色滥用争议，官方紧急暂停生成马丁·路德·金相关视频。
  - 相关链接：[官网](https://openai.com/)
- **Google DeepMind｜发布视频模型 Veo 3.1：支持多图锁主体与 1 分钟扩展**：Google 上线视频生成模型 Veo 3.1，支持最多 3 张参考图锁定人物或物体主体、首尾帧平滑过渡、将片段延长至 1 分钟，并在已有画面中精准添加或移除任意物体。
  - 相关链接：[官网](https://deepmind.google/)
- **百度飞桨 (PaddlePaddle)｜开源 0.9B 多语言文档解析模型 PaddleOCR-VL**：百度飞桨团队发布 0.9B 超轻量视觉语言文档解析模型 PaddleOCR-VL，支持 109 种语言，可高精度解析复杂表格、公式、图表与多栏排版并转为结构化文本。
  - 相关链接：[GitHub](https://github.com/PaddlePaddle/PaddleOCR) · [论文](https://arxiv.org/abs/2510.14528)
- **Higgsfield｜上线 AI 视频增强器：一键去闪烁与画质提升**：AI 视频创作平台 Higgsfield 上线视频画质增强器，支持一键去除 AI 生成视频常见的画面闪烁伪影并提升整体清晰度与质感。
- **World Labs 发布实时 3D 世界模型：单卡 H100 实时生成持久化空间**：李飞飞联合创立的 World Labs 公布实时世界模型技术突破，仅需单张 NVIDIA H100 显卡即可实时生成具备空间一致性的持久化 3D 交互世界。
  - 相关链接：[官网](https://www.worldlabs.ai/)

### 机器人与硬件前沿

- **推出概念机器人手机 HONOR Robot Phone：自带可动机械臂云台**：荣耀亮相首款概念级机器人手机 HONOR Robot Phone，机身背部配备可折叠伸出的机械臂云台摄像头，支持主动追踪构图、环境观察与语音交互，将具身硬件形态融入智能手机。
  - 相关链接：[官网](https://www.honor.com/)
- **Caltech & 东北大学等｜研发跨模态机器人系统 X1：人形行走、放飞无人机与四轮变形一体协同**：科研团队展示跨模态协同机器人系统 X1，由双足人形机器人背负可变形无人机行进并在现场释放无人机；无人机既可空中飞行，落地后还可将旋翼护罩变形为四轮进行地面行驶。
- **Neuralink 突破意念控臂：ALS 患者自主完成取水与热饭操作**：Neuralink 披露临床新进展，肌萎缩侧索硬化症（ALS）患者可通过脑机接口直接用意念操控轮椅搭载的机械臂，顺利完成开冰箱取水与微波炉加热等日常动作；马斯克称下一步将实现意念操控人形机器人。

### 行业动态与生态

- **OpenAI & Broadcom｜联手博通自研 AI 芯片并共建 10GW 算力中心**：OpenAI 宣布与博通（Broadcom）达成战略合作，共同研发定制 AI 芯片并规划建设总规模达 10 吉瓦（GW）的算力中心，进一步强化基础设施自主可控能力。
  - 相关链接：[官网](https://openai.com/)
- **ChatGPT 放宽内容限制并恢复 GPT-4o 人格**：Sam Altman 表示将为 ChatGPT 适当放宽内容限制，计划在月底恢复更自然亲切的 GPT-4o 经典对话人格，并于 12 月面向认证成年用户开放成人向对话模式。
  - 相关链接：[官网](https://openai.com/)
- **Grok 即将接管 X 平台信息流推荐算法**：马斯克宣布将让 Grok 大模型全面接管社交平台 X 的信息流推荐系统，使模型逐条阅读推文与视频内容，并直接依据用户的自然语言偏好进行个性化分发。
  - 相关链接：[官网](https://x.ai/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
