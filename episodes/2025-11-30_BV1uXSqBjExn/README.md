[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=137) · [← 上一期（第 136 期）](../2025-11-23_BV1kxUMB7Euh/README.md) · [下一期（第 138 期） →](../2025-12-07_BV1kUmABPECG/README.md)

# 第 137 期｜盘点一周AI大事(11月30日)｜AI自己剪片子

> 发布日期：2025-11-30 · 视频时长：2:17 · [观看 B 站原视频](https://www.bilibili.com/video/BV1uXSqBjExn/)

## 本期概览

Anthropic 推出突破 SWE-bench 80% 关口的 Claude Opus 4.5，DeepSeek 开源奥数金牌级推理模型 DeepSeek-Math-V2；多模态与具身智能同步爆发，FLUX.2、Z-Image、Vidi2 与开源家用机器人 AlohaMini 密集亮相。

## 内容整理

### 大模型与前沿研究

- **Anthropic 发布强编码模型 Claude Opus 4.5，SWE-bench 首次突破 80%**：Anthropic 发布旗舰编码与通用模型 Claude Opus 4.5，编程能力大幅领先，在 SWE-bench 软件工程基准测试中首次突破 80% 创下纪录，综合智力紧追 Gemini 3，同时 API 定价下调 70%。
  - 相关链接：[官网](https://www.anthropic.com/)
- **DeepSeek 开源数学推理模型 DeepSeek-Math-V2，达奥数金牌水平**：DeepSeek 开源新一代数学推理模型 DeepSeek-Math-V2，强化自验证定理证明能力，在国际数学奥林匹克（IMO）竞赛级推理中达到金牌水平，性能追平闭源旗舰 Gemini。
  - 相关链接：[GitHub](https://github.com/deepseek-ai/DeepSeek-Math-V2) · [Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2)

### 智能体与开发工具

- **微软开源本地计算机操作智能体 Fara-7B**：微软开源轻量级计算机操作智能体 Fara-7B，能够直接理解屏幕截图并操控键盘与鼠标执行复杂网页及桌面任务，支持本地化部署，助力打造个人桌面端自主助手。
  - 相关链接：[GitHub](https://github.com/microsoft/fara) · [Hugging Face](https://huggingface.co/microsoft/Fara-7B)
- **开源图像地理定位智能体 GeoVista，结合细节放大与联网检索识地**：研究团队开源图像地理定位推理智能体 GeoVista，能够在推理过程中自主调用图像细节放大与网络搜索工具交叉验证线索，仅凭一张照片即可精准查出拍摄地点。
- **Edison Scientific 推出科学数据分析智能体 Edison Analysis**：Edison Scientific 推出科学数据分析智能体 Edison Analysis，能够在 Jupyter 环境中自主完成数据清洗、统计建模与可视化绘图，并导出可审计的完整科研分析报告。
- **吴恩达团队推出 AI 论文评审智能体，投稿前可预审并给出改进建议**：吴恩达团队基于真实学术同行评审数据推出 AI 论文评审智能体，评审水平接近人类专家；研究者可在投稿前上传论文手稿，快速获取模拟审稿报告与针对性修改建议。
- **AI 自动化页面测试员智能体发布，自动编写用例并执行点击测试**：研究团队推出自动化网页测试智能体，能够根据产品界面自主编写测试用例并模拟用户点击操作页面，大幅减少手工编写和维护测试脚本的工作量。

### 多模态与生成式 AI

- **Black Forest Labs 推出开源图像模型 FLUX.2，最高支持 400 万像素输出**：Black Forest Labs 推出新一代开源图像生成模型 FLUX.2，将视觉语言模型（VLM）与空间推理能力相融合，具备更强的世界知识与空间结构理解力，最高可输出 400 万像素超清图像。
  - 相关链接：[GitHub](https://github.com/black-forest-labs/flux2) · [Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev)
- **阿里开源高画质图像模型 Z-Image，16GB 显存可运行**：阿里通义团队发布 6B 参数开源图像模型 Z-Image（开源版 Nano Banana 平替），具备丰富的世界知识与人物识别能力，生图速度快、画质高且无审核限制，仅需 16GB 显存即可本地运行。
  - 相关链接：[GitHub](https://github.com/Tongyi-MAI/Z-Image) · [Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image)
- **腾讯发布开源音视频协同生成模型 Harmony，支持声音克隆与口型同步**：腾讯联合上海交通大学发布开源音视频联合生成模型 Harmony（开源版 Veo 3 平替），支持从视频生成配套音频及从音频反向生成视频的双向跨模态生成，并支持高保真声音克隆与口型同步。
  - 相关链接：[GitHub](https://github.com/sjtuplayer/Harmony)
- **字节跳动开源 AI 视频剪辑大模型 Vidi2，长视频一键成短片**：字节跳动智能创作团队开源 AI 视频理解与剪辑大模型 Vidi2，能够理解文字及视频素材主题并精准时空定位，自动生成吸睛钩子与剪辑脚本，将长视频直接剪辑为竖屏短片。
  - 相关链接：[GitHub](https://github.com/bytedance/vidi)
- **腾讯开源 1B 参数端到端 OCR 模型 HunyuanOCR**：腾讯混元团队开源 1B 参数端到端 OCR 专用模型 HunyuanOCR，可高精度识别复杂手写数学公式与版面表格，并直接结构化输出为规范文档。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HunyuanOCR) · [Hugging Face](https://huggingface.co/tencent/HunyuanOCR)
- **头皮图像脱发诊断模型｜30 万张头皮图像训练出 AI 脱发诊断模型，拍照即可分析原因**：科研团队利用 30 万张真实头皮图像训练出脱发辅助诊断模型，用户拍摄头皮照片即可智能分析脱发类型与潜在诱因。

### 机器人与硬件前沿

- **Limaxx 推出户外登山伴侣机器人，可自主搬运重物辅助登顶**：Limaxx 推出面向户外场景的登山伴侣机器人，能够在复杂山地路况下承担重物搬运任务，减轻徒步登山者的负重负担。
- **RAI Institute 研发高动态棒球陪练机器人，实力接近顶尖高中生**：RAI Institute（Robotics and AI Institute）研发出高动态反应棒球陪练机器人，具备低延迟感知与挥棒、投接球控制能力，实战表现接近顶尖高中生选手水平。
- **香港科技大学 / AnyShot｜港科大训练出首个会打篮球的机器人，通过人类视频自主习得球技**：香港科技大学研究团队通过观察人类运动视频，训练出首个自主学会打篮球的机器人系统，能够执行运球、转身与多角度投篮等连贯体育动作。
- **工程师开源低成本家用机器人 AlohaMini，600 美元即可 3D 打印组装**：工程师开源低成本双臂移动家用机器人 AlohaMini 的全套硬件图纸与控制代码，采用 3D 打印结构与垂直升降设计，约 600 美元即可组装一台可完成日常家务操作的机器人。
  - 相关链接：[GitHub](https://github.com/liyiteng/AlohaMini)

### 行业动态与生态

- **ChatGPT 迎三周年，OpenAI 预告下一代模型 Shallotpeat 与首款硬件定版**：ChatGPT 迎来诞生三周年里程碑。面对 Gemini 3 带来的竞争压力，Sam Altman 预告下一代大模型 Shallotpeat 将重夺性能王座，并透露首款 ChatGPT 专属硬件设备已完成定版，定位为 iPhone 级变革性产品。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
