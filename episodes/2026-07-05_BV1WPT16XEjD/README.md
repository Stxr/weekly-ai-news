[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=168) · [← 上一期（第 167 期）](../2026-06-28_BV1KeTu64EQg/README.md) · [下一期（第 169 期） →](../2026-07-12_BV14EN36tEsU/README.md)

# 第 168 期｜盘点一周AI大事(7月5日)｜Fable 5回归

> 发布日期：2026-07-05 · 视频时长：2:56 · [观看 B 站原视频](https://www.bilibili.com/video/BV1WPT16XEjD/)

## 本期概览

本周 Anthropic 向公众开放 Claude Fable 5 并推出科研智能体 Claude Science；ComfyUI 接入 MCP，开源生态涌现 Agents A1、ASASR 与多款视觉创作模型。

## 内容整理

### 大模型与前沿研究

- **「Claude Fable 5」正式向公众开放，1/4 自由职业项目超越人类专家**：Anthropic 解除限制并正式向公众开放 Mythos 级别的旗舰大模型 Claude Fable 5。新版本强化了安全护栏，涉及网络安全与生物等敏感编程请求会拒绝或回退至 Opus 水平，重构与调试能力有所收紧，但写作与文档能力小幅提升；其定价高昂（200 美元订阅额度消耗极快并即将切换按量计费），第三方实测显示 Fable 5 在约 1/4 的自由职业任务上超越人类专家。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 推出零样本表格预测基础模型「TabFM」**：Google Research 推出零样本表格数据基础模型 TabFM，将整张表格作为上下文输入直接进行分类与回归预测，无需人工特征工程或超参调优即可对标传统树模型。
  - 相关链接：[GitHub](https://github.com/google-research/tabfm)
- **InternScience 开源 SOTA 智能体小模型「Agents A1」35B**：InternScience 开源 35B 参数 MoE 智能体小模型 Agents-A1，专为长程工具调用、搜索与工程任务优化，支持在复杂多步执行中边做边自我纠错，多项基准跑分击败更大参数量模型。
  - 相关链接：[Hugging Face](https://huggingface.co/InternScience/Agents-A1) · [论文](https://arxiv.org/abs/2606.30616)

### 智能体与开发工具

- **Anthropic 推出全流程科研智能体「Claude Science」**：Anthropic 推出科研智能体工作台 Claude Science，打通文献检索、数据分析、图表绘制与论文撰写全流程，将传统科研人员数年的工作周期大幅压缩至数周。
  - 相关链接：[官网](https://www.anthropic.com/)
- **智谱上线国际版 Agent 编程环境「Z Code」，支持第三方模型接入**：智谱 AI 正式上线 Agentic 编程环境 Z Code 国际版，由 GLM 系列旗舰开源模型原生驱动并支持接入第三方模型，为开发者提供类似 Codex 的长程自动化开发体验。
  - 相关链接：[官网](https://zcode.z.ai)
- **Meta 开源 AI 友好型 UI 设计系统「Astryx」**：Meta 开源内部服务上万个应用的 React 与 StyleX 设计系统 Astryx，内含 150 余个高可访问性组件并原生支持 MCP 协议，使 Codex、Cursor 等编码智能体可直接依据规范生成高颜值 React 应用。
  - 相关链接：[官网](https://ai.meta.com/)
- **Cursor 推出移动端应用，支持手机随时给 AI 派活**：AI 编程工具 Cursor 推出移动端应用，支持开发者通过手机随时向后台编码智能体派发任务与查看代码执行进度。
- **ComfyUI 官宣接入 MCP 协议「Comfy MCP」，AI 可自动搭节点跑工作流**：ComfyUI 官方发布本地与云端 MCP 服务器（comfy-mcp / comfy-cloud-mcp），使 Claude、Cursor 等智能体可直接检索模型、自动搭建节点连线并调度图像、视频与 3D 工作流。
  - 相关链接：[GitHub](https://github.com/Comfy-Org/comfy-mcp) · [GitHub (Cloud)](https://github.com/Comfy-Org/comfy-cloud-mcp)
- **研究员开源面向 Codex 的工程制图技能「CAD Skills」**：开源开发者推出面向 Codex 等编码智能体的 CAD 工程制图技能包「CAD Skills」，用户只需描述工程需求即可驱动智能体自动完成高精度二维与三维工程图纸绘制。

### 多模态与生成式 AI

- **Google 上线对话式视频编辑模型，一句话生成复杂特效**：Google 上线新一代强力视频编辑模型，用户仅通过自然语言对话即可对视频执行对象消除、风格特效与镜头控制等精细化编辑操作。
- **Google｜NotebookLM 上线「AI 视频解说」，一键将资料转为科普视频**：Google NotebookLM 升级并上线 AI 视频解说功能（Video Overviews），用户上传文档或资料后即可自动生成结构清晰、画面生动的知识讲解短视频。
- **开源研究｜Kimi 与千问研究员开源乐谱视觉模型，可直接将乐谱转为 MIDI**：来自 Kimi 与通义千问团队的研究人员联合开源乐谱视觉理解模型，能够真正识别乐谱上的音符与旋律结构，并直接将乐谱图像转换为可编辑播放的 MIDI 音乐文件。
- **开源研究｜研究员开源免重训 20 倍极速生图框架**：研究团队开源通用极速生图加速框架，无需对原模型进行重新训练即可为各类图像生成模型提速高达 20 倍，且生成画质几乎无明显折损。
- **研究员开源 SOTA 图像超分模型「ASASR」，精准还原高频细节**：研究团队开源 ICML 2026 图像超分模型 ASASR（基于 FLUX.1-dev 与 Sobolev 频率加权对抗 DPO 优化），结合 OCR 文本识别、几何结构约束与对抗生成技术精准还原真实高频细节，克服传统超分伪影失真问题。
  - 相关链接：[论文](https://arxiv.org/abs/2605.23264) · [GitHub](https://github.com/wafer-bob/ASASR) · [Hugging Face](https://huggingface.co/wafer-bob/ASASR)
- **复旦大学 & StepFun｜研究员开源实时拍照辅助模型「ShutterMuse」**：复旦大学与 StepFun 研究人员开源基于 Qwen-VL 的实时拍照辅助多模态模型 ShutterMuse，能够在拍摄现场实时为摄影师提供取景构图建议并指导模特调整 Pose。
- **研究员开源交互式重新打光模型「Sun Direction LoRA」**：开源社区发布交互式重新打光模型 Sun Direction LoRA，用户只需在界面上拖拽参考球角度即可精准控制图片中太阳光源的方向、高度与阴影光效。
  - 相关链接：[Hugging Face](https://huggingface.co/eric-venti-seeds/Sun-Direction-Lora-Flux2Klein9B) · [在线体验](https://huggingface.co/spaces/linoyts/sun-direction-flux2-klein)
- **开源研究｜研究员开源实拍级物理材质 3D 重建模型**：研究团队开源专注于物理材质还原的 3D 重建模型，仅通过数张实拍照片即可高保真重建物体几何形态与表面材质属性，便于快速构建工业级数字孪生资产。
- **Fish Audio 上线新一代顶级语音模型，支持免费实时对话与克隆**：Fish Audio 上线新一代高表现力语音模型，支持高精度零样本声音克隆与超低延迟实时语音对话，并向开发者开放免费调用额度。

### 机器人与硬件前沿

- **优必选发布高拟真情感陪伴机器人「U1」，可识别 20 余种人类情绪**：优必选在深圳正式发布全尺寸仿生情感陪伴机器人 U1 系列，拥有超真实仿生皮肤触感与 88 个自由度，可识别 20 多种人类微表情与情绪，凭借跨越恐怖谷效应的拟真体验，其预订量已超越宇树同类产品。
- **Meta 推出无创脑电波解码模型「Brain2QWERTY v2」**：Meta 发布非侵入式脑机解码模型 Brain2QWERTY v2，将训练数据规模扩大 10 倍，无需任何开颅或植入芯片即可通过 MEG/EEG 脑电信号高准确率解码自然语言文本。
  - 相关链接：[GitHub](https://github.com/facebookresearch/brain2qwerty) · [官网](https://ai.meta.com/)

### 行业动态与生态

- **OpenAI 提议 AI 巨头向国家上交 5% 股权换取 UBI 与发展通行证**：OpenAI 提议所有 AI 巨头向国家上交 5% 的股权，以建立类似全民基本收入（UBI）的利益分配机制，从而换取社会对 AI 持续演进的监管通行证。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
