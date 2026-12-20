[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=28) · [← 上一期（第 027 期）](../2023-10-15_BV1Hu411T715/README.md) · [下一期（第 029 期） →](../2023-10-29_BV1dQ4y1H7KH/README.md)

# 第 028 期｜盘点一周AI大事(10月22日)｜GPT4比GPT3.5速度更快

> 发布日期：2023-10-22 · 视频时长：1:27 · [观看 B 站原视频](https://www.bilibili.com/video/BV1GC4y137qT/)

## 本期概览

本期聚焦推理加速、底层硬件与多模态效率突围：GPT-4 响应速度反超 GPT-3.5，但 OpenAI 内部替代项目 Arrakis 被叫停；Google 发布 5B 轻量化多模态模型 PaLI-3，IBM 公布类脑芯片 NorthPole；NVIDIA 推出 Windows 版 TensorRT-LLM 并联手富士康建 AI 工厂，Figure 01 首秀双足行走。

## 内容整理

### 大模型与前沿研究

- **DALL-E 3 向 ChatGPT Plus 全量开放，GPT-4 响应速度反超 GPT-3.5**：DALL-E 3 正式向全体 ChatGPT Plus 用户开放使用；与此同时，GPT-4 的响应与生成速度经过后台优化已大幅提速并赶超 GPT-3.5，缓解了此前高延迟的使用痛点。
  - 相关链接：[官网](https://openai.com/)
- **OpenAI 关停 GPT-4 低成本替代项目 Arrakis，微软表示失望**：报道称 OpenAI 已关闭内部代号为“Arrakis”的新型替代模型项目，该模型原计划以更稀疏高效的架构降低 ChatGPT 运行成本，但因未能达到预期效能指标而遭放弃，合作伙伴微软对此感到失望。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **AI 心灵陪伴助手 Pi 上线实时联网能力**：主打高情商与心灵安抚的对话式 AI 助手 Pi（Personal Intelligence）正式上线实时联网搜索能力，能够在保持共情对话体验的同时获取并引用最新资讯。
  - 相关链接：[官网](https://pi.ai/)
- **NVIDIA 发布 Windows 版 TensorRT-LLM，本地模型推理提速 4 倍**：NVIDIA 正式面向 Windows PC 生态发布开源大模型推理加速库 TensorRT-LLM，通过底层算子与量化优化，可让本地 RTX GPU 运行大语言模型的速度提升高达 4 倍。
  - 相关链接：[GitHub](https://github.com/NVIDIA/TensorRT-LLM)

### 多模态与生成式 AI

- **Google 悄悄测试对标 DALL-E 3 的提示词增强与文本渲染生图能力**：针对 DALL-E 3 在提示词自动改写与图像文字排版上的优势，Google 被曝悄然测试同类生图竞品功能，同样支持利用 AI 自动完善提示词并在图像中精准合成文本。
- **Google 发布 5B 轻量化视觉语言模型 PaLI-3，以小搏大刷新性能**：Google Research 发布 50 亿参数轻量化视觉语言模型 PaLI-3，引入 SigLIP 对比学习视觉编码器，在空间目标定位与视觉文本理解等任务上表现超越十倍参数量的传统大模型，实现更小、更快、更强。
  - 相关链接：[论文](https://arxiv.org/abs/2310.09199) · [GitHub](https://github.com/google-research/big_vision)
- **Midjourney 上线图像放大功能并预告独立新官网**：Midjourney 正式上线全新 2x/4x 图像放大（Upscaler）功能，大幅提升生成画作的分辨率与细节锐度，并预告下周即将上线独立网页版新官网。
  - 相关链接：[官网](https://www.midjourney.com/)
- **YouTube 计划推出明星授权 AI 声音克隆音乐工具**：媒体披露 YouTube 正计划推出合法授权的 AI 声音克隆音乐生成工具，并与主流唱片公司接洽合作，允许创作者使用知名明星歌手的授权声音制作音乐与短视频内容。
- **Morph Studio 等 AI 视频工具推进 1080p 高清视频生成能力**：AI 视频创作领域加速向高画质演进，包括 Morph Studio 等在内的多款新兴视频生成与增强工具相继推进 1080p 高清视频输出能力，显著提升成片观感。
  - 相关链接：[官网](https://www.morphstudio.com)
- **PlayHT 发布超低延迟文本转语音模型 PlayHT 2.0 Turbo**：AI 语音生成平台 PlayHT 正式发布 PlayHT 2.0 Turbo 模型，将文本转语音（TTS）端到端响应延迟压缩至 300 毫秒以内，主打极速实时对话式语音合成。

### 机器人与硬件前沿

- **IBM 公布受人脑启发的低功耗高速 AI 芯片 NorthPole**：IBM 在《科学》（Science）杂志公布受人脑启发的 AI 推理原型芯片 NorthPole，采用 12nm 工艺将计算与片上存储深度融合以消除片外内存瓶颈，速度更快且能效比远超传统芯片。
- **人形机器人 Figure 01 首次公开展示动态双足行走**：人形机器人公司 Figure AI 首次公开展示其通用人形机器人 Figure 01 的动态双足行走能力，在立项仅 12 个月内实现平稳迈步，致力于将通用人形机器人带入日常生活与工业现场。
  - 相关链接：[官网](https://www.figure.ai/)

### 行业动态与生态

- **Claude 开放至 95 个国家，同时遭环球音乐起诉歌词版权侵权**：Anthropic 宣布将 Claude 聊天机器人正式上线至全球 95 个国家和地区；与此同时，环球音乐集团等唱片出版商起诉 Anthropic 在训练及输出过程中侵权使用受版权保护的歌词。
  - 相关链接：[官网](https://www.anthropic.com/)
- **NVIDIA 与富士康联手建立面向制造与自动驾驶的“AI 工厂”**：NVIDIA 与富士康宣布强强联合建设新一代“AI 工厂”（AI Factories），利用 NVIDIA 算力与软件栈为自动驾驶汽车、工业机器人及智能制造系统提供规模化 AI 训练基地。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
