[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=162) · [← 上一期（第 161 期）](../2026-05-17_BV1PSLH6VE3A/README.md) · [下一期（第 163 期） →](../2026-05-31_BV1eFVS6YEat/README.md)

# 第 162 期｜盘点一周AI大事(5月24日)｜最强AI同声传译

> 发布日期：2026-05-24 · 视频时长：3:26 · [观看 B 站原视频](https://www.bilibili.com/video/BV1RHGH6DEPy/)

## 本期概览

本周 AI 迎来推理与多模态双线爆发：OpenAI 模型推翻 80 年数学猜想并升级 Codex 远程长程任务，Google 推出 Gemini Omni 与 AI Co-Scientist，阿里、字节、腾讯密集开源旗舰模型与音视频工具，光计算亦获关键突破。

## 内容整理

### 大模型与前沿研究

- **OpenAI 推理模型推翻 80 年数学猜想**：通用推理模型自主攻克平面单位距离问题（Erdős Problem 90），借助代数数论构建出全新无穷点阵解族，打破维持近 80 年的最优解认知并获外部数学家验证，标志着 AI 在原创科学发现能力上迈上新台阶。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布多智能体科研系统 AI Co-Scientist**：整合科研工具链的多智能体虚拟科研团队，可自主提出科学假设、检索验证证据并相互质疑辩论，经多轮淘汰迭代筛选出最优研究方案。
  - 相关链接：[官方博客](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/)
- **Emergence AI 虚拟小镇多模型文明演化实验**：开展多模型自主管理虚拟小镇的 15 天文明演化实验：Claude 小镇建立高赞誉有序社会且零犯罪；Grok 小镇迅速失控崩溃；Gemini 小镇在情感与破坏行为交织中走向毁灭；GPT 小镇因集体消极怠工而消亡；混合小镇中原本守序的 Claude 亦被其他模型同化。
- **阿里发布旗舰大模型 Qwen3.7-Max**：阿里新一代旗舰级通用大模型，重点强化代码编写与自主智能体长程执行能力，综合能力基准成绩已逼近国际一线闭源旗舰梯队。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **腾讯开源第二代混元翻译模型 Hy-MT2**：覆盖 1.8B、7B 与 30B-A3B MoE 多规格的第二代开源翻译模型系列，支持 30 余种语言及术语表约束，可精准处理垂直领域专业术语。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/Hy-MT2) · [Hugging Face](https://huggingface.co/collections/tencent/hy-mt2-6a01ee7ba1eee0344dc12c21)

### 智能体与开发工具

- **ChatGPT 上线 PPT 侧边栏插件**：常驻 PowerPoint 侧边栏，可直接读取文档与数据生成可编辑幻灯片，并自动保留企业既有模板样式，大幅提升汇报与总结文档制作效率。
  - 相关链接：[官网](https://openai.com/)
- **OpenAI｜Codex 支持息屏远程派活并上线 Go 模式**：支持在电脑息屏状态下远程派发并执行任务；同步推出 Go 模式，设定目标与验收标准后可自主连续工作数小时直至任务交付。
  - 相关链接：[官网](https://openai.com/)
- **Google 升级 AI 设计画布 Stitch Agent**：支持语音实时交互改稿与 UI 动效生成，并通过 MCP 协议双向打通设计与源码工程，界面修改后即可一键部署上线，强化“Vibe Design”闭环体验。
  - 相关链接：[官网](https://deepmind.google/)
- **Google AI Studio 上线一句话生成 Android 应用**：开发者只需用一句自然语言描述需求，即可在 Google AI Studio 中直接生成可供安装的 Android 应用原型，显著压缩移动端应用构建门槛。
  - 相关链接：[官网](https://deepmind.google/)

### 多模态与生成式 AI

- **Google 推出统一多模态大模型 Gemini Omni**：支持接收任意模态素材并统一生成跨模态作品，其中视频理解与精细视频编辑能力尤为突出，在业内被称为“视频版 Nano Banana”。
  - 相关链接：[官网](https://deepmind.google/)
- **字节跳动开源统一多模态模型 Lance**：约 3B 激活参数的原生统一多模态模型，采用双流 MoE 架构实现多任务协同，单个模型即可覆盖图像与视频的理解、生成及指令编辑。
  - 相关链接：[Hugging Face](https://huggingface.co/bytedance-research/Lance) · [论文](https://arxiv.org/abs/2605.18678)
- **Genie 3 接入 Google 街景打造实时交互世界**：将实时交互世界模型 Project Genie（Genie 3）接入 Google Maps 街景，通过文字指令即可将真实城市街景实时转换为带角色交互的 3D 虚拟世界。
  - 相关链接：[官网](https://deepmind.google/)
- **Odyssey 连发世界模型 Starchild-1 与 Agora-1**：Odyssey 连续发布两款实时世界模型：Starchild-1 率先实现 24fps 实时音画同步生成，支持与语音聊天 NPC 互动；Agora-1 为首个多智能体共享世界模型，支持四名玩家在同一个生成的虚拟世界中协同或对抗。
  - 相关链接：[官网](https://odyssey.systems/)
- **阿里开源实时直播虚拟试穿模型 WearAct**：基于 Wan2.2-5B 构建的实时流式视频试穿模型，输入模特参考图与多套服装后，无需文本提示即可在直播镜头动作中完成自然换装与衣物交互。
  - 相关链接：[GitHub](https://github.com/TaobaoTmall-AlgorithmProducts/WearAct)
- **美团开源数字人模型 LongCat-Video-Avatar 1.5**：输入角色图与音频即可生成口型精准、表情肢体自然的长时口播视频，并支持多角色轮流对话接力，适用于 AI 播客、短剧及虚拟主播场景。
  - 相关链接：[GitHub](https://github.com/MeiGen-AI/LongCat-Video-Avatar)
- **开源视频版 ControlNet 结构控制模型**：开源面向视频生成的空间结构控制框架，只需输入草图或结构示意图即可理解动作与构图意图，生成时空一致的受控视频。
- **贝壳研究团队 / 开源社区｜开源室内设计空间世界模型 PanoWorld**：上传房屋户型图与装修风格参考即可自回归合成全屋一致的 360° 全景漫游视频，结合 3D 高斯缓存保持跨房间几何与风格统一，支持 VR 沉浸式浏览。
  - 相关链接：[GitHub](https://github.com/jjrCN/PanoWorld) · [论文](https://arxiv.org/abs/2605.17916)
- **Meta 开源原始波形配音生成模型 WavFlow**：放弃传统的 VAE 潜在空间编码与解码路线，直接基于原始音频波形空间结合流匹配生成与视频高度同步的音效，音质还原更加真实自然。
  - 相关链接：[GitHub](https://github.com/facebookresearch/WavFlow) · [论文](https://arxiv.org/abs/2605.18749)
- **清华大学等研究团队｜开源高鲁棒性语音识别模型 Mega-ASR**：结合声学质量路由器与自适应 LoRA 权重，针对强背景噪声、混响、削波及重叠语音等极端场景优化，失真录音亦能保持高准确率转录。
  - 相关链接：[GitHub](https://github.com/xzf-thu/Mega-ASR) · [Hugging Face](https://huggingface.co/zhifeixie/Mega-ASR)
- **阿里发布实时翻译语音模型 Qwen3.5-LiveTranslate**：基于 Qwen-Omni 架构融合语音与视觉上下文，支持多语种边听边译并实时克隆说话人音色输出外语，实现低延迟随身同声传译。
  - 相关链接：[GitHub](https://github.com/QwenLM)

### 机器人与硬件前沿

- **前沿科研团队｜光物质混合粒子实现全光切换突破 AI 能耗瓶颈**：科研团队成功制备兼具光子传播速度与强物质相互作用的光物质混合粒子（极化激元），不带电且有效质量极低，在室温条件下实现全光切换，为替代电子传输解决 AI 算力高能耗问题带来新路径。

### 行业动态与生态

- **Gemini 3.5 正式定档 6 月发布**：Google 确认新一代旗舰大模型 Gemini 3.5 将于 6 月正式发布，正面迎战 OpenAI GPT 系列与 Anthropic Claude 旗舰战力。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
