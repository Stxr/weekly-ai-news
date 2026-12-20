[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=142) · [← 上一期（第 141 期）](../2025-12-28_BV1M2vkBREU8/README.md) · [下一期（第 143 期） →](../2026-01-11_BV1yP6ZBTEFp/README.md)

# 第 142 期｜盘点一周AI大事(1月4日)｜Google包揽年度最佳模型

> 发布日期：2026-01-04 · 视频时长：2:38 · [观看 B 站原视频](https://www.bilibili.com/video/BV1hWi7B4EQ8/)

## 本期概览

本期聚焦年度模型榜单与跨模态开源浪潮：Google 在 LMArena 揽获多榜第一，Meta 20 亿美元收购 Manus，DeepSeek mHC、字节 DLCM 与多款 3D/世界模型密集开源。

## 内容整理

### 大模型与前沿研究

- **DeepSeek 发布新架构研究 mHC，破解超连接训练稳定性难题**：DeepSeek 提出流形约束超连接（Manifold-Constrained Hyper-Connections, mHC）架构，将残差连接空间投影至特定流形以恢复恒等映射特性，解决超连接在大规模训练中的稳定性瓶颈，为下一代基础模型铺路。
  - 相关链接：[论文](https://arxiv.org/abs/2512.24880) · [GitHub](https://github.com/deepseek-ai)
- **IQuestLab｜IQuest 发布开源编码模型 IQuest-Coder-V1，40B 性能比肩闭源前沿**：IQuestLab 开源代码大模型系列 IQuest-Coder-V1（含 7B/14B/40B 及 40B-Loop 版本），引入代码演化多阶段训练与双路径后训练，其 40B 版本在多项编程基准测试中接近 Claude 系列表现。
  - 相关链接：[GitHub](https://github.com/IQuestLab/IQuest-Coder-V1)
- **字节跳动发布动态概念大模型 DLCM，推理成本降低约三成**：字节跳动 Seed 团队联合高校提出动态概念大模型 DLCM（Dynamic Large Concept Models），从隐状态自适应学习语义边界并将 Token 序列压缩为可变长概念空间，推理计算开销降低约三成且随模型规模扩大收益更明显。
  - 相关链接：[论文](https://arxiv.org/abs/2512.24617)
- **腾讯开源轻量级多语种翻译模型 HY-MT1.5**：腾讯开源新一代多语言翻译模型 HY-MT1.5，提供 1.8B 轻量级与 7B 版本，支持数十种语种及方言互译与术语干预，1.8B 版本可直接在本地端侧设备离线流畅运行。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-MT)

### 智能体与开发工具

- **阿里开源端云协同手机智能体 MAI-UI**：阿里开源端云协同 GUI 手机智能体 MAI-UI，覆盖 2B 至 235B-A22B 多档规模。本地端侧模型遇阻时可自动协同云端大模型，并能在用户指令模糊时主动发起追问确认意图。
  - 相关链接：[GitHub](https://github.com/Tongyi-MAI/MAI-UI)
- **Multimodal Art Projection Lab｜研究员开源多角色协作 MV 生成智能体 AutoMV**：研究团队开源免训练多智能体 MV 生成框架 AutoMV，模拟编剧、导演等多角色协作，结合音乐结构分析与对齐歌词，自动生成叙事连贯、音画同步的完整音乐视频。
  - 相关链接：[GitHub](https://github.com/multimodal-art-projection/AutoMV) · [论文](https://arxiv.org/abs/2512.12196)

### 多模态与生成式 AI

- **阿里更新开源图像模型 Qwen-Image-2512，大幅提升真实感与文字渲染**：阿里更新开源文生图基础模型 Qwen-Image-2512，大幅削弱画面“AI 感”，在人物皮肤、动物毛发与自然光影上呈现更高真实感，并进一步提升了复杂文字排版与渲染准确率。
  - 相关链接：[Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512)
- **字节跳动开源涂鸦图像编辑模型 DreamOmni3**：字节跳动联合研究团队开源涂鸦驱动图像生成与编辑模型 DreamOmni3，采用原图与彩色涂鸦联合输入机制，突破传统二值掩码局限，可通过自由涂鸦与文字指令精准控制局部修改位置与形态。
  - 相关链接：[GitHub](https://github.com/JIA-Lab-research/DreamOmni3) · [论文](https://arxiv.org/abs/2512.22525)
- **开源研究团队｜研究员开源像素级保真的局部图像编辑模型**：研究人员开源高保真局部图像编辑模型，严格限制仅修改用户选中的目标区域，未选中区域像素保持完全不变，有效避免全局重绘导致的画面失真。
- **阿里巴巴通义实验室｜极速生图模型 Z-Image 放出无审核限制基础版本**：采用 6B 单流扩散架构的极速生图模型 Z-Image 放出未蒸馏基础版本，解除部分生成限制以便社区深度微调、LoRA 定制与复杂提示词创作，同时保留优异的中英双语文字渲染能力。
  - 相关链接：[GitHub](https://github.com/Tongyi-MAI/Z-Image)
- **Meta 发布极速视频生成框架 HiStream，最高提速 107 倍**：Meta 提出高效自回归视频生成框架 HiStream，系统性消除空间、时间及去噪时间步三个维度的计算冗余，在保持 1080p 画质的前提下实现最高 107 倍的生成提速。
  - 相关链接：[论文](https://arxiv.org/abs/2512.21338)
- **Adobe 等团队开源 4D 运镜视频扩散模型 BulletTime**：Adobe 等机构研究人员开源 4D 可控视频扩散模型 BulletTime，实现场景时间流逝与相机运动轨迹的完全解耦，可从单段视频生成“子弹时间”定格环绕、时间倒放及任意视角切换效果。
  - 相关链接：[GitHub](https://github.com/19reborn/BulletTime) · [论文](https://arxiv.org/abs/2512.05076)
- **开源研究团队｜研究员开源实时视频超分辨率模型**：研究人员开源实时视频超分辨率重建模型，能够对模糊、伴随抖动的低清视频流进行实时去模糊与画质增强。
- **开源研究团队｜研究员开源图像与视频双模编辑模型**：研究人员开源图像与视频双模统一编辑模型，使单一模型架构能够兼顾静态图片编辑与动态视频序列编辑任务。
- **开源研究团队｜研究员开源 4D 感知视频对象植入模型 InsertAnywhere**：研究人员开源视频对象植入框架 InsertAnywhere，基于 4D 场景几何信息与扩散模型结合，将任意指定物体无缝嵌入视频并自动合成逼真的遮挡关系、阴影与光学反射。
  - 相关链接：[GitHub](https://github.com/myyzzzoooo/InsertAnywhere) · [论文](https://arxiv.org/abs/2512.17504)
- **腾讯开源 3D 动作生成模型 Hunyuan Motion 1.0**：腾讯开源十亿参数级 3D 动作生成模型 Hunyuan Motion 1.0（HY-Motion 1.0），基于 Diffusion Transformer 与流匹配技术，通过自然语言即可直接生成自然流畅的 3D 角色骨骼动画。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HY-Motion-1.0)
- **北京大学等｜研究员开源高保真 3D 几何生成模型 UltraShape 1.0**：研究人员开源高保真 3D 几何生成框架 UltraShape 1.0，采用由粗到细的几何精修管线，能够高精度还原发丝纹理、人物面部细节与复杂表面结构。
  - 相关链接：[项目主页](https://pku-yuangroup.github.io/UltraShape-1.0/) · [论文](https://arxiv.org/abs/2512.21185)
- **上海 AI Lab 等｜研究员开源可交互世界模型 Yume 1.5**：研究团队开源交互式世界模型 Yume 1.5，基于长视频上下文压缩技术，只需提供单张图片或文本提示即可生成可用键盘实时操控漫游的动态 3D 世界。
  - 相关链接：[GitHub](https://github.com/stdstu12/YUME) · [论文](https://arxiv.org/abs/2512.22096)

### 行业动态与生态

- **LMArena 公布年度大模型盲选冠军，Google 揽获多榜第一**：LMArena 大模型盲选排行榜揭晓年度结果，Google 成为最大赢家：Gemini 3 包揽对话、视觉与搜索三项第一，Veo 3 夺得视频模型榜首；OpenAI GPT-Image 登顶图像生成榜单，Anthropic Claude 4.5 获评最佳编程模型。
- **Meta 以 20 亿美元收购通用智能体 Manus**：Meta 宣布以约 20 亿美元收购通用自主智能体 Manus。该产品上线仅八个月即实现年化收入突破 1 亿美元，此次并购旨在将其复杂任务执行能力整合至 Meta 智能体生态。
- **Google 推出 AI 辅助学习系统 Learn Your Way**：Google 推出个性化 AI 辅助学习系统 Learn Your Way，可将静态 PDF 教材动态转化为匹配不同学习者水平的交互式讲义、测验、思维导图与音频课程，实测知识保留率高于传统阅读模式。
  - 相关链接：[项目主页](https://learnyourway.withgoogle.com/)
- **网友实测用 Claude 自主照料番茄存活 36 天**：一名开发者测试使用 Claude 自主照料封闭环境中的番茄植株，模型每 15 分钟自动巡检一次传感器与画面并调控水肥光照，成功维持植物存活 36 天，最终因程序运行崩溃实验中断。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
