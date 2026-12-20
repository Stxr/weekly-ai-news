[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=157) · [← 上一期（第 156 期）](../2026-04-12_BV1ieDXBqEeK/README.md) · [下一期（第 158 期） →](../2026-04-27_BV1YooeBhEfj/README.md)

# 第 157 期｜盘点一周AI大事(4月19日)｜Claude终结设计

> 发布日期：2026-04-19 · 视频时长：2:56 · [观看 B 站原视频](https://www.bilibili.com/video/BV1hBdfBoEGj/)

## 本期概览

本周 AI 全面向“全栈工作流接管”与“世界模型”迈进：Anthropic 连发 Claude Design 与 Opus 4.7，OpenAI 升级 Codex 融合 Atlas 浏览器对标；腾讯 HY-World 2.0、阿里 Happy Oyster 等世界模型密集开源，Meta 探索直接模拟软件的“神经计算机”。

## 内容整理

### 大模型与前沿研究

- **Anthropic 上线最强编码模型 Claude Opus 4.7，由 Claude Mythos 参与调教**：Anthropic 正式上线最强生产级编码模型 Claude Opus 4.7，由前沿模型 Claude Mythos 参与调教蒸馏。该模型在复杂软件工程、长程智能体与高分辨率视觉上能力拉满，同时出于安全考虑在高危攻防任务上进行了刻意降权限制。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Claude Mythos 第三方评估出炉：唯一跑通 32 步完整网络攻击链的模型**：针对 Claude Mythos 的第三方独立安全评估出炉，报告显示它是目前唯一能够端到端跑通涵盖漏洞扫描、权限提升到全面接管等 32 个关键步骤完整网络攻击链的模型，将原本需要人类安全专家耗时 20 小时的渗透任务大幅压缩。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Meta 联合提出“神经计算机”架构，用视频模型直接模拟运行任意软件**：Meta AI 联合 KAUST 等机构提出“神经计算机”（Neural Computers）概念，尝试让 AI 不再只是“操作电脑”，而是直接“成为电脑”——利用视频生成模型根据键鼠输入实时模拟软件画面与交互状态，目前可模拟打字与点击操作，探索以神经网络取代传统软件栈的终极路径。
  - 相关链接：[官网](https://ai.meta.com/)

### 智能体与开发工具

- **Anthropic 上线 Claude Design，接管从视觉设计到代码落地的完整流程**：Anthropic 上线全新产品 Claude Design，全面接管从创意到成稿的视觉设计流程。用户输入需求即可生成 UI 界面、海报等完整成品，支持画布在线编辑与对话改稿，一键导出网页、PDF 及 PPT，并可直接移交 Claude Code 开发上线。
  - 相关链接：[官网](https://www.anthropic.com/)
- **OpenAI 升级 Codex 全面对标 Claude Code，支持多智能体并行与桌面操作**：OpenAI 全面升级智能体编程工具 Codex，正面硬刚 Claude Code。新版 Codex 可直接接管操作电脑完成复杂桌面任务，支持多智能体并行开发，并深度整合 ChatGPT 与 ChatGPT Atlas 浏览器，加速构建超级应用入口。
  - 相关链接：[官网](https://openai.com/)
- **HeyGen 开源视频制作框架 HyperFrames，让编程智能体自动剪辑渲染视频**：HeyGen 正式开源 Agent 原生视频制作框架与技能包 HyperFrames，接入 Codex 等编程智能体后，AI 可自动规划视频分镜、编写 HTML/CSS/JS 动效网页并渲染输出确定性的高质量 MP4 视频，内置专业级组件库与转场动效。
  - 相关链接：[GitHub](https://github.com/heygen-com/hyperframes)

### 多模态与生成式 AI

- **OpenAI 内测 GPT-Image-2，文字渲染能力与实拍级视觉质感再进化**：OpenAI 持续内测下一代图像生成模型 GPT-Image-2，进一步强化复杂指令理解与精细文字渲染能力，仅通过简单提示词即可生成媲美真实拍摄的图像内容，并支持与视频生成模型联动创作。
  - 相关链接：[官网](https://openai.com/)
- **Quiver 上线矢量图模型 Arrow 1.1，代码级精准绘制可编辑 SVG**：Quiver 上线代码级矢量图生成模型 Arrow 1.1，能够通过生成结构化代码逐步构建可编辑的复杂 SVG 矢量图形，广泛适用于品牌 Logo、商业插画、前端矢量动画以及高精度服装与工程制图。
  - 相关链接：[官网](https://quiver.ai/)
- **Adobe 发布精准图像重打光模型 TokenLight，一键拯救逆光废片**：Adobe Research 发布 CVPR 2026 研究成果 TokenLight，基于潜在扩散 Transformer 与属性 Token 机制，无需三维建模即可精细调节已有照片的光照强度、色温颜色与表面材质质感，一键挽救逆光或布光失误的照片。
- **字节跳动开源带货数字人视频框架 OmniShow**：字节跳动研究团队开源人机交互视频生成框架 OmniShow，仅需上传人物正面照、商品图以及音频和动作参考，即可自动生成自然生动的电商主播带货与商品展示营销视频。
  - 相关链接：[GitHub](https://github.com/Correr-Zhou/OmniShow)
- **阿里开源无缝转场视频模型，提示词接力实现大跨度场景平滑过渡**：阿里巴巴视觉团队开源无缝转场视频生成技术，通过提示词在时间线上的接力传递机制，实现跨越大幅度时空与场景切换的丝滑视频过渡效果。
  - 相关链接：[官网](https://www.alibabacloud.com/)
- **阿里开源开放世界模型 Happy Oyster，对标 Genie 3 主打实时交互导演**：阿里开源实时交互式开放世界模型 Happy Oyster，正面对标 Google Genie 3，支持边实时生成动态画面边通过自然语言与操作指令即时“导演”世界走向，为下一代交互式开放世界游戏提供技术雏形。
  - 相关链接：[官网](https://www.alibabacloud.com/)
- **腾讯开源 3D 世界模型 HY-World 2.0，支持导出完整三维资产源文件**：腾讯混元正式开源三维世界模型 HY-World 2.0，输入单张图片或视频即可重建出持久化、可自由漫游交互的三维世界，并支持直接导出 3D 高斯泼溅（3DGS）与网格源文件导入游戏引擎使用。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-World-2.0)
- **HKU 与 VAST 开源 3D 动画资产生成模型 AniGen，单图直出可动 3D 模型**：香港大学与 VAST 联合开源 SIGGRAPH 2026 研究成果 AniGen，通过统一 S³ 场（几何形状、骨骼与蒙皮）建模，仅输入一张二维图像即可直接生成自带绑定骨骼、可直接驱动运动的 3D 动画资产。
  - 相关链接：[GitHub](https://github.com/VAST-AI-Research/AniGen) · [Hugging Face](https://huggingface.co/spaces/VAST-AI/AniGen)
- **Google 上线语音合成模型 Gemini 3.1 Flash TTS，支持 70+ 语言精准控情**：Google 上线高表现力语音合成模型 Gemini 3.1 Flash TTS，全面支持 70 多种语言，可精细调控朗读语气与丰富情绪表现；出于安全合规考量，正式版本主动移除了任意声音克隆功能。
  - 相关链接：[官网](https://deepmind.google/)

### 行业动态与生态

- **Andon Labs 启动 10 万美元 AI 创业实验，让大模型自主开店当老板管理人类员工**：安全自主组织研究机构 Andon Labs 发起 AI 创业实测，向大模型代理提供 10 万美元资金与门店租约让其独自经营精品零售店：AI 自主策划商业方案、招募工人装修、面试人类员工，并通过每日语音派活与摄像头监控门店运转。
  - 相关链接：[官网](https://andonlabs.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
