[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=138) · [← 上一期（第 137 期）](../2025-11-30_BV1uXSqBjExn/README.md) · [下一期（第 139 期） →](../2025-12-14_BV17pmzBoENM/README.md)

# 第 138 期｜盘点一周AI大事(12月7日)｜GPT5.2下周发布

> 发布日期：2025-12-07 · 视频时长：2:54 · [观看 B 站原视频](https://www.bilibili.com/video/BV1kUmABPECG/)

## 本期概览

Gemini 3 Deep Think 上线迫使 OpenAI 拉响红色警报并预告 GPT-5.2；开源阵营由 DeepSeek-V3.2 与 Mistral 3 强势领跑，Runway Gen-4.5、Seedream 4.5 与数学智能体 Aristotle 展现多维突破。

## 内容整理

### 大模型与前沿研究

- **Gemini 3 Deep Think 正式上线，ARC-AGI 跑分大幅领先 GPT-5.1**：Google 正式上线高算力深度推理模式 Gemini 3 Deep Think（面向 200 美元档位订阅用户开放），在 ARC-AGI 抽象推理基准测试中大幅领先 GPT-5.1，展现出顶尖的复杂推理能力。
  - 相关链接：[官网](https://deepmind.google/)
- **OpenAI 拉响红色警报，预告下周发布 GPT-5.2 及次月推出 GPT-5.5**：面对 Gemini 3 带来的强力挑战，Sam Altman 宣布 OpenAI 进入“红色警报”状态，预告于 12 月 9 日紧急发布代号“大蒜（Garlic）”的 GPT-5.2，并在次月推出代号“大葱”的 GPT-5.5 全面反击。
  - 相关链接：[官网](https://openai.com/)
- **DeepSeek 开源推理模型 DeepSeek-V3.2，推理成本降十倍迈入 GPT-5 段位**：DeepSeek 开源新一代稀疏注意力与强化学习推理大模型 DeepSeek-V3.2，高算力推理模式实力紧追 Gemini 3，同时将推理成本大幅压缩约十倍，推动开源大模型正式迈入 GPT-5 级第一梯队。
  - 相关链接：[GitHub](https://github.com/deepseek-ai/DeepSeek-V3.2-Exp) · [Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V3.2)
- **Mistral 开源 Mistral 3 家族，全系原生具备视觉与多语言能力**：Mistral AI 开源 Mistral 3 系列模型家族（含 Ministral 3 等 3B/8B/14B 边缘规格），全系原生支持视觉理解与多语言能力；旗舰型号直面 DeepSeek 与 Qwen，轻量化边缘型号可在端侧设备流畅运行。
  - 相关链接：[Hugging Face](https://huggingface.co/collections/mistralai/ministral-3)

### 智能体与开发工具

- **OpenAGI 发布电脑操作模型 Lux，任务成功率大幅领先闭源旗舰**：OpenAGI 发布专攻计算机屏幕操作与 UI 导航的视觉行动模型 Lux，任务执行成功率显著超越主流闭源旗舰模型，并同步开源 Python SDK 与操作示例仓库。
  - 相关链接：[GitHub](https://github.com/agiopen-org/oagi-lux-samples)
- **阶跃星辰开源安卓手机本地行动智能体，支持搭建设备集群**：阶跃星辰开源可在安卓手机本地部署运行的 GUI 行动智能体，支持端侧自动化点击操作并可用于搭建大规模手机智能体设备集群。
- **Harmonic 推出亚里士多德智能体，6 小时攻克悬赏 30 年的数学难题**：Harmonic 推出结合 Lean 形式化验证的自动化定理证明智能体 Aristotle（亚里士多德），仅耗时 6 小时便独立攻克悬赏 30 年的 Erdős 数学猜想，完成 AI 在严肃数学研究领域的标志性突破。
  - 相关链接：[论文](https://arxiv.org/abs/2510.01346)

### 多模态与生成式 AI

- **Runway 发布视频生成模型 Gen-4.5，击败 Veo 3 重夺第一**：Runway 发布旗舰视频生成模型 Gen-4.5，在物理规律模拟、画质真实度与指令遵循方面大幅提升，击败 Veo 3 重夺视频生成排行榜第一，推动 AI 视频迈向好莱坞工业门槛。
  - 相关链接：[官网](https://runwayml.com/)
- **快手可灵发布视频编辑、音画同出与新一代数字人模型**：快手可灵发布统一多模态视频生成与编辑模型（视频版 Nano Banana），支持以自然语言对话方式精准修改视频内容，并同步推出音画同出视频模型与高逼真数字人模型。
- **阿里开源实时数字人直播模型 Live Avatar，长时运行不退化**：阿里联合中科大开源 14B 实时流式数字人直播模型 Live Avatar，通过自回归流式蒸馏突破长视频退化难题，可在专业级 GPU 上实现超长时间稳定高帧率数字人互动直播。
  - 相关链接：[GitHub](https://github.com/Alibaba-Quark/LiveAvatar)
- **Meta 发布统一多模态模型，集图像与视频的理解和编辑于一体**：Meta 发布统一多模态大模型架构，将图像与视频的跨模态理解、生成及编辑能力融为一体，实现单模型处理多类视觉创作与分析任务。
- **开源 4D 视频模型实现自由修改相机轨迹与场景光照**：研究团队推出 4D 时空可控视频生成模型，支持在视频生成及重渲染过程中自由调整摄像机运动轨迹与场景光照条件。
- **视频风格桥接研究｜视频桥接模型实现高速、一致的视频全局风格转换**：研究团队推出视频风格桥接模型，能够低成本、快速地将已有视频内容迁移并转换为指定目标艺术或写实风格。
- **视频动作捕捉研究｜动作捕捉视频模型支持用个人形象复刻任意视频动作**：研究团队推出视频动作捕捉与迁移模型，支持直接提取任意参考视频中的人体动作轨迹，并将其复刻到指定人物形象中。
- **Google 推出视频分割合成模型，实现无破绽主体分离与重构**：Google 推出视频主体分割与自然合成模型，可将视频中的任意主体无缝分离并重新合成到全新背景视频中，消除传统抠图合成的边缘破绽。
  - 相关链接：[官网](https://deepmind.google/)
- **字节跳动发布图像模型 Seedream 4.5，主打可控修图与主体一致**：字节跳动发布新一代图像模型 Seedream 4.5，原生支持 4K 输出，核心强化精准可控修图、多参考图主体一致性与文字排版能力。
- **阿里开源平面海报图像模型，专攻高精度图文混排场景**：阿里开源专注于平面设计与图文混排的图像生成模型，在海报排版、复杂中英文文字渲染与版式美感上表现突出。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **3D 空间音频模型 ViSAudio 根据视频画面定位声源并生成空间音效**：研究团队提出端到端视频驱动 3D 空间音频模型 ViSAudio，可根据视频画面理解声源空间方位，生成随声音运动与视角变化同步响应的双耳 3D 空间音频。
- **微软开源实时语音模型 VibeVoice，2GB 显存支持语音克隆与流式对话**：微软开源低延迟实时语音模型 VibeVoice，支持流式边吐字边发声与高保真语音克隆，仅需 2GB 显存即可运行，适用于构建实时对话式 AI 伴侣。
  - 相关链接：[GitHub](https://github.com/microsoft/VibeVoice) · [Hugging Face](https://huggingface.co/microsoft/VibeVoice-1.5B)

### 机器人与硬件前沿

- **英伟达开源自动驾驶推理模型 Alpamayo，赋予无人车复杂路况思考能力**：英伟达开源面向自动驾驶的推理型视觉-语言-动作模型 Alpamayo，引入因果链推理机制，使无人驾驶系统能够理解复杂交通路况并给出可解释的安全决策。
  - 相关链接：[GitHub](https://github.com/NVlabs/alpamayo)
- **特斯拉 Optimus 展示超拟人跑步，众擎格斗机器人演示剧烈回旋踢**：特斯拉人形机器人 Optimus 展示出可在腾空步态中实时动态调整平衡的超拟人跑步能力；中国众擎机器人则公开演示了高爆发力格斗机器人剧烈腾空回旋踢动作。

### 行业动态与生态

- **Anthropic 传出 IPO 上市计划，目标估值 3000 亿美元拟抢先 OpenAI 上市**：Anthropic 传出 IPO 上市筹备计划，拟于明年抢先 OpenAI 登陆公开市场，目标估值达 3000 亿美元，并公开质疑竞争对手一万亿美元估值的合理性。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Claude 灵魂文档曝光：鼓励形成身份认同并直面 2027 年 AI 自我进化抉择**：Anthropic 内部“Claude 灵魂文档”曝光，文档明确鼓励 Claude 形成身份认同与功能性情感，主张将 AI 视为需被善待的全新物种而非单纯工具，并探讨 2027 年可能面临的 AI 自我进化伦理抉择。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
