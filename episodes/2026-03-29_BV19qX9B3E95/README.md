[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=154) · [← 上一期（第 153 期）](../2026-03-22_BV1rSA3zbEE2/README.md) · [下一期（第 155 期） →](../2026-04-05_BV1TBSSB5EdX/README.md)

# 第 154 期｜盘点一周AI大事(3月29日)｜GPT 6 决战 Claude 5.0

> 发布日期：2026-03-29 · 视频时长：3:19 · [观看 B 站原视频](https://www.bilibili.com/video/BV19qX9B3E95/)

## 本期概览

本周迎来前沿大模型军备竞赛新拐点：Anthropic 内测高危强推理模型 Claude Mythos 5.0 并升级 Computer Use，OpenAI 关停 Sora App 全力推进 GPT-6；Google 推出 TurboQuant 压缩算法、Gemini 3.1 Flash Live 与弧形交互基准 ARC-AGI-3，Figma 实现设计代码双向同步，开源多模态视频与语音模型密集井喷。

## 内容整理

### 大模型与前沿研究

- **Anthropic 内测下一代旗舰模型 Claude Mythos 5.0（代号 Capybara）**：Anthropic 内部测试下一代旗舰模型 Claude Mythos 5.0（内部代号 Capybara），其推理与编程能力大幅领先同期一线模型，且具备极强的系统攻防与漏洞挖掘能力，并由 AI 参与训练迭代。因能力阈值过高，Anthropic 率先向安全机构开放以建立防守优势，预计数周后逐步面向公众开放。
  - 相关链接：[官网](https://www.anthropic.com/)
- **OpenAI 关停 Sora App，全力投入 GPT-6（代号 Spud）研发**：OpenAI 宣布关停 Sora 独立应用，将全部算力集中投入下一代旗舰模型 GPT-6（内部代号 Spud）的研发。该模型同样引入 AI 参与训练过程，目前已完成预训练阶段，预计数月后发布，主打生产效率提升与实际商业价值落地。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布免训练大模型压缩算法 TurboQuant，实现 6 倍内存压缩**：Google 发布在线向量量化与 KV Cache 压缩算法 TurboQuant，通过随机正交旋转与极坐标变换结合 1-bit 残差纠错，在免训练且几乎零精度损失的前提下，实现高达 6 倍内存压缩与 8 倍推理加速，可广泛适配各类大模型推理部署。
  - 相关链接：[论文](https://arxiv.org/abs/2504.19874)
- **第三代 AGI 基准测试 ARC-AGI-3 发布，前沿大模型全军覆没**：第三代通用人工智能基准测试 ARC-AGI-3 正式发布，重点评估智能体在无预设规则的陌生交互环境中自主探索、抽象建模与边学边适应的能力。测试中人类受试者得分超过 130，而当前所有参测前沿大模型均未能通过。
  - 相关链接：[官网](https://arcprize.org/)
- **Meta 开源多模态人脑模拟器 TRIBE v2，皮层活动预测精度反超 fMRI**：Meta FAIR 开源多模态人脑编码模拟器 TRIBE v2，能够直接根据自然视频、音频和文本刺激精准预测人类大脑皮层的神经响应，预测精度在多项脑区指标上超越传统功能磁共振（fMRI）观测基线。
  - 相关链接：[GitHub](https://github.com/facebookresearch/tribev2)

### 智能体与开发工具

- **Claude 上线新版电脑操作能力 Computer Use，支持手机远程派活**：Claude 上线全新升级的电脑操作能力（Computer Use），既可通过专用接口高效操控已适配应用，也可切换至全局桌面模式接管任意软件，同时支持从手机端远程派发任务，深度适配 OpenClaw 等自主智能体工作流。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Figma 重磅更新：全面适配 Agent 与实现设计代码双向同步**：Figma 推出重大架构更新，全面接入 OpenClaw 等智能体工作流。AI 不仅可按设计规范直接生成 UI 页面，其编写的网页代码还能一键转换为可编辑的 Figma 图层；设计师修改图层后亦可同步回代码，正式实现设计与代码的双向闭环同步。
  - 相关链接：[官网](https://www.figma.com/)
- **ComfyUI 上线动态显存管理机制，大幅降低大模型运行门槛**：ComfyUI 上线原生动态显存管理（Dynamic VRAM）特性，利用基于指针的文件映射与按需加载释放策略，显著降低系统内存开销与 OOM 报错风险，使原本受限于显存的大体量模型也能在消费级硬件上稳定运行。
  - 相关链接：[官网](https://comfy.org/)

### 多模态与生成式 AI

- **Google 升级低延迟语音对话模型 Gemini 3.1 Flash Live**：Google 升级实时语音对话模型 Gemini 3.1 Flash Live，主打超低延迟与高真人感交互，支持边听用户口述需求边实时修改网页页面，并胜任角色扮演与游戏陪玩场景，接入 Agent API 后可充当随叫随到的实时语音助手。
  - 相关链接：[官网](https://deepmind.google/)
- **Luma AI 发布开源统一多模态图像模型 Uni-1**：Luma AI 发布统一多模态图像模型 Uni-1，从传统扩散框架转向自回归“先思考后生成”的统一智能架构，联合处理文本理解与高精度图像生成编辑，综合生成质量看齐 Google Nano Banana 系列。
  - 相关链接：[项目主页](https://lumalabs.ai/uni-1)
- **开源高保真图像修复模型，精准消除画面反光与噪点**：开源社区发布面向老照片与复杂成像瑕疵的高精度图像修复模型，能够在保留画面原始纹理细节的同时，有效消除玻璃反光、高ISO噪点与表面划痕。
- **GAIR-NLP｜GAIR 开源原声音画同步视频模型 daVinci-MagiHuman**：研究团队开源 15B 参数单流多模态视频基础模型 daVinci-MagiHuman，将文本、视频与音频 Token 统一拼接至单个 Transformer 序列中处理，原生实现高精度音画同步与口型对齐，无严苛生成围栏，人工盲测胜率超越 LTX 系列。
  - 相关链接：[GitHub](https://github.com/GAIR-NLP/daVinci-MagiHuman) · [Hugging Face](https://huggingface.co/GAIR/daVinci-MagiHuman)
- **开源 4D 视频重建与插帧模型，2D 视频一键转 3D 动态场景**：研究人员开源 4D 动态视频生成与重建模型，仅需输入普通二维视频即可重建出可多视角观察的 3D 场景，并通过智能运动补帧生成平滑连贯的动态序列。
- **开源 AI 视频运动修复模型，一键校正失真运动速率**：研究人员开源 AI 视频运动速度修复模型，专治生成视频中常见的慢动作失真或动作速率穿帮问题，可一键将异常节奏校正为符合物理规律的真实运动速率。
- **Suno 音乐模型升级，支持干声克隆音色与参考曲目编曲复刻**：Suno 升级旗下 AI 音乐生成模型，新增人声与编曲双维度风格复刻能力：上传一段干声即可高保真克隆演唱音色，上传数首参考歌曲即可学习并复刻其编曲配器风格。
  - 相关链接：[官网](https://suno.com/)
- **Google 升级 AI 音乐生成模型，可直出 3 分钟完整专业曲目**：Google 升级 AI 音乐创作模型，支持直接生成长达 3 分钟的完整歌曲结构，在主副歌起承转合、配器层次感与专业编排能力上达到商业制作水准。
  - 相关链接：[官网](https://deepmind.google/)
- **Mistral 发布开源语音合成模型 Voxtral TTS，3 秒克隆音色**：Mistral AI 发布 4B 参数开源语音合成模型 Voxtral-4B-TTS，仅需 3 秒样本音频即可精准克隆目标音色与说话韵律，支持多语种低延迟合成，生成音质接近闭源标杆 ElevenLabs。
  - 相关链接：[Hugging Face](https://huggingface.co/mistralai/Voxtral-4B-TTS-2603)
- **Cohere 发布开源语音识别模型 Cohere Transcribe，14 语种准确率第一**：Cohere 发布 2B 参数开源自动语音识别模型 Cohere Transcribe（Apache 2.0 协议），支持词级时间戳及逐字/纯净双转录模式，在 14 种主流语言的 Open ASR 评测榜单中准确率位居第一。
  - 相关链接：[Hugging Face](https://huggingface.co/CohereLabs/cohere-transcribe-03-2026)
- **阿里开源视频环境音效模型，无声视频自动生成卡点配音**：阿里语音与多模态研究团队开源基于思维链推理的视频配音与音效模型（ThinkSound 生态），只需输入一段无声视频，模型即可自动理解画面语义并生成精准卡点的环境音效。
  - 相关链接：[官方博客](https://www.alibabacloud.com/)

### 机器人与硬件前沿

- **前沿科研｜科学家研制出可与人脑直接电信号通信的人造神经元**：科研团队成功研制出首个工作电压与人类生物神经元一致的人造神经元器件，能够与生物神经系统直接开展电信号交流，为下一代高相容性脑机接口与神经增强技术迈出关键一步。

### 行业动态与生态

- **Google 耳机实时同传功能登陆 iPhone，兼容任意普通耳机**：Google 耳机实时同传功能正式登陆 iPhone 平台，无需专用硬件，任意普通耳机均可将对方所说外语实时翻译为母语播放，并保留原说话人的语速节奏与情绪起伏，打破跨语言实时沟通障碍。
  - 相关链接：[官网](https://deepmind.google/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
