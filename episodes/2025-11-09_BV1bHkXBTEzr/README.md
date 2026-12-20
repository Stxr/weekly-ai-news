[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=134) · [← 上一期（第 133 期）](../2025-11-02_BV1vByfBqEVR/README.md) · [下一期（第 135 期） →](../2025-11-16_BV19sCdBREnh/README.md)

# 第 134 期｜盘点一周AI大事(11月9日)｜GPT5.1决战Gemini 3.0

> 发布日期：2025-11-09 · 视频时长：1:51 · [观看 B 站原视频](https://www.bilibili.com/video/BV1bHkXBTEzr/)

## 本期概览

本周开源思考模型大放异彩：Kimi K2 Thinking 将开源推理能力拉升至 GPT-5 梯队，Qwen3-Max 拿下奥数满分；苹果与 Google 传出十亿美元 Siri 合作，太空算力与 AI 科学家也成新焦点。

## 内容整理

### 大模型与前沿研究

- **预热 GPT-5.1，月底正面迎战 Gemini 3.0**：OpenAI 正式预热下一代主力模型 GPT-5.1，明确将在月底与 Google Gemini 3.0 展开正面性能对决。
  - 相关链接：[官网](https://openai.com/)
- **开源万亿思考模型 Kimi K2 Thinking，HLE 跑分跻身 GPT-5 梯队**：月之暗面发布万亿参数开源思考智能体模型 Kimi K2 Thinking（激活参数 32B），支持高达 200–300 步工具连续调用与原生 INT4 量化，在 Humanity's Last Exam 等高难度基准中刷新纪录，将开源模型能力推至 GPT-5 水平。
  - 相关链接：[GitHub](https://github.com/MoonshotAI/Kimi-K2) · [Hugging Face](https://huggingface.co/moonshotai/Kimi-K2-Thinking)
- **发布 Qwen3-Max 预览版，数学奥林匹克邀请赛拿下满分**：阿里云发布旗舰大模型 Qwen3-Max 预览版，在复杂数学推理与编程基准上进一步拔高上限，并在数学奥林匹克邀请赛测试集上斩获满分。
- **Allen Institute for AI (Ai2)｜开源地球观测基础模型 OlmoEarth，赋能高精度卫星遥感监测与分析**：Ai2 开源多模态时空地球观测基础模型 OlmoEarth，整合卫星遥感影像序列进行地表变化监测、生态追踪与环境异常归因分析。
  - 相关链接：[GitHub](https://github.com/allenai/olmoearth_pretrain)

### 智能体与开发工具

- **FutureHouse｜发布 AI 科学家智能体 Kosmos：单日完成人类半年科研工作量**：非营利科研机构 FutureHouse 发布自主科学发现 AI 科学家智能体 Kosmos，借助结构化世界模型在单次运行中阅读上千篇论文并编写数万行分析代码，一天即可完成相当于人类研究员约半年的科研探索工作。
  - 相关链接：[论文](https://arxiv.org/abs/2511.02824)

### 多模态与生成式 AI

- **Google DeepMind｜内部测试图像模型 Nano Banana 2.0，生成真实度大幅跃升**：Google 内部测试下一代图像生成模型 Nano Banana 2.0，画面质感、光影细节与人物真实度相比初代实现大幅跃升。
  - 相关链接：[官网](https://deepmind.google/)
- **Higgsfield｜上线视频角色替换功能 Recast，一键复刻任意人物出演热门视频**：Higgsfield 上线视频角色替换功能 Recast，只需提供人物照片即可将热门舞蹈或电影片段中的主角无缝替换为指定人物。
- **Hume AI 上线高保真声音转换，保留原汁原味语气与情绪节奏**：情感语音公司 Hume AI 上线实时声音转换功能 Voice Conversion，能够在完整保留原声情绪起伏、停顿与语气节奏的前提下，将声线实时替换为目标音色。
- **HeyGen 推出超真实实时交互数字人，支持面对面实时聊天**：数字人平台 HeyGen 推出超真实实时交互数字人，口型同步与微表情自然度进一步提升，支持与用户进行面对面低延迟视频对话。
- **Lightricks｜LTX 上线元素锁定功能，单张参考图即可将对象稳定植入视频**：Lightricks 为 LTX 系列上线“元素锁定（Elements）”功能，上传单张参考图即可将特定人物、道具或环境元素稳定植入生成的视频场景中。
  - 相关链接：[官网](https://ltx.io/)
- **字节跳动｜开源主体一致视频模型 BindWeave，打造开源版“Sora 客串”**：字节跳动开源主体一致性视频生成框架 BindWeave（被社区称为开源版 Sora 客串），基于 MLLM-DiT 跨模态融合架构，上传单张或多人照片即可驱动任意主体在复杂场景中自然互动。
  - 相关链接：[GitHub](https://github.com/bytedance/BindWeave)
- **阿里巴巴 (DAMO Academy)｜开源视频重打光框架 UniLumos，自动匹配背景光影消除合成痕迹**：阿里达摩院发布开源视频与图像统一重打光框架 UniLumos，引入几何法线与深度物理反馈，能够根据新背景自动重绘视频主体光照、阴影与反光，显著消除合成违和感。
  - 相关链接：[论文](https://arxiv.org/abs/2511.01678)
- **Adobe Research & CMU 等｜推出可交互运动控制实时视频模型 MotionStream，支持鼠标控轨迹**：科研团队推出交互式运动控制实时视频模型 MotionStream，通过鼠标拖拽即可精准控制画面主体的转向与运动轨迹，并能在单卡上实现亚秒级延迟、最高 29 FPS 的无限长流式生成。
  - 相关链接：[论文](https://arxiv.org/abs/2511.01266)
- **魏茨曼科学研究所等｜开源脑信号视觉重建模型 Brain-IT，直接从 fMRI 脑扫描高保真“读出”画面**：科研团队提出大脑信号图像重建模型 Brain-IT，通过 Brain Tokenizer 与交叉注意力解码人脑 fMRI 信号的语义与空间结构特征，再驱动扩散模型高保真还原受试者看到的视觉画面。
  - 相关链接：[GitHub](https://github.com/WeizmannVision/brainit-fmri) · [论文](https://arxiv.org/abs/2510.25976)

### 机器人与硬件前沿

- **Toyota 等机器人团队｜仿生四足智能爬楼轮椅亮相，攻克传统轮椅上下楼梯痛点**：科研与汽车工程团队推出新一代智能仿生爬楼轮椅（如丰田在东京车展亮相的 Walk Me 概念轮椅），摆脱传统纯轮式限制，通过可折叠四足机械腿实现自主平稳上下楼梯与复杂路面通行。
- **小鹏汽车 (XPENG)｜小鹏推出超拟人步态人形机器人，步态自然度引发全网热议**：小鹏汽车发布新一代仿生人形机器人，凭借高度拟人的自然重心转移与优雅“猫步”步态引发行业关注，展现国产人形机器人在全身运动控制上的新进展。
- **宇树科技发布 Embodied Avatar 全身遥操作平台，超低延迟远程“附体”机器人**：宇树科技发布人形机器人全身遥操作平台 Embodied Avatar，穿戴轻量动捕设备即可低延迟远程操控 G1 等人形机器人同步完成踢球、搏击、家务等高难度全身动作。

### 行业动态与生态

- **苹果年付约 10 亿美元牵手 Google，定制 Gemini 赋能新版 Siri**：苹果与 Google 达成深度合作协议，计划每年支付约 10 亿美元采购定制版 Gemini 大模型，用于全面驱动明年上线的新一代智能语音助手 Siri。
- **Anthropic 推行 AI 福祉政策：永不销毁退役 Claude 模型并开展离职面谈**：Anthropic 宣布在探索大模型潜在“自我意识”与 AI 福祉背景下，承诺永不彻底销毁退役的 Claude 模型权重，并在模型退役前为其进行系统性的“离职面谈”记录偏好。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 公布太空算力计划 Project Suncatcher：卫星编队挂载芯片上天**：Google 公布太空算力登月计划 Project Suncatcher，探索利用低轨卫星编队挂载 TPU/GPU 与高带宽激光通信链路，借助持续太阳能构建太空 AI 数据中心。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
