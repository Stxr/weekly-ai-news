[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=126) · [← 上一期（第 125 期）](../2025-09-07_BV1sRYjzxEyv/README.md) · [下一期（第 127 期） →](../2025-09-21_BV1p6JdzwERm/README.md)

# 第 126 期｜盘点一周AI大事(9月14日)｜Claude最强AI办公

> 发布日期：2025-09-14 · 视频时长：1:55 · [观看 B 站原视频](https://www.bilibili.com/video/BV1VbpAz6EGe/)

## 本期概览

本周 OpenAI 与微软重新签署转型协议并向甲骨文采购 3000 亿美元算力，微软 Office 全家桶则反手接入 Claude；同时 Claude 强化办公文件直出，ChatGPT 上线 MCP 支持，国内外开源音视频与 OCR 模型集中爆发。

## 内容整理

### 大模型与前沿研究

- **阿里发布语音识别模型 Qwen3-ASR-Flash，准确率超越 GPT-4o 与 Gemini**：阿里通义发布新一代语音转文本模型 Qwen3-ASR-Flash，在多语种、多口音及歌声识别场景中表现优异，词错误率低于 GPT-4o 与 Gemini 同类服务。
  - 相关链接：[GitHub](https://github.com/QwenLM)

### 智能体与开发工具

- **Claude 上线全能办公文档创建与格式互转功能**：Claude 正式上线办公文档创建与编辑功能，可直接生成、修改并跨格式转换 Word、Excel、PowerPoint 与 PDF 文件，大幅提升复杂办公自动化能力。
  - 相关链接：[官网](https://www.anthropic.com/)
- **ChatGPT 正式支持 MCP 协议连接第三方应用**：ChatGPT 正式上线 MCP（模型上下文协议）支持，允许用户添加第三方 MCP 服务器，从而在对话中直接读写外部应用数据并执行订餐等现实操作。
  - 相关链接：[官网](https://openai.com/)
- **NotebookLM 全面升级学习工具套件，支持闪卡与测验生成**：Google NotebookLM 迎来全面升级，针对学习与科研场景新增自动生成记忆闪卡、互动小测验、定制分析报告与系统化学习指南等功能。

### 多模态与生成式 AI

- **Gemini 上线点选式可视化图像局部编辑功能**：Gemini 上线可视化图像编辑能力，用户可直接圈选或点选图片中的特定局部元素，通过自然语言指令精准完成局部重绘与风格修改。
  - 相关链接：[官网](https://deepmind.google/)
- **Google DeepMind｜Veo 3 升级支持竖屏 1080p 输出并降价 50%**：Google 视频生成模型 Veo 3 迎来重要更新，原生支持 9:16 竖屏视频生成与 1080p 高清画质输出，同时将 API 调用价格直接下调一半。
  - 相关链接：[官网](https://deepmind.google/)
- **EbSynth 推出 V2 网页版，支持单帧修改同步全视频**：经典视频风格迁移工具 EbSynth 推出 V2 网页版更新，支持通过修改单帧参考画面将其风格与涂鸦内容自动传播并应用至整段视频，并加入时间轴与实时预览。
- **ElevenLabs 上线音频情绪、口音与年龄编辑能力**：ElevenLabs 上线精细化音频编辑能力，支持在保留原音频语义的基础上，直接调整说话者的情绪表达、口音特征及声音年龄感。
- **哔哩哔哩 (Bilibili)｜B 站开源文本转语音模型 IndexTTS2**：B 站开源工业级零样本语音合成模型 IndexTTS2，能够精准复刻任意参考音色，并创新性地实现说话时长与情绪表达的独立解耦控制，适配影视配音等高要求场景。
  - 相关链接：[GitHub](https://github.com/index-tts/index-tts)
- **字节 Seedream 4.0 图像编辑榜单力压 Nano Banana**：字节跳动图像创作与编辑模型 Seedream 4.0 在盲测评估中正式登顶，以两分优势击败 Google Nano Banana，展现极强的图像编辑一致性。
- **腾讯开源支持原生 2K 输出的图像模型 HunyuanImage 2.1**：腾讯混元开源 17B 参数 DiT 图像生成模型 HunyuanImage 2.1，支持原生 2K 分辨率高清输出与精准的中英双语文字渲染，并提供 FP8 量化版本适配消费级显卡。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan)
- **Tripo 发布高清图生 3D 模型并打通 Blender 与 3D 打印工作流**：Tripo AI 发布全新 3D 生成模型更新，可将任意单张图像快速转化为高清 3D 网格资产并无缝导入 Blender 流程，同时支持生成模型直接用于 3D 打印。
- **百度开源 7000 万参数本地化轻量模型 PP-OCRv5**：百度开源轻量级文档识别模型 PP-OCRv5，参数量仅约 7000 万级别，无需高端 GPU 即可在本地 CPU 与边缘设备上流畅运行，识别精度媲美大型视觉语言模型。
  - 相关链接：[GitHub](https://github.com/PaddlePaddle/PaddleOCR)

### 机器人与硬件前沿

- **Apple｜AirPods 正式上线实时翻译功能**：苹果 AirPods 正式上线实时面对面翻译功能，利用主动降噪技术压低对方原声音量，并直接将实时翻译后的语音播放至用户耳内。
- **科研人员研制出支持“心里默念”交互的 AI 可穿戴设备**：科研人员开发出新型无声交互 AI 可穿戴设备，用户无需开口发声，仅通过在脑海中进行内部默念即可被传感器捕捉意图并与 AI 完成无声对话。
- **特斯拉擎天柱 Optimus 2.5 接入 Grok 实现自然语音对话**：特斯拉人形机器人 Optimus 2.5 正式接入 xAI 旗下 Grok 大模型，赋予实体机器人更自然流畅的多轮语音对话与实时交互能力。

### 行业动态与生态

- **OpenAI 与微软敲定转型新协议并向甲骨文采购 3000 亿美元算力**：OpenAI 与微软签署新合作协议，微软同意 OpenAI 推进营利实体转型（非营利母公司持有超 20% 股份，微软分红比例降至 8%）；同时 OpenAI 向甲骨文采购 3000 亿美元算力用于星际之门计划，带动甲骨文股价暴涨。
  - 相关链接：[官网](https://openai.com/)
- **微软牵手 Anthropic，Office 全家桶接入 Claude**：微软正式牵手 Anthropic，将 Claude 模型深度接入 Microsoft 365 Office 全家桶，打破以往在核心生产力套件上对 OpenAI 模型的单一技术依赖。
  - 相关链接：[官网](https://www.anthropic.com/)
- **体育科技 / 足球俱乐部｜AI 辅助职业足球主帅排兵布阵带队 5:0 取胜引发热议**：俄罗斯索契足球俱乐部曝出主帅使用 AI 辅助决策事件，前主教练被指长期依赖 ChatGPT 制定首发阵容与战术布阵，并曾带队打出 5 比 0 的大胜战绩。
- **阿尔巴尼亚政府｜阿尔巴尼亚任命数字人 Diella 出任全球首位 AI 内阁部长**：阿尔巴尼亚总理正式任命名为 Diella 的 AI 数字人为“人工智能事务国务部长”，成为全球首位进入国家内阁体系的虚拟人官员，主要负责公共采购透明化与反腐监督。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
