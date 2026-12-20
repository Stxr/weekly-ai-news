[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=121) · [← 上一期（第 120 期）](../2025-08-03_BV118hGzuEKC/README.md) · [下一期（第 122 期） →](../2025-08-17_BV1mwY2zVEVD/README.md)

# 第 121 期｜盘点一周AI大事(8月10日)｜AI暑期档诸神混战

> 发布日期：2025-08-10 · 视频时长：1:59 · [观看 B 站原视频](https://www.bilibili.com/video/BV1pKbKzyEJu/)

## 本期概览

本期迎来 AI 暑期档“诸神混战”：OpenAI 推出 GPT-5 并意外开源 gpt-oss，Anthropic 上线 Claude Opus 4.1，Google 发布世界模型 Genie 3，阿里开源 Qwen-Image，o3 亦在大模型象棋赛零封 Grok 4 夺冠。

## 内容整理

### 大模型与前沿研究

- **OpenAI 正式发布 GPT-5，并因反馈恢复 GPT-4o**：OpenAI 正式面向 7 亿用户推出旗舰模型 GPT-5。其中月费 200 美元档位的 GPT-5 Pro 在盲测排行榜横扫对手，标准版水平对标 o3。不过自动路由器切换逻辑不佳导致体验波动引发大量用户吐槽，OpenAI 随即重新恢复上线 GPT-4o 选项。
  - 相关链接：[官网](https://openai.com/)
- **OpenAI 开源开放权重模型 gpt-oss-120b 与 20b**：OpenAI 时隔多年再次开源开放权重语言模型 gpt-oss 系列（Apache 2.0 协议），包括能力打平 o4-mini 的 120B 版本，以及可在 16GB 内存消费级设备上本地流畅运行的 20B 轻量版本。
  - 相关链接：[GitHub](https://github.com/openai/gpt-oss)
- **Anthropic 发布最强编码模型 Claude Opus 4.1**：Anthropic 推出旗舰编码与智能体模型 Claude Opus 4.1，进一步拉高软件工程（SWE-bench）编程基准测试表现（较前代提升约 2 个百分点），定位高阶代码开发但 API 定价依然处于行业最高梯队。
  - 相关链接：[官网](https://www.anthropic.com/)
- **首届大模型国际象棋大赛收官，o3 零封 Grok 4 夺冠**：Google 与 Kaggle 联合举办首届大模型国际象棋表演赛（Kaggle Game Arena AI Chess Exhibition），汇聚 8 大主流通用大模型同台对弈。最终 OpenAI o3 在决赛零封 xAI Grok 4 强势夺冠，Gemini 获得季军。
- **Emory University (PNAS)｜物理引导 AI 分析等离子体数据，修正传统粒子电荷假设**：埃默里大学研究团队在《PNAS》发表论文，利用融入物理约束的神经网络分析尘埃等离子体三维粒子轨迹数据，精准揭示出此前未被充分认识的非互易相互作用力，推翻长期以来的颗粒电荷理论假设。
- **社会科学仿真开源研究｜万级智能体开源 AI 社会模拟器问世**：研究团队开源大规模 AI 社会模拟器项目，通过驱动上万个具备独立记忆、情感与认知特征的智能体在虚拟城市或社交网络中互动，只需数小时即可推演数年尺度的社会政策（如全民基本收入）落地效果。

### 智能体与开发工具

- **Gemini 上线图文语音绘本智能体 Storybook**：Gemini 推出 Storybook 智能体功能，可根据用户输入的主题或上传素材，一站式生成融合精美插图、故事文本与语音朗读的多页互动绘本和漫画。

### 多模态与生成式 AI

- **Google DeepMind 官宣实时交互世界模型 Genie 3**：Google DeepMind 官宣新一代交互式世界模型 Genie 3，支持以 720p 分辨率、24fps 帧率实时生成可连续交互、物理一致的 3D 虚拟世界，玩家可边探索边生成环境并动态修改世界状态。
  - 相关链接：[官网](https://deepmind.google/)
- **Grok 视频生成向全员免费开放，马斯克预告后续开源与迭代节奏**：xAI 面向所有用户免费开放 Grok 视频生成功能（含高自由度的“Spicy”模式）；马斯克同时披露后续路线图，称将在下周开源 Grok 2，于 8 月上线 Grok 4.2，并在年底前推出 Grok 5。
- **阿里开源强文本渲染图像模型 Qwen-Image**：通义千问团队正式开源图像基础模型 Qwen-Image，专攻高难度中英文排版与复杂文字渲染难题，支持高精度海报文字生成及精细结构控制。
  - 相关链接：[GitHub](https://github.com/QwenLM/Qwen-Image)
- **ElevenLabs 上线音乐生成模型 Eleven Music**：语音 AI 独角兽 ElevenLabs 正式进军音乐生成领域，推出 Eleven Music 模型，支持通过自然语言提示词、歌词与风格控制直接生成录音棚品质的完整人声歌曲与配乐。
- **Simon Fraser University (SIGGRAPH 2025)｜物理可控静态图像重打光技术亮相 SIGGRAPH 2025**：科研人员在 SIGGRAPH 2025 发表物理可控照片重打光技术，可从单张普通二维静态照片反推出 3D 几何与材质属性并结合路径追踪与神经渲染，实现任意新增光源与昼夜光影自由切换。

### 机器人与硬件前沿

- **具身建筑与智慧酒店行业｜自主造房机器人与全机器人运营酒店落地**：工程团队研发出可按用户定制图纸自动施工的自主造房机器人，具备施工快、成本低及高安全标准特点；同时，由机器人与智能家居全流程自主运营的无人化酒店正式开业，实现从前台接待到行李搬运全自动服务。

### 行业动态与生态

- **眼科医疗创新｜FDA 批准长效老花眼滴眼液上市**：美国 FDA 正式批准新款老花眼治疗滴眼液上市，通过温和调节瞳孔景深机制，滴入一滴即可为患者提供长达约 10 小时的清晰近距离视觉体验。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
