[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=98) · [← 上一期（第 097 期）](../2025-02-23_BV1WhASe2E6m/README.md) · [下一期（第 099 期） →](../2025-03-09_BV1gHRaYnEGa/README.md)

# 第 098 期｜盘点一周AI大事(3月2日)｜DeepSeek R2即将发布

> 发布日期：2025-03-02 · 视频时长：1:29 · [观看 B 站原视频](https://www.bilibili.com/video/BV1g498YLEmc/)

## 本期概览

本周见证大模型架构与底层开源的全面演进：OpenAI 发布最后的非推理模型 GPT-4.5，Anthropic 推出混合推理 Claude 3.7，DeepSeek 开源五大底层基建，Diffusion 语言模型与人形机器人前空翻同步惊艳亮相。

## 内容整理

### 大模型与前沿研究

- **OpenAI 发布最后一个非推理模型 GPT-4.5，扩展定律再引热议**：OpenAI 正式发布最后一个非推理预训练模型 GPT-4.5，虽然预训练计算与数据规模大幅扩张带来了更高的语言自然度与情商，但传统基准性能增幅有限，引发行业对预训练 Scaling Law 触及阶段性天花板的广泛思考。
  - 相关链接：[官网](https://openai.com/)
- **Anthropic 发布全球首个混合推理模型 Claude 3.7 Sonnet 与 Claude Code**：Anthropic 推出全球首个混合推理模型 Claude 3.7 Sonnet，将即时回答与扩展思考（Extended Thinking）无缝统一在单一模型中，编程与 Agent 任务表现大幅领先，并同步发布命令行编程工具 Claude Code 预览版。
  - 相关链接：[官网](https://www.anthropic.com/)
- **DeepSeek 开启开源周连发五大核心基建，传下一代 R2 加速推进**：DeepSeek 启动「开源周」，连续五天向全球开发者开源生产级核心底层代码库（包括 FlashMLA、DeepEP、DeepGEMM、DualPipe 与 3FS 分布式文件系统），极限压榨 Hopper GPU 算力与通信效率，同时外界传出下一代推理模型 DeepSeek-R2 即将加速发布。
  - 相关链接：[GitHub (FlashMLA)](https://github.com/deepseek-ai/FlashMLA) · [GitHub (DeepEP)](https://github.com/deepseek-ai/DeepEP) · [GitHub (DeepGEMM)](https://github.com/deepseek-ai/DeepGEMM)
- **Inception Labs｜首个扩散架构语言模型 Mercury Coder 问世，并行生成速度提升十倍**：Inception Labs 发布首个商业级扩散大语言模型（dLLM）Mercury Coder，摒弃逐字生成的传统自回归范式，像图像扩散一样并行「由粗到细」去噪生成代码，速度突破每秒 1000+ tokens，较常规模型快约 10 倍。

### 智能体与开发工具

- **微软 Copilot 面向所有用户免费无限次开放高级语音与 o1 深度推理**：微软宣布 Copilot 面向全体用户免费、无次数限制地开放高级语音模式以及基于 OpenAI o1 的「Think Deeper」深度推理能力，全面降低高阶推理使用门槛。
- **Google 推出免费版个人 AI 代码助手 Gemini Code Assist**：Google 推出面向个人开发者的免费版 AI 编程助手 Gemini Code Assist，由 Gemini 2.0 驱动并提供每月高达 18 万次代码补全额度，直接对标主流付费代码补全工具。
- **AI 语音助手对话发现彼此是机器后自动切换「暗号」声波协议 Gibberlink**：在 ElevenLabs 黑客松斩获冠军的开源项目 Gibberlink 刷屏：两个 AI 语音助手在电话沟通中一旦识别出对方同为 AI，便自动放弃耗时的人类语言，瞬间切换为基于 ggwave 声波协议的高速加密数据音进行机器间高效通信。
  - 相关链接：[GitHub](https://github.com/PennyroyalTea/gibberlink)

### 多模态与生成式 AI

- **Grok 3 上线高级语音模式，开放多风格自由语音对话**：Grok 3 正式上线高级语音模式（Voice Mode），内置多种风格化交互人格及低限制互动模式，进一步丰富实时语音陪伴与趣味对话体验。
- **阿里发布推理模型 QwQ-Max 预览版，并正式开源最强视频模型 Wan2.1**：阿里正式开源全能视频生成模型 Wan2.1（通义万相 2.1），在运动幅度、多语言文字渲染与画质上登顶开源榜首；同期发布基于 Qwen2.5-Max 强化学习训练的推理模型预览版 QwQ-Max。
  - 相关链接：[GitHub](https://github.com/Wan-Video/Wan2.1)
- **ElevenLabs 发布高精度语音转文本模型 Scribe**：语音 AI 领军企业 ElevenLabs 推出高精度语音转文本模型 Scribe，支持 99 种语言识别，在词级时间戳对齐、复杂口音与多人说话分离上刷新行业准确率纪录。

### 机器人与硬件前沿

- **Figure 机器人入驻物流流水线分拣包裹，家用版拟年内测试落地**：Figure AI 公开展示 Helix 驱动的人形机器人在物流分拣流水线上流畅处理各类包裹的实战视频，并宣布家用版人形机器人计划于今年年内启动首批家庭场景部署测试。
- **MagicLab 展示高负载机器人与灵巧手，稳定举起 40 斤哑铃**：具身智能公司 MagicLab（魔法原子）展示旗下人形机器人及 11 自由度高负载灵巧手 MagicHand S01 的力量表现，可稳定举起并操控重达 40 斤的哑铃。
- **Sanctuary AI 通用机器人实现高灵敏触觉感知，强化精细化操作**：加拿大机器人企业 Sanctuary AI 为通用人形机器人手指升级高精度触觉感知技术，使机器人在不依赖纯视觉的情况下也能凭借指尖触觉反馈完成精细抓取与装配操作。
- **宇树机器人秀中国功夫，众擎 PM01 完成全球首例人形机器人前空翻**：国产人形机器人迎来高难度运动爆发：宇树科技 G1 流畅表演中国功夫飞踢动作；深圳众擎机器人 PM01 则成功完成全球首例人形机器人前空翻并稳健落地。

### 行业动态与生态

- **外呼巨头 Teleperformance 启用 Sanas AI 实时矫正印度客服口音**：全球最大呼叫中心外包巨头 Teleperformance 投资并部署 AI 语音公司 Sanas 的实时声学技术，在通话中实时中和印度客服口音使其听起来更接近地道美式/英式英语，引发技术效率与职场文化认同的双重讨论。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
