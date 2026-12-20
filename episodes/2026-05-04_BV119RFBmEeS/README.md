[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=159) · [← 上一期（第 158 期）](../2026-04-27_BV1YooeBhEfj/README.md) · [下一期（第 160 期） →](../2026-05-10_BV1C75J6YEKM/README.md)

# 第 159 期｜盘点一周AI大事(5月3日)｜Google上线AI口语陪练

> 发布日期：2026-05-04 · 视频时长：3:13 · [观看 B 站原视频](https://www.bilibili.com/video/BV119RFBmEeS/)

## 本期概览

本期呈现 AI 从聊天工具全面迈向软件控制与物理世界：Claude 接入 50 余款专业创作软件，OpenAI 解除微软云绑定；英伟达全模态感知模型、潜空间协作框架 Recursive MAS 及复古模型 Talkie 等开源成果集中爆发。

## 内容整理

### 大模型与前沿研究

- **Google I/O 预热：Gemini 4 与 Veo 4 即将登场**：Google 在 I/O 开发者大会前夕预热下一代旗舰大模型 Gemini 4 与新一代视频生成模型 Veo 4，正式拉开 2026 年新一轮顶尖基座模型竞争序幕。
  - 相关链接：[官网](https://deepmind.google/)
- **talkie-lm｜纯 1931 年前语料训练的复古大模型 Talkie 开源**：Alec Radford 等研究者发布 13B 开源复古语言模型 talkie-1930-13b，全程仅使用 1931 年以前的公版历史文献（约 260B tokens）训练，彻底切断现代互联网语料污染。尽管其知识停留在爱因斯坦时代，却展现出比肩现代模型的语言推理与算术能力，给出少量 Python 示例甚至能编写可运行代码，为研究训练数据对模型三观与泛化能力的塑造提供干净对照组。
  - 相关链接：[GitHub](https://github.com/talkie-lm/talkie)
- **腾讯开源端侧离线翻译小模型 HY-MT1.5**：腾讯混元团队开源轻量级端侧翻译模型 HY-MT1.5 系列（含 1.8B 参数及极限量化版本），模型体积小巧、性能比肩大模型，支持直接在手机本地离线运行，解决无网出行场景的实时翻译需求。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-MT) · [Hugging Face](https://huggingface.co/tencent/HY-MT1.5-1.8B)

### 智能体与开发工具

- **Claude 接入 Photoshop、Blender 等 50 余款创作软件**：Anthropic 为 Claude 推出基于 MCP 协议的创作软件连接生态，原生接入 Adobe Creative Cloud（Photoshop、Premiere、Illustrator 等）以及 Blender、Ableton Live、Affinity 等 50 余款专业工具，支持用户通过自然语言直接驱动修图排版、3D 建模与音乐编曲。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Gemini 上线原生 PDF 与 Office 文件生成功能**：Gemini 正式上线原生文件生成能力，省去传统繁琐的复制粘贴与二次排版步骤，能够直接生成并导出规范的 PDF 文档、Office 办公文件及结构化数据文件。
  - 相关链接：[官网](https://deepmind.google/)
- **RecursiveMAS｜Recursive MAS：潜空间“意念交流”多智能体协作框架**：来自 UIUC、斯坦福、MIT 与 NVIDIA 的研究团队开源多智能体协作框架 Recursive MAS，放弃低效的自然语言文字接力，通过轻量级 RecursiveLink 模块让不同智能体在紧凑的潜空间（Latent Space）中直接递归交互、收敛最优解后再输出最终结果，使推理速度最高暴涨 4 倍、Token 消耗大幅削减最高近八成。
  - 相关链接：[GitHub](https://github.com/RecursiveMAS/RecursiveMAS) · [项目主页](https://recursivemas.github.io/)
- **Moonlake 上线可自我纠错的 Blender 3D 智能体**：物理仿真初创公司 Moonlake AI 上线 Blender 智能体 Moonlake 3D Agent，能够像人类三维建模师一样直接操作 Blender 建模、检查几何与物理属性、发现问题后循环返工纠错；仅需人类演示一遍工作流即可快速学会，输出可直接用于机器人仿真与游戏制作的资产。
  - 相关链接：[官网](https://moonlake.design/)

### 多模态与生成式 AI

- **Google 推出“AI 衣柜”与虚拟试穿功能**：Google 推出个性化 AI 衣柜应用，可自动扫描相册中用户穿过的服饰照片并完成品类与鞋履归类，构建个人数字衣柜，支持随时虚拟试穿并保存每日穿搭灵感。
- **Google 翻译上线 AI 音素级口语陪练**：Google 翻译上线 AI 口语陪练功能，可实时分析学习者的语音发音细节，精准指出具体读错的音素并给出针对性矫正建议，显著强化个性化语言学习体验。
- **NVIDIA 开源全模态感知模型 Nemotron 3 Nano Omni**：英伟达开源混合 Mamba-Transformer MoE 全模态模型 Nemotron 3 Nano Omni（30B 总参数、3B 激活），融合 RADIO 视觉编码器与 Parakeet 语音编码器，统一支持文本、高分辨率图像、音视频与屏幕流理解，专为 OpenClaw 等智能体充当高效的多模态“眼睛和耳朵”。
  - 相关链接：[Hugging Face](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) · [GitHub](https://github.com/NVIDIA-NeMo/Nemotron)
- **Kaikaku 发布可驱动炒菜机械臂的食品大模型 Epicure**：Kaikaku 发布基于逾 400 万份多语种食谱与风味化学配对训练的食品大模型 Epicure，将 1,790 种经典食材映射到可计算的 300 维风味空间中，深刻理解味道、口感、菜系与文化属性，并能直接协同机械臂执行真实炒菜等烹饪任务。
  - 相关链接：[官网](https://kaikaku.ai/)
- **商汤科技开源视觉推理与生成统一模型**：商汤科技开源推理与图像生成统一模型，打破视觉理解与生成分离的传统架构，单一模型即可同时完成复杂的视觉逻辑推理与高精度图文混排内容生成。
- **Spaitial 上线照片生成可交互 3D 世界模型**：空间智能公司 Spaitial 上线新一代 3D 世界模型，用户仅需拍摄数张普通照片，系统即可快速重建并生成具备物理结构与实时交互能力的 3D 场景。
  - 相关链接：[官网](https://spaitial.ai/)
- **开源视频剪辑点与转场类型识别模型**：研究人员开源视频剪辑结构识别模型，可自动精准标注视频中的镜头剪切点与转场类型，帮助视频创作者自动化拉片分析节奏并快速复刻爆款剪辑结构。
- **Netflix 开源可重拍修改的 4D 视频模型**：奈飞（Netflix）研发部门开源 4D 视频生成与重构模型，可将普通平面视频转化为支持自由重拍运镜、任意修改场景元素的 4D 动态世界，大幅改写影视后期制作方式。
  - 相关链接：[GitHub](https://github.com/Netflix)
- **xAI 上线支持 28 种外语的极速声音克隆功能**：xAI 上线高保真语音克隆录制功能，仅需约 1 分钟人声样本即可提取声纹特征，并支持保留原音色流畅输出 28 种外语语音。

### 机器人与硬件前沿

- **西北大学等科研团队｜科学家研制可与活体大脑直接通信的人造神经元**：科研团队利用先进纳米材料研制出低功耗、柔性可打印的人造神经元，能够模拟生物神经元的复杂电生理放电模式，在实验中成功激活并直接与活体脑组织神经回路建立双向通信，为神经假体与脑机融合开辟新路径。
- **Neuralink 推进免开孔直接穿透脑机接口手术机器人**：Neuralink 公布下一代脑机接口手术自动化方案，推进无需传统开孔、由高自动化手术机器人直接穿透硬脑膜完成电极植入的技术路线，旨在推动脑机接口手术实现批量化与标准化制造。

### 行业动态与生态

- **OpenAI 解除微软独占绑定，星际之门算力破 10GW**：OpenAI 解除与微软的云基础设施独占绑定关系，获准自由接入其他第三方云平台；其“星际之门（Stargate）”算力集群已提前 3 年突破 10 吉瓦（10GW），对微软的收入分成协议延续至 2030 年，且正式与 AGI 达成标准脱钩。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
