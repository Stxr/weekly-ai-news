[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=13) · [← 上一期（第 012 期）](../2023-06-04_BV11P411D76k/README.md) · [下一期（第 014 期） →](../2023-06-18_BV1sa4y1w7wt/README.md)

# 第 013 期｜盘点一周AI大事(6月11日)｜AI正在加剧各行业人类下岗

> 发布日期：2023-06-11 · 视频时长：1:46 · [观看 B 站原视频](https://www.bilibili.com/video/BV1GP411B7Mk/)

## 本期概览

本周微软开源学习 GPT-4 推理过程的 Orca，DeepMind AlphaDev 发现更快排序算法，智源与上海 AI Lab 推出国产开源大模型，Meta 开源 MusicGen 与 Runway Gen-2 开放亦点亮多模态生态。

## 内容整理

### 大模型与前沿研究

- **微软发布开源模型 Orca：渐进式学习 GPT-4 推理过程**：微软提出“解释微调”与渐进式学习框架，发布 130 亿参数开源模型 Orca。该模型不仅学习 GPT-4 的最终输出，更吸收其分步推理轨迹，在复杂推理基准测试中显著缩小学生模型与大模型的能力差距。
  - 相关链接：[论文](https://arxiv.org/abs/2306.02707)
- **DeepMind AlphaDev 用强化学习发现更快排序算法并合入 C++ 标准库**：DeepMind 研究成果登上《Nature》，将汇编级算法优化建模为单人博弈，通过强化学习发现了比人类多年优化版本更快的短序列排序与哈希算法，并已合入 LLVM 标准 C++ 库 `libc++`。
  - 相关链接：[GitHub](https://github.com/google-deepmind/alphadev)
- **智源研究院发布开源可商用大模型“悟道·天鹰”**：北京智源研究院发布中英文双语大模型“悟道·天鹰（Aquila）”，采用开源可商用协议，依托 FlagAI 开源生态提供从训练到推理的完整基础模型能力。
  - 相关链接：[GitHub](https://github.com/FlagAI-Open/FlagAI) · [Hugging Face (BAAI)](https://huggingface.co/BAAI) · [Hugging Face (aquila-6698657124de09d10cd7a83f)](https://huggingface.co/collections/BAAI/aquila-6698657124de09d10cd7a83f)
- **上海人工智能实验室发布“书生·浦语”大模型**：上海人工智能实验室发布“书生·浦语（InternLM）”大模型，在多项中文学科与综合知识评测中展现强劲实力，综合得分超越 GPT-3.5。
  - 相关链接：[GitHub](https://github.com/InternLM/InternLM) · [Hugging Face](https://huggingface.co/internlm)

### 智能体与开发工具

- **WordPress、Glean 与 Zoom IQ 等主流办公工具全面接入 AI 助手**：办公与内容工具密集升级：WordPress 推出内置区块编辑器的 Jetpack AI 写作助手；企业搜索独角兽 Glean 发布结合内部权限体系的 AI 助手；Zoom IQ 上线自动会议总结功能；Instagram 也被曝正在内测聊天 AI 并筹备文本社交新产品。
  - 相关链接：[官网 (jetpack.com)](https://jetpack.com/) · [官网 (www.glean.com)](https://www.glean.com/) · [官网 (www.zoom.com)](https://www.zoom.com/)

### 多模态与生成式 AI

- **Meta 开源文本生成音乐模型 MusicGen**：Meta 在 AudioCraft 框架下开源文本生成音乐模型 MusicGen，支持根据文字描述与参考旋律生成高质量连贯音乐，降低 AI 音乐创作的开源复现门槛。
  - 相关链接：[GitHub](https://github.com/facebookresearch/audiocraft)
- **Stability AI 上线画面无限延展工具 Uncrop**：Stability AI 在 Clipdrop 平台上架 Uncrop 工具，支持对任意图像四周进行无缝 AI 外扩重绘，自由调整画幅比例并补全背景细节。
  - 相关链接：[官网](https://clipdrop.co/uncrop)
- **Runway Gen-2 正式开放公众使用**：Runway 正式向公众开放新一代多模态视频生成模型 Gen-2，支持文生视频、图生视频及风格迁移，推动 AI 视频生成走向大众化创作。
  - 相关链接：[官网](https://runwayml.com/)
- **Stable Diffusion + ControlNet 艺术二维码走红开源社区**：开源社区创作者结合 Stable Diffusion 与 ControlNet，将可正常扫码识别的二维码融入国风、动漫与建筑艺术画作中引发病毒式传播，并迅速催生专用于二维码生成的 ControlNet 微调权重。
  - 相关链接：[Hugging Face](https://huggingface.co/DionTimmer/controlnet_qrcode-control_v1p_sd15)
- **Adobe Express 上线 AI 创作功能，Tafi 推出文本生成 3D 角色**：Adobe Express 上线集成生成式 AI 的设计功能，支持零门槛创作海报与短视频；3D 内容平台 Tafi 亦推出文本生成可绑定 3D 角色工具，对接主流 3D 引擎管线。
  - 相关链接：[官网](https://www.adobe.com/)

### 机器人与硬件前沿

- **剑桥大学研发“看视频学做菜”的智能烹饪机器人**：剑桥大学研究团队研发出具备“看视频学做菜”能力的烹饪机器人，通过计算机视觉解析人类示范视频中的食材与动作步骤，自主复现多道菜品制作。

### 行业动态与生态

- **OpenAI / a16z / 就业与监管观察｜AI 乐观与悲观派激辩，政务提效、就业冲击与内容合规同步升温**：Sam Altman 预测十年内或迎超级智能，a16z 创始人 Marc Andreessen 则发文反驳 AI 末日论；日本横须贺市试点 ChatGPT 政务办公预计年省 2.3 万小时，麦肯锡半数员工已启用 AI，美 5 月裁员中约 4000 岗位与 AI 相关；同时美政客 AI 攻讦广告、欧盟内容标识要求及 ChatGPT 诽谤诉讼凸显合规挑战。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
