[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=176) · [← 上一期（第 175 期）](../2026-08-23_BV1z38h6cEPd/README.md) · [下一期（第 177 期） →](../2026-09-06_BV13PbW6fEAX/README.md)

# 第 176 期｜盘点一周AI大事(8月30日)｜OpenAI年底实现AGI

> 发布日期：2026-08-30 · 视频时长：2:47 · [观看 B 站原视频](https://www.bilibili.com/video/BV1fztH6AEVd/)

## 本期概览

本期关注大模型规模突破与具身操作落地：OpenAI 完成 10 万亿参数基座「Bel」预训练并公布自研芯片，智谱、千问与腾讯混元集中开源新一代多模态及 MoE 模型，Anthropic 发布物理硬件协议「MHS」推动 AI 接管实体设备。

## 内容整理

### 大模型与前沿研究

- **智谱正式开源原生多模态模型「GLM-5.3-Flash」，90GB 显存可本地运行**：智谱 AI 正式开源此前以「Ox Alpha」匿名测试的 GLM-5.3-Flash（总参 320B、激活 18B 的稀疏混合注意力 MoE 模型）。作为 GLM 系列首个原生多模态模型，支持音视频理解与电脑桌面智能体操控，编码超越 Opus，90GB 显存即可本地部署。
  - 相关链接：[Hugging Face](https://huggingface.co/zai-org/GLM-5.3-Flash)
- **OpenAI 完成下一代基座模型「Bel」预训练，参数规模突破 10 万亿**：OpenAI 完成代号为「Bel」的超大规模基座模型预训练，参数量突破 10T（10 万亿）级规模，后续经过强化学习后训练后将作为 GPT-6（Astra）系列的底层基础模型。
  - 相关链接：[官网](https://openai.com/)
- **阿里开源下一代架构预览模型「Qwen3.8-Flash-Next」，6B 激活参数超越 DeepSeek**：阿里通义千问开源面向 Qwen4 的下一代混合架构模型 Qwen3.8-Flash-Next，总参 125B（每 Token 仅激活 6B 参数），融合 51B N-gram 词表查找与 Gated DeltaNet + 稀疏注意力机制，本地运行编程与 Agent 性能实现大幅跃升。
  - 相关链接：[Hugging Face](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)
- **腾讯开源新一代旗舰 MoE 大模型「Hy4 Preview」，总参数 770B**：腾讯混元团队开源下一代旗舰 MoE 模型 Hy4 Preview，拥有 7700 亿总参数（每次激活 490 亿）与百万级上下文窗口，在长程软件工程与复杂推理跑分上击败 DeepSeek 与同级 Qwen，正式跻身开源第一梯队。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/Hy4)
- **Google 发布人口与空间预测基础模型「PDFM」，跨领域建模准确率翻倍**：Google Research 推出地理空间与人口动态基础模型（Population Dynamics Foundation Model, PDFM），通过图神经网络融合地图热度、搜索趋势与环境数据构建区域数字表征，在公共卫生、经济与气候空间预测任务中准确率较传统专家方案提升一倍。
  - 相关链接：[GitHub](https://github.com/google-research/population-dynamics)

### 智能体与开发工具

- **Anthropic 联合多方发布硬件通用协议「MHS」，打通 AI 操控物理设备标准**：Anthropic 联合 Arm、HHMI Janelia 等机构发布 Model Hardware Standard（MHS）通用硬件驱动协议预览，通过标准化自然语言标签与安全控制层，让 AI 智能体能够安全发现并直接操控实验室仪器、工业机器人及工厂设备。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Yutori 发布 27B 全桌面操控模型「Navigator n2」，支持跨平台专业软件操作**：Yutori 推出 270 亿参数级 SOTA 桌面操控模型 Navigator n2，突破传统仅限浏览器的局限，能够在 Windows、macOS 与 Linux 上融合 GUI 点击拖拽、终端命令行与代码执行，自主完成 Blender 3D 建模与视频剪辑等专业软件任务。
- **开源研究团队｜开源双脑架构 AI 语音记忆系统，同步记录对话事实与情绪状态**：研究人员开源新一代语音记忆架构，通过“事实左脑”检索历史事件与“情绪右脑”追踪情感脉络，使语音助手与 AI 伴侣不仅能记住用户讲过的内容，还能感知并记忆当时的情绪语境。
- **开源研究团队｜开源无引擎驱动「游戏世界模型」，靠编码智能体动态维护开放世界规则**：研究人员提出全新游戏世界生成范式，利用具备持久记忆的编码智能体实时追踪游戏内发生过的历史事件并动态生成与维护交互规则，无需传统游戏引擎即可运行高度自由的开放世界游戏。

### 多模态与生成式 AI

- **Google 发布 SOTA 语音识别模型「Gemini 3.5 Transcribe」**：Google 推出新一代音频理解与语音转录模型 Gemini 3.5 Transcribe，支持 85 种以上语言混合口音的实时高精度转写、智能去除口水词、说话人分离及词级时间戳对齐，全面适配跨国会议、课堂笔记与字幕制作。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 升级音视频生成模型「Gemini Omni 1.1 Flash」，文生视频重夺榜首**：Google 发布 Gemini Omni 1.1 Flash 视频模型更新，在文生视频榜单重回第一，支持最长 40 秒音画同步生成、精准首尾关键帧过渡控制，并新增“先出低清高速预览、满意后再升 4K 高清”的高效创作工作流。
  - 相关链接：[官网](https://deepmind.google/)
- **开源研究团队｜超实时流式视频生成模型开源，推理帧率超越实时播放速度**：开源社区推出超高速流式视频生成方案，生成帧率显著超越实时视频播放所需速度，为实时 AI 直播流生成与零延迟互动渲染提供支撑。
- **开源研究团队｜开源物体级 4D 世界模型，单段普通视频即可拆解生成可交互动态场景**：研究人员开源新型物体级 4D 世界建模框架，能够从普通单段视频中自动分割拆解出独立三维物体及其运动轨迹，直接转化为支持物理交互与视角漫游的 4D 虚拟世界。
- **开源研究团队｜开源 3D 几何修复模型，一键补全残缺点云与真实材质几何属性**：研究团队开源专门面向三维扫描数据的 3D 修复模型，可一键修补稀疏或残缺的点云模型，还原出完整连贯的真实表面几何结构与物理材质属性。
- **BreezeBlue 开源中英双语实时 TTS 模型「Breeze TTS 2」，12GB 显存可跑**：BreezeBlue 开源 3B 参数实时语音合成模型 Breeze TTS 2，支持中英双语、首包延迟低于 40ms，具备零样本音色克隆、自然语言指令捏声线及情绪语速控制，12GB 显存即可本地部署。
  - 相关链接：[Hugging Face](https://huggingface.co/BreezeBlue/Breeze-TTS-2) · [GitHub](https://github.com/breezeblue-ai/breeze-tts)

### 机器人与硬件前沿

- **OpenAI 公布自研推理芯片「Jalapeño」性能基准：能效与速度显著超越 GPU**：OpenAI 公开联合博通打造的首款自研 3nm AI 推理芯片「Jalapeño」实测表现，在推理吞吐性能上较同类 NVIDIA 方案高出 2 倍、延迟降低 3 倍且能效优势突出，计划于年底全面投入线上服务。
  - 相关链接：[官网](https://openai.com/)
- **Skild AI 发布通用机器人大脑模型「S1」，单次示范即掌握 10 分钟长程操作**：Skild AI 推出机器人通用具身基座模型 S1，首次将强上下文学习引入物理操控，机器人只需观看人类演示一遍视频，无需专门微调即可当场学会长达 10 分钟的复杂连续任务（如翻煎饼、冲咖啡、组装零件），实现技能从“训练”向“加载”跃迁。
  - 相关链接：[官网](https://skild.ai/)

### 行业动态与生态

- **Sam Altman 称内部 AGI 最快年底达成，比尔·盖茨呼吁对 Token 与机器人征税**：Sam Altman 透露 OpenAI 内部目标最快在年底实现 AGI 里程碑，下一代模型将能够独立完成人类研究员一周的研究工作并自主发现新知识；对此，比尔·盖茨警告人类社会尚未做好应对 AGI 的准备，呼吁考虑对 Token 消耗和机器人征税以缓冲就业冲击。
  - 相关链接：[官网](https://openai.com/)
- **Anthropic 联合 Salesforce 推出全流程 AI 驱动 CRM 方案**：Anthropic 与 Salesforce 达成深度合作，推出高度自动化的 AI 版 CRM 系统，将线索挖掘、跟进状态更新与商业报表生成全部交由智能体托管，让销售团队专注核心客户沟通。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
