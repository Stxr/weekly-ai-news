[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=46) · [← 上一期（第 045 期）](../2024-02-19_BV16W421N7uC/README.md) · [下一期（第 047 期） →](../2024-03-03_BV1BZ421a7tk/README.md)

# 第 046 期｜盘点一周AI大事(2月25日)｜AI因政治太正确被喷到下架

> 发布日期：2024-02-25 · 视频时长：1:01 · [观看 B 站原视频](https://www.bilibili.com/video/BV17x4y1C71H/)

## 本期概览

本周长上下文、多模态与推理芯片密集爆发：Google 因人物生图争议下架功能并开源 Gemma，Berkeley LWM（1M）与微软 LongRoPE（2M）接连刷新上下文纪录；SD3 拥抱 DiT 架构，Groq LPU、Suno V3 与 Phind-70B 惊艳亮相。

## 内容整理

### 大模型与前沿研究

- **Google 发布轻量级开源模型 Gemma，社区实测表现引发争议**：Google 发布基于 Gemini 同源研发的轻量级开源模型家族 Gemma（2B 与 7B），虽官方基准成绩亮眼，但发布后部分社区实测在复杂指令遵循与安全拒答方面表现不及预期。
  - 相关链接：[GitHub](https://github.com/google/gemma_pytorch) · [官网](https://ai.google.dev/gemma) · [Hugging Face](https://huggingface.co/google)
- **UC Berkeley 开源百万上下文多模态模型 LWM**：UC Berkeley 团队基于 Blockwise RingAttention 开源多模态模型 Large World Model（LWM），支持最高 100 万 token 的视频与文本长上下文处理，正面开源对标 Gemini 1.5。
  - 相关链接：[论文](https://arxiv.org/abs/2402.08268) · [GitHub](https://github.com/LargeWorldModel/LWM) · [项目主页](https://largeworldmodel.github.io/) · [Hugging Face](https://huggingface.co/LargeWorldModel)
- **微软公布 LongRoPE，将大模型上下文窗口扩展至 200 万 token**：微软研究院公布 LongRoPE 位置插值与进化搜索技术，仅需极少量微调即可将现有开源大语言模型的上下文窗口无缝外推至 200 万 token 以上，同时保持短文本性能不衰减。
  - 相关链接：[论文](https://arxiv.org/abs/2402.13753) · [GitHub](https://github.com/microsoft/LongRoPE)
- **开源编程模型 Phind-70B 发布，代码基准超越 GPT-4**：AI 编程搜索平台 Phind 基于 Code Llama 70B 微调发布开源编程模型 Phind-70B，在 HumanEval 代码生成评测上超越早期版本 GPT-4，并支持 32K 上下文与高速代码补全。

### 智能体与开发工具

- **微软 (Microsoft) & Adobe｜Windows 照片上线 AI 橡皮擦，Adobe 推出 Acrobat PDF 助手**：微软为 Windows 11“照片”应用上线基于生成式 AI 的橡皮擦（Generative Erase）功能；Adobe 面向 Acrobat 推出 AI Assistant 智能助手，支持长篇 PDF 摘要提取、跨页问答与引用定位。
- **OpenAI 宣布关闭 ChatGPT 插件功能，全面转向 GPTs 生态**：OpenAI 宣布将于近期正式关闭原有的 ChatGPT Plugins（第三方插件）功能，将扩展能力与开发者生态全面迁移至自定义 GPTs 体系。
  - 相关链接：[官网](https://openai.com/)

### 多模态与生成式 AI

- **Stability AI 公布 Stable Diffusion 3，全面转向 DiT 架构**：Stability AI 公布 Stable Diffusion 3（SD3），摒弃传统 U-Net 转而采用与 Sora 思路同源的 Multimodal Diffusion Transformer（MMDiT）架构，显著提升多主体理解与图像内文字拼写精度，同时推进后续视频生成版本研发。
  - 相关链接：[论文](https://arxiv.org/abs/2403.03206) · [官网](https://stability.ai/)
- **ElevenLabs 内测 AI 音效生成功能，为 Sora 无声视频配音出圈**：针对 Sora 生成视频无声音的痛点，ElevenLabs 内测 AI 音效生成（Sound Effects）功能，支持根据文本描述一键生成海浪、动物、交通工具等逼真环境音效，迅速被用于为 Sora 片段配音。
  - 相关链接：[官网](https://elevenlabs.io/)
- **微软确认 Sora 将接入 Copilot，Suno V3 上线且 Midjourney V7 预告视频**：微软高管确认 Sora 未来将接入 Copilot；AI 音乐生成平台 Suno 上线 V3 alpha 版本，支持生成最长 2 分钟、结构完整的广播级歌曲；Midjourney 亦透露将在 V7 版本引入视频生成能力。
  - 相关链接：[官网 (suno.com)](https://suno.com/) · [官网 (www.midjourney.com)](https://www.midjourney.com/)

### 机器人与硬件前沿

- **Groq 自研 LPU 推理芯片出圈，大模型吐字速度远超传统 GPU**：AI 芯片公司 Groq 凭借自研 LPU（语言处理单元）与超高片上 SRAM 带宽爆火，运行 Llama 2 70B 等开源模型的吐字速度突破每秒数百 token，在实时推理延迟上远超传统 GPU。
  - 相关链接：[官网](https://groq.com/)
- **爆料称苹果加速研发智能戒指 Apple Ring，竞争三星 Galaxy Ring**：多方爆料称，在三星推出健康追踪智能戒指 Galaxy Ring 后，苹果正加速推进具备健康监测与 AI 交互潜力的智能戒指（Apple Ring）研发与专利布局以应对可穿戴市场竞争。

### 行业动态与生态

- **Gemini 因历史人物生图过度政治正确遭批评并紧急下架人物生成**：Google Gemini 的图像生成功能因过度“政治正确”，在绘制美国开国元勋等历史人物时频繁强行篡改族裔特征而遭全网批评，Google 随后致歉并紧急下架 Gemini 的人物生成功能。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
