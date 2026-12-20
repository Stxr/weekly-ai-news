[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=170) · [← 上一期（第 169 期）](../2026-07-12_BV14EN36tEsU/README.md) · [下一期（第 171 期） →](../2026-07-26_BV1b5g96fETu/README.md)

# 第 170 期｜盘点一周AI大事(7月19日)｜Kimi K3击败GPT5.6

> 发布日期：2026-07-19 · 视频时长：2:59 · [观看 B 站原视频](https://www.bilibili.com/video/BV1uRK66JEoG/)

## 本期概览

本周开源大模型正式迈入三万亿时代：Kimi K3 与 Thinking Machines Inkling 接连发布，Gemini 3.5 Pro 再次延期；Codex 与 Claude Code 竞相内置浏览器，RoboTTT 与端侧视频模型 MobileWan 同步突破。

## 内容整理

### 大模型与前沿研究

- **Kimi 发布约 3 万亿参数 SOTA 开源大模型「Kimi K3」**：Moonshot AI 发布并即将开源旗舰大模型「Kimi K3」，总参数规模迈入约 2.8T–3T 级别并配备 100 万上下文窗口，基于 Kimi Delta Attention 架构实现在线前端编程能力登顶、综合推理仅次于 Claude 与 GPT 闭源旗舰；该模型更曾独自连续工作 48 小时完成一颗可运行迷你版自身模型的芯片设计与验证。
- **Thinking Machines 开源万亿参数多模态大模型「Inkling」**：Thinking Machines Lab 开源近万亿参数级别（约 975B 总参数 / 41B 激活参数的 MoE 架构）原生多模态大模型「Inkling」，支持文本、图像与音频联合输入，多模态能力对标 Gemini，并开放企业上传自有数据进行定制微调的能力。
- **PrismML 正式发布端侧 1-bit 量化模型「Bonsai 27B」**：PrismML 正式发布采用 1-bit 与三值极限量化技术的开源模型「Bonsai 27B」，在保留约 90% 原始模型能力的前提下实现极致内存压缩，可在 iPhone 等移动端设备上流畅运行并支持多模态理解与智能体工具调用任务。

### 智能体与开发工具

- **Codex 活跃用户破 900 万并上线内置浏览器，Claude Code 同步跟进**：OpenAI 为 Codex 上线内置浏览器功能，支持多标签页与账号登录，既可由 AI 直接读取网页并代为执行跨页面操作，也可当作常规浏览器使用，目前 Codex 活跃用户已突破 900 万；面对竞争，Anthropic 旗下的 Claude Code 亦同步紧急上线内置浏览器功能。
  - 相关链接：[官网 (openai.com)](https://openai.com/) · [官网 (www.anthropic.com)](https://www.anthropic.com/)
- **Bolt 开源可交互网页级 PPT 制作技能「bolt-slides」**：StackBlitz 开源演示文稿制作技能「bolt-slides」，能够让编程智能体生成每页均为独立响应式网页的交互式 PPT，支持嵌入 3D 元素、实时数据可视化与自定义原型，大幅拓展 AI 制作演示文稿的表达上限。
  - 相关链接：[GitHub](https://github.com/stackblitz/bolt-slides)
- **工程师为 Codex 开源视频双语字幕自动生成技能**：社区工程师为 Codex 生态开源自动字幕制作技能，直接向 Codex 发送视频链接即可自动提取音频并生成双语对照字幕，降低音视频本地化处理门槛。
- **工程师开源支持声音克隆的智能体语音交互技能**：社区工程师开源集成语音识别（ASR）与声音克隆能力的智能体语音技能，使 Codex 能够直接听懂语音指令并使用与用户本人高度一致的音色进行实时对话协作。
- **Roblox 上线「Roblox Build」实现一句话生成可玩游戏**：Roblox 正式上线智能体游戏生成工具「Roblox Build」，采用多智能体协作框架，用户只需用自然语言输入一句话创意，即可端到端生成包含 3D 场景、逻辑脚本、UI 与音效在内的可游玩完整游戏。

### 多模态与生成式 AI

- **OpenMOSS 开源实时流式视觉模型「MOSS-VL-Realtime」**：OpenMOSS 联合上海创智学院与复旦大学团队开源实时流式视觉语言模型「MOSS-VL-Realtime」，采用门控交叉注意力架构，支持在观看连续视频流的同时低延迟生成文字回复，并具备主动静默、多轮打断与动态纠错能力，适用于安防巡检及视频陪练场景。
  - 相关链接：[GitHub](https://github.com/OpenMOSS/MOSS-VL)
- **英伟达开源图像解码与超分模型「PiD 1.5」**：英伟达开源像素扩散解码与图像超分模型「PiD 1.5」，将潜空间解码与图像超分辨率统一为单步条件扩散过程，可将模糊低清图像重建为 4K 高清画质并有效去除生成模型的“AI 塑料感”，已适配 FLUX 与 Qwen-Image 等主流模型。
  - 相关链接：[GitHub](https://github.com/nv-tlabs/PiD) · [Hugging Face](https://huggingface.co/nvidia/PiD)
- **开源研究｜开源高精度图像抠图模型，支持发丝与透明材质精细分离**：研究人员开源新一代高精度图像抠图模型，能够精细分离人物发丝与透明玻璃等复杂半透明边缘细节，且在普通消费级显卡上即可高效运行，适用于电商商品换背景与摄影人像后期。
- **阿里开源音乐驱动跳舞视频模型「Wan-Dancer-14B」**：阿里 Wan 团队开源音乐驱动跳舞视频生成模型「Wan-Dancer-14B」，采用全局关键帧规划与局部时序细化的分层架构，无需外部动作参考视频，仅凭一张人物肖像与完整音频即可理解全曲节奏并生成分钟级连贯舞蹈视频。
  - 相关链接：[GitHub](https://github.com/Wan-Video/Wan-Dancer) · [Hugging Face](https://huggingface.co/Wan-AI/Wan-Dancer-14B)
- **阿里升级实时直播数字人模型「Wan-Streamer v0.3」**：阿里升级端到端实时音视频交互数字人模型至「Wan-Streamer v0.3」，在原有实时通话互动基础上大幅提升画质与动作可控性，支持用户实时控制数字人做出指定动作。
- **Google Vids 上线数字人，Gemini Omni 赋能自然语言视频编辑**：Google Vids 正式上线 AI 个人数字人功能，用户上传自拍照片与语音即可生成虚拟分身用于出演短剧或商务汇报；同时 Google 推出原生多模态模型「Gemini Omni」驱动的对话式视频编辑功能，动嘴即可对视频内容进行交互式修改。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 开源 600+ 参数级 3D 捏脸与表情模型「GNM」**：Google 基于 Apache 2.0 协议开源高精度 3D 参数化人体/头部模型「GNM」（Generative Anthropometric Model），提供逾 200 种头部形态与 300 多种面部表情等超过 600 项解耦调节参数，可用于捏造和驱动高保真 3D 数字人。
- **开源研究｜开源跨物种通用动作迁移模型**：研究人员开源新型跨物种动作迁移模型，打破骨骼结构差异限制，支持将不同物种之间的肢体运动与神态动作直接进行高精度复刻迁移。
- **Qualcomm AI Research｜高通开源端侧 3 步极速视频生成模型「MobileWan」**：高通 AI 研究院开源面向移动端的极速视频生成模型「MobileWan」，基于 Wan2.2-5B 通过循环混合注意力、结构化剪枝与步数蒸馏，仅需 3 步推理即可在商用安卓手机端侧生成 5 秒高画质视频。
  - 相关链接：[GitHub](https://github.com/qualcomm-ai-research/mobilewan) · [Hugging Face](https://huggingface.co/Qualcomm-AI-Research/mobilewan) · [论文](https://arxiv.org/abs/2607.06173)
- **Lightricks 开源有声剧级多人对白与混音音频生成模型**：Lightricks 开源新一代音画协同与音频生成模型（LTX 系列），采用非对称双流扩散 Transformer 架构，单句提示词即可生成包含多人对白、环境氛围音、音效及自动混音在内的完整有声剧情片段，服务播客、短剧与游戏对白制作。

### 机器人与硬件前沿

- **英伟达发布机器人长上下文扩展模型「RoboTTT」**：英伟达联合高校发布面向机器人的测试时训练（Test-Time Training）上下文扩展模型「RoboTTT」，利用快速权重在推理时以梯度更新动态记忆，在不增加延迟的情况下将视觉运动上下文长度扩展至 8,000 步（连续记忆从 1 秒提升至 5 分钟），长程任务成功率提升一倍。
  - 相关链接：[项目主页](https://research.nvidia.com/labs/gear/robottt/) · [论文](https://arxiv.org/abs/2607.15275) · [GitHub](https://github.com/lucidrains/robo_ttt)
- **Tornyol 开发出基于超声波相控阵的自主灭蚊机器人**：初创公司 Tornyol 研发出 40 克级自主灭蚊微型无人机，搭载开源「LeSonar2」超声波相控阵雷达（数百颗微型麦克风与 FPGA），通过翼振微多普勒频率精准区分蚊虫与蜜蜂并实施对空拦截，单机可覆盖两个足球场面积且支持电量不足自动返航充电，大幅降低灭蚊成本。
  - 相关链接：[GitHub](https://github.com/tornyol/lesonar2)

### 行业动态与生态

- **Gemini 3.5 Pro 因编程不达标再次延期发布**：Google 下一代模型 Gemini 3.5 Pro 因编程与推理表现未能达到预期标准而再次延期发布，叠加近期内部核心研发人才流失，其在多方公开能力榜单中的排名已滑落至第八梯队。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
