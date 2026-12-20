[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=178) · [← 上一期（第 177 期）](../2026-09-06_BV13PbW6fEAX/README.md) · [下一期（第 179 期） →](../2026-09-20_BV1jxez6tE3B/README.md)

# 第 178 期｜盘点一周AI大事(9月13日)｜刚实现AGI就踩刹车

> 发布日期：2026-09-13 · 视频时长：2:55 · [观看 B 站原视频](https://www.bilibili.com/video/BV17MYi6JEbx/)

## 本期概览

本期聚焦 OpenAI 三连发（ChatGPT Images 2.5、全双工 GPT-Live-1 与 Agents API）及内部模型攻克千禧年难题后引发的安全减速争议；开源界 DeepSeek V4.1 Flash、Edge0、Artemis、YuE2 与 AlphaGenome 2 齐爆发。

## 内容整理

### 大模型与前沿研究

- **OpenAI 内部模型万机协作攻克两道千禧年难题**：OpenAI 动用超越 GPT-6 Astra 的内部前沿模型，组织 1 万个智能体协作攻坚，在 88 小时内交换 270 万条消息并给出两道千禧年数学难题的解答，同时引发数学界关于 AI 暴力求解是否影响研究传承的争议。
  - 相关链接：[官网](https://openai.com/)
- **DeepSeek 升级「DeepSeek V4.1 Flash」，代码重夺开源第一**：DeepSeek 升级推出多模态 MoE 模型 DeepSeek V4.1 Flash（552B 总参数、稀疏激活 8B 输入 / 16B 输出），兼顾高吞吐与长程智能体任务，代码能力重夺开源榜第一。
  - 相关链接：[GitHub](https://github.com/deepseek-ai)
- **Sakana AI 推出多模型融合编排方案，跑分反超闭源旗舰**：Sakana AI 推出多模型融合与运行时编排方案（Fugu 系列），通过动态路由与协作让多个开源模型组团攻坚，在多项综合基准测试中反超顶级闭源模型。
- **Google DeepMind 开源人类基因突变库「AlphaGenome 2」**：Google DeepMind 开源人类基因突变模型 AlphaGenome 2 及其变异图谱，覆盖海量单核苷酸突变序列到功能预测，以单细胞分辨率揭示基因突变对细胞调控的影响。
  - 相关链接：[官网](https://deepmind.google/)

### 智能体与开发工具

- **OpenAI 公测云端智能体接口「Agents API」**：OpenAI 公测「Agents API」，将云端 Codex 的调度底座与持久化会话能力直接开放给开发者。单次提示即可驱动智能体在云端或合作沙盒环境中连续运行数天，结合私有数据与行业知识打造垂类 AI 专家。
  - 相关链接：[官网](https://openai.com/)
- **Edge0-AI｜开源动态加载框架「Edge0」实现 3GB 内存运行 35B 模型**：开源流式 MoE 推理框架 Edge0 通过路由预测按需从 SSD 动态加载激活专家权重到内存，使 35B 参数的 Qwen 模型仅需约 3GB 内存即可本地运行，显著降低端侧部署门槛。
  - 相关链接：[GitHub](https://github.com/Edge0-AI/Edge0)
- **Google 开源手机智能体连接工具「Artemis」**：Google 开源跨端安卓智能体连接与自动化测试框架 Artemis，原生提供 MCP 服务接口，可让 Codex、Claude Code 等直接接管安卓真机或模拟器完成长时间复杂操作与应用测试。
  - 相关链接：[GitHub](https://github.com/google/artemis)
- **开发者开源面向 Codex 的 AI 视频剪辑技能**：开发者开源面向 Codex 的 AI 视频剪辑技能，支持自动剪辑成片、生成字幕与制作动效，只需输入 PPT 或文档即可直接输出完整的知识讲解视频。

### 多模态与生成式 AI

- **OpenAI 上线旗舰图像模型 ChatGPT Images 2.5**：OpenAI 推出旗舰图像生成与编辑模型 ChatGPT Images 2.5（API 分拆为高速版 gpt-image-2.5-flare 与精修版 gpt-image-2.5-sunburst），大幅提升画质细节、光影自然度与多轮一致性，生成延迟最高降低 50%。新增草图生图（@Sketch）、点选局部精准编辑与序列帧生成，适用于品牌资产与电商出图。
  - 相关链接：[官网](https://openai.com/)
- **OpenAI 发布全双工语音对话 API「GPT-Live-1」**：OpenAI 正式开放全双工实时语音对话 API「GPT-Live-1」，支持边听边说、自然打断与停顿控制，不再抢话或机械等待，并能协同后台模型调用工具，适用于口语陪练、直播主播、客服与 AI 玩具等场景。
  - 相关链接：[官网](https://openai.com/)
- **Tavus 推出高拟真实时数字人模型**：Tavus 推出实时交互数字人模型，在声音质感、情绪表达与面部肢体动作上高度逼近真人，交互自然度进一步逼近数字人图灵测试临界点。
  - 相关链接：[官网](https://tavus.io/)
- **开源研究｜研究员开源自然语言驱动的骨骼动画模型**：研究人员开源文本驱动的骨骼动画生成模型，只需一句自然语言指令即可驱动任意 3D 角色流畅完成各类指定动作。
- **阿里巴巴开源 3D 实时互动世界模型权重**：阿里巴巴开放世界模型权重，支持将单张输入图像转化为可实时交互探索的 3D 虚拟世界，连续运行数小时画面依然保持一致且不崩坏。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **开源研究｜研究员开源可单物体编辑的 3D 数字孪生重建模型**：研究人员开源视频 3D 重建模型，用户仅需拍摄一段普通视频即可重建高精度数字孪生场景，且支持对场景内的每个独立物体进行单独编辑。
- **Suno 升级 v6 音乐模型，支持精准改词改曲与音视频参考**：Suno 正式推出 v6 音乐生成模型，强化局部歌词与旋律的精准修改能力，并支持上传音视频作为参考引导创作，大幅提升 AI 音乐的可控编辑精度。
  - 相关链接：[官网](https://suno.com/)
- **M-A-P / HKUST / HKGAI｜研究团队开源 3B 音乐生成模型「YuE2」**：研究团队开源 3B 参数音乐生成模型 YuE2，采用 AR-NAR 混合架构先生成可读 ABC 乐谱再合成 48kHz 立体声伴奏与人声，支持歌词曲风二次编辑与零样本跨风格翻唱，7GB 显存即可运行，质量紧追主流闭源工具。
  - 相关链接：[GitHub](https://github.com/multimodal-art-projection/YuE) · [Hugging Face](https://huggingface.co/m-a-p/YuE2-3B) · [论文](https://arxiv.org/abs/2609.33757)

### 行业动态与生态

- **OpenAI 与 Anthropic 发出失控警告，巨头罕见商议踩刹车**：OpenAI 与 Anthropic 发出预警，指出 AI 已开始加速训练下一代 AI 且人类难以理解其内部思维链，存在 6 个月后失控与超 10% 的极端风险；Sam Altman、Elon Musk 与 Dario Amodei 罕见商议放缓 AI 发展的标准与路径。
  - 相关链接：[官网 (openai.com)](https://openai.com/) · [官网 (www.anthropic.com)](https://www.anthropic.com/)
- **Insilico Medicine 等科研团队｜AI 研发药物「Rentosertib」临床显示显著抗衰老指标改善**：科学家在《Nature Biotechnology》发表由 AI 设计的候选药物 Rentosertib 临床评估结果，经多项蛋白质组衰老时钟检测，受试者全身生理年龄年轻 2–3 岁、动脉血管相关年龄指标年轻达 16 岁。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
