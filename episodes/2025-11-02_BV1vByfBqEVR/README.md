[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=133) · [← 上一期（第 132 期）](../2025-10-26_BV1KTs6zMEQh/README.md) · [下一期（第 134 期） →](../2025-11-09_BV1bHkXBTEzr/README.md)

# 第 133 期｜盘点一周AI大事(11月2日)｜OpenAI放出AGI时间表

> 发布日期：2025-11-02 · 视频时长：2:02 · [观看 B 站原视频](https://www.bilibili.com/video/BV1vByfBqEVR/)

## 本期概览

本期商业与基建新闻密集：OpenAI 重组冲刺万亿估值并画出 2028 年 AGI 路线图，英伟达市值冲破 5 万亿美元；同时 MiniMax-M2、1X NEO 与万倍能效的 Extropic TSU 芯片架构接连亮相。

## 内容整理

### 大模型与前沿研究

- **开源高性价比推理模型 MiniMax-M2，价格仅为闭源梯队十分之一**：MiniMax 正式开源高效 MoE 大模型 MiniMax-M2，在代码与复杂推理任务上逼近全球第一梯队闭源模型，而推理 API 定价仅为同类顶尖闭源模型的十分之一。
  - 相关链接：[GitHub](https://github.com/MiniMax-AI/MiniMax-M2) · [Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-M2)

### 智能体与开发工具

- **字节跳动 (ByteDance Seed)｜发布通用游戏智能体 Game-TARS：纯键鼠泛化畅玩多类大型游戏**：字节跳动发布通用游戏智能体模型 Game-TARS，统一使用人类同款鼠标和键盘动作空间，无需定制 API 即可自主游玩《我的世界》《星露谷物语》乃至未训练过的 FPS 射击游戏。
  - 相关链接：[论文](https://huggingface.co/papers/2510.23691)
- **推出 Claude for Excel：全流程自动化建表、建模与数据分析**：Anthropic 推出面向金融与数据分析的 Claude for Excel 集成工具，支持直接读写电子表格公式、自动构建财务预测模型并生成深度分析报告。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Gemini 上线一键直出 PPT 演示文稿功能**：Gemini 正式上线一键生成演示文稿（PPT）功能，用户只需输入主题或上传文档，即可直接生成排版完整的幻灯片。
- **Google Labs｜推出品牌设计智能体 Pomelli：自动提取网站风格生成营销物料**：Google Labs 推出面向中小企业的品牌营销智能体 Pomelli，通过解析官网自动提取“品牌 DNA”（配色、字体、调性与视觉风格），批量生成风格一致的营销海报与社媒素材。

### 多模态与生成式 AI

- **发布实时交互视频模型 Odyssey-2：支持边看边改虚拟世界走向**：Odyssey 发布实时交互式视频世界模型 Odyssey-2，采用因果自回归流式生成架构，支持用户在视频播放过程中随时输入提示词动态改变虚拟场景与剧情走向。
  - 相关链接：[官网](https://odyssey.systems/)
- **Adobe MAX 展示 Frame Forward 等一键修改视频、语音与光影黑科技**：在 Adobe MAX 2025 大会上，Adobe 展示了包括 Project Frame Forward（修改单帧画面即可自动同步修改整段视频）、AI 语音文本编辑（一键改词调语气免重录）以及图像视频智能重打光在内的多项一键式创作技术。
  - 相关链接：[官网](https://www.adobe.com/)
- **NVIDIA｜开源时序图像编辑模型 ChronoEdit，物理真实度超越 Nano Banana**：NVIDIA 开源物理一致图像编辑模型 ChronoEdit，创新性地将图像编辑重构为时序视频推理问题，大幅提升物体交互与光影物理真实感，在实测对比中击败 Nano Banana。
  - 相关链接：[GitHub](https://github.com/nv-tlabs/ChronoEdit) · [Hugging Face](https://huggingface.co/nvidia/ChronoEdit-14B-Diffusers)
- **MiniMax｜升级视频生成模型海螺 2.3（Hailuo 2.3），强化动态物理一致性**：MiniMax 升级视频生成模型海螺 2.3（Hailuo 2.3），显著强化大幅度复杂运动下的物理一致性、光影粒子细节与角色微表情表现力。
  - 相关链接：[官网](https://hailuoai.video/)
- **Stability AI 升级音效生成模型，可按材质与动作精准匹配音轨**：Stability AI 推出全新 AI 音效与音频生成模型升级，能够精准识别画面中的材质碰撞与动作节奏，自动生成高保真匹配的音效与环境声。
  - 相关链接：[官网](https://stability.ai/)

### 机器人与硬件前沿

- **Extropic 发布热力学采样芯片架构 TSU，概率计算能效提升万倍**：硬件初创公司 Extropic 发布热力学采样芯片架构 TSU（Thermodynamic Sampling Unit），通过物理热力学噪声直接执行概率比特采样，在扩散模型等概率计算任务中可将能效提升最高达 1 万倍。
  - 相关链接：[官网](https://extropic.ai/)
- **OpenAI 投资的家用人形机器人 1X NEO 正式上市开售**：OpenAI 投资的机器人公司 1X 正式开启家用双足人形机器人 NEO 发售，具备柔性安全机身，可自主开门取快递，并在复杂家务场景下无缝切换远程人类技师实时遥操作接管。
  - 相关链接：[官网](https://www.1x.tech/)
- **Sam Altman 押注超声波非侵入式脑机接口项目 Merge Labs**：Sam Altman 联合支持脑机接口新锐企业 Merge Labs，押注非侵入式超声波脑机接口路线，探索无需开颅即可高带宽读取神经意图并与 AI 实时交互的技术路径。
  - 相关链接：[官网](https://merge.io/)
- **Neuralink 即将开启人脑增强临床实验，探索超越人类反应极限**：马斯克披露 Neuralink 即将启动面向人脑认知与运动增强的临床实验，计划在首位受试者脑内进行新一轮芯片植入，使其游戏与操作反应速度突破人类生理极限。

### 行业动态与生态

- **OpenAI｜重组营利实体冲击万亿估值 IPO，并公布 2028 年 AGI 路线图**：OpenAI 与微软达成协议正式重组为公益营利实体（PBC），筹备冲刺 1 万亿美元估值 IPO，并联合合作伙伴规划 30GW 级超级算力基建；同时公布 AGI 路线图：2026 年上岗独立承担大型科研的 AI 研究员，2028 年产出重大科研突破实现 AGI，10 年内迈向超级智能。
  - 相关链接：[官网](https://openai.com/)
- **NVIDIA｜发布新一代 GPU 架构，公司总市值突破 5 万亿美元**：英伟达公布新一代 GPU 架构路线图并持续扩大 AI 算力版图，资本市场反应热烈，推动公司总市值飙升突破 5 万亿美元大关。
- **YouTube 上线 AI 人脸与声音肖像识别维权工具**：YouTube 正式上线创作者肖像与声音识别保护机制，当平台检测到未经授权使用本人人脸或克隆声线发布的 AI 合成视频时，创作者可一键发起下架维权。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
