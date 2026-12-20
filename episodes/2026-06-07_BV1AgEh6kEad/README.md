[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=164) · [← 上一期（第 163 期）](../2026-05-31_BV1eFVS6YEat/README.md) · [下一期（第 165 期） →](../2026-06-14_BV1HXJA6AEQX/README.md)

# 第 164 期｜盘点一周AI大事(6月7日)｜GPT5.6内测

> 发布日期：2026-06-07 · 视频时长：2:43 · [观看 B 站原视频](https://www.bilibili.com/video/BV1AgEh6kEad/)

## 本期概览

编码智能体与多模态音频本周齐头并进：OpenAI 启动 GPT-5.6 内测并将 Codex 升级为全能职场代理，英伟达发布 Nemotron 3 Ultra 与 RTX Spark 个人超算，MiniMax、Google、阿里与字节集中放出一批开源多模态与语音模型。

## 内容整理

### 大模型与前沿研究

- **GPT-5.6 开启内部测试，视觉与前端美学大幅提升**：OpenAI 新一代模型 GPT-5.6 正式启动内部测试，重点强化多模态视觉理解与前端 UI 美学生成表现，为夏季多方旗舰模型同台竞技蓄力。
  - 相关链接：[官网](https://openai.com/)
- **MiniMax 开源百万上下文旗舰模型 MiniMax M3**：MiniMax 开源新一代稀疏注意力 MoE 旗舰模型 MiniMax M3，原生支持 100 万 Token 超长上下文与多模态理解，代码生成与长程任务能力在开源模型中紧随 Claude 第一梯队。
- **英伟达开源高速混合架构大模型 Nemotron 3 Ultra**：采用 550B 总参数（55B 激活参数）Transformer-Mamba 混合 LatentMoE 架构并支持 1M 上下文，兼顾高推理速度与长程稳定性，专为长时间驱动智能体干活而优化。
  - 相关链接：[Hugging Face](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) · [GitHub](https://github.com/NVIDIA-NeMo/Nemotron)
- **Google 开源 16GB 显存可跑的多模态小模型 Gemma 4**：发布端侧原生多模态开源小模型 Gemma 4（12B 级），采用无独立编码器设计，仅需 16GB 显存即可在消费级设备本地原生处理图像、音频与视频输入。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **OpenAI｜Codex 升级全能职场智能体，上线 Sites 与 iOS 插件**：OpenAI 宣布 Codex 从代码助手战略升级为全能职场智能体，推出六大职业专属插件；同步上线 Sites 建站能力支持文档转交互网页并一键部署，以及可直接预览调试手机应用的 iOS 开发插件。
  - 相关链接：[官网](https://openai.com/)

### 多模态与生成式 AI

- **Reve 发布先布局后渲染的 4K 图像模型 Reve 2.0**：先通过结构化布局图精确锁定画面元素尺寸、色彩与空间位置，再按“施工图”完成 4K 高清像素渲染，空间可控性与修改精度超越 Nano Banana。
  - 相关链接：[官网](https://reve.com/)
- **Ideogram 发布开源排版生图模型 Ideogram 4.0**：9.3B 参数 DiT 开源权重图像模型，具备多语言文字精准渲染、可编辑文字图层、手动布局控制及透明背景素材直出能力，覆盖海报、摄影与信息图全场景。
  - 相关链接：[官网](https://ideogram.ai/) · [Hugging Face](https://huggingface.co/ideogram-ai/ideogram-4-nf4)
- **Tripo 开源单图生成 3D 高斯模型 TripoSplat**：支持从单张 2D 图片直接生成密度可控的高保真 3D 高斯泼溅模型，输出资产可直接应用于网页互动动画、游戏建模与 3D 打印。
  - 相关链接：[GitHub](https://github.com/VAST-AI-Research/TripoSplat) · [Hugging Face](https://huggingface.co/VAST-AI/TripoSplat)
- **阿里发布实时直播数字人模型 StreamChar**：采用 LLM 语义编排与联合音视频 DiT 解耦架构，仅凭提示词即可实时控制数字人做出指定动作并口播台词，适配电商直播带货、虚拟主播与漫剧制作。
  - 相关链接：[项目主页](https://humanaigc.github.io/StreamChar_page/) · [论文](https://arxiv.org/abs/2605.25659)
- **字节开源多模态统一视频模型 Bernini**：定位“开源版 Gemini Omni”，将多模态语义规划与 DiT 渲染器结合，单个模型搞定视频生成、风格复刻与全能对象参考编辑。
  - 相关链接：[GitHub](https://github.com/bytedance/Bernini) · [Hugging Face](https://huggingface.co/ByteDance/Bernini-Diffusers) · [论文](https://arxiv.org/abs/2605.22344)
- **字节参与开源原始波形语音合成模型 WavTTS**：跳过传统 VAE 与频谱解码步骤，直接在原始波形空间基于流匹配 DiT 建模，支持零样本声音克隆，仅需数秒音频样本即可高保真复刻人声。
  - 相关链接：[GitHub](https://github.com/cwx-worst-one/WavTTS) · [Hugging Face](https://huggingface.co/worstchan/WavTTS) · [论文](https://arxiv.org/abs/2606.03455)
- **开源高情绪表现力实时语音模型 Miso One**：8B 参数低延迟实时对话语音合成模型（首包延迟约 110ms），具备高拟真度的情感张力表达与单样本音色克隆能力。
  - 相关链接：[GitHub](https://github.com/MisoLabsAI/MisoTTS) · [Hugging Face](https://huggingface.co/MisoLabs/MisoTTS)
- **Boson AI｜开源导演级语音控制模型 Higgs Audio v3**：支持超百种语言的文本到音频基座模型，提供行内精细化语音控制标签，用户可像导演一样自由调控语速、情绪、音调与戏剧化表现。
  - 相关链接：[GitHub](https://github.com/boson-ai/higgs-audio) · [Hugging Face](https://huggingface.co/bosonai/higgs-audio-v3-tts-4b)
- **百度 (ERNIE Research)｜开源音视频原生对齐配音模型 NAVA**：6.3B 参数联合音视频生成与配音模型，采用先对齐再融合的 MMDiT 架构，实现音频与人物口型动作的原生精确同步。
  - 相关链接：[GitHub](https://github.com/ernie-research/NAVA) · [论文](https://arxiv.org/abs/2605.30073)
- **Google 开源实时音乐交互模型 Magenta RealTime 2**：面向端侧低延迟实时流式音乐生成的开源模型（约 200ms 响应），支持文本提示、音频参考与 MIDI 设备实时控制，使 AI 能够像乐器一样参与现场即兴演奏与打碟。
  - 相关链接：[GitHub](https://github.com/magenta/magenta-realtime) · [Hugging Face](https://huggingface.co/google/magenta-realtime-2)

### 机器人与硬件前沿

- **英伟达推出个人 AI 芯片平台 RTX Spark，本地跑 1200 亿参数模型**：推出面向桌面与开发者的个人 AI 超级芯片平台，提供 1 PFLOPS 算力与 128GB 统一内存，可在本地桌面流畅部署 1200 亿参数级大模型，大幅降低本地运行自主 Agent 的成本。
  - 相关链接：[官网](https://www.nvidia.com/)

### 行业动态与生态

- **Anthropic 再发奇点预警：80% 内部代码已由 AI 编写**：Anthropic 发布安全预警称前沿大模型已深度参与自身研发，公司内部约 80% 代码由 AI 编写，AI 正逼近自主设计与自我改进奇点，并再次呼吁行业审慎暂停失控式竞赛。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
