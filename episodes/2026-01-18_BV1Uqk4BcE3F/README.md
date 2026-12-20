[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=144) · [← 上一期（第 143 期）](../2026-01-11_BV1yP6ZBTEFp/README.md) · [下一期（第 145 期） →](../2026-01-25_BV1FMz4BgEvt/README.md)

# 第 144 期｜盘点一周AI大事(1月18日)｜OpenAI上演无间道

> 发布日期：2026-01-18 · 视频时长：2:35 · [观看 B 站原视频](https://www.bilibili.com/video/BV1Uqk4BcE3F/)

## 本期概览

本期迎来生态格局重塑与多模态开源大爆发：苹果官宣 Siri 接入 Gemini，Anthropic 推出桌面助手 Cowork，FLUX.2 [klein]、GLM-Image 与 SAM 3D 接连开源。

## 内容整理

### 大模型与前沿研究

- **字节跳动开源蛋白质结构预测模型 SeedFold**：字节跳动 Seed 团队发布生物分子结构预测模型 SeedFold，通过扩展 Pairformer 网络宽度、引入线性三角注意力机制与大规模蒸馏数据，在蛋白质及复合物结构预测上对标 AlphaFold 3。
  - 相关链接：[项目主页](https://seedfold.github.io/)

### 智能体与开发工具

- **Google 开源通用商务协议 UCP，打通 AI 智能体比价与下单闭环**：Google 推出开源通用商务协议（Universal Commerce Protocol, UCP），为 AI 智能体与商家后台制定标准化通信语言，让 AI 代理能自主完成跨店比价、管理通用购物车与直接下单结账。
  - 相关链接：[官网](https://deepmind.google/)
- **Anthropic 上线电脑助手 Claude Cowork，自动化处理本地文档与表格**：Anthropic 正式上线桌面办公助手 Claude Cowork，将 Claude Code 的多步自主执行机制延伸至日常知识工作，可安全访问本地目录自动整理桌面、撰写文档、制作电子表格并并行处理多任务。
  - 相关链接：[官网](https://www.anthropic.com/)
- **阿里开源地理定位智能体 Thinking with Map**：阿里高德团队开源地理定位智能体框架 Thinking with Map，通过智能体强化学习与并行测试时扩展，让模型在“地图检索-推理”闭环中仅凭单张照片精准定位拍摄地点，准确率超越 Gemini。
  - 相关链接：[GitHub](https://github.com/amap-ml/Thinking-with-Map)
- **Show Lab 开源示教学习行动智能体 ShowUI-Aloha**：Show Lab 开源行动智能体框架 ShowUI-Aloha，借鉴机器人示教学习思路，只需人类录屏演示一次操作流程即可学会复杂多步电脑任务，比纯依赖思维链的通用智能体更稳定可靠。
  - 相关链接：[GitHub](https://github.com/showlab/ShowUI)
- **Show Lab 开源连续流控鼠标智能体 ShowUI-π**：Show Lab 开源 450M 参数轻量级流匹配 VLA 鼠标智能体 ShowUI-π，摆脱离散点击坐标限制，能够像人手一样连续平滑地移动和拖拽鼠标，胜任手写文字、素材剪辑与精细缩放等连续交互操作。
  - 相关链接：[GitHub](https://github.com/showlab/showui-pi)
- **Browser Use 推出通用网页智能体，正面竞逐 Manus 赛道**：知名开源浏览器控制项目 Browser Use 推出云端通用智能体产品，依托真实浏览器底层操控能力完成复杂网页研究与自动化工作流，正面竞逐 Manus 赛道。
  - 相关链接：[GitHub](https://github.com/browser-use/browser-use)

### 多模态与生成式 AI

- **智谱开源混合架构图像模型 GLM-Image，强化复杂文字渲染能力**：智谱开源 16B 参数工业级图像生成模型 GLM-Image，采用自回归生成器与扩散解码器混合架构，在密集知识理解与画面内复杂中英文文字渲染上表现突出。
  - 相关链接：[GitHub](https://github.com/zai-org/GLM-Image) · [Hugging Face](https://huggingface.co/zai-org/GLM-Image)
- **Black Forest Labs 开源轻量图像模型 FLUX.2 [klein]**：Black Forest Labs 开源轻量级极速图像模型 FLUX.2 [klein]（含 4B/9B 版本，Apache 2.0 协议），将文生图与多图参考编辑统一于紧凑流匹配架构，消费级显卡可实现亚秒级生成，成为闭源生图模型的高性价比开源平替。
  - 相关链接：[GitHub](https://github.com/black-forest-labs/flux2) · [Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)
- **开源研究团队｜研究员开源 360 度多机位图像编辑模型**：研究人员开源多机位视角图像编辑模型，支持对图像主体进行 360 度任意机位旋转与一致性重绘。
- **开源研究团队｜研究员发布开源多语言音乐生成模型 HeartMuLa**：研究人员开源多语言音乐生成基础模型 HeartMuLa，支持结合多语种歌词与风格标签一键生成带人声的完整曲目，16GB 显存即可本地运行。
- **Google Veo 3.1 升级，原生支持竖屏与 4K 超清输出**：Google 为视频模型 Veo 3.1 带来重磅更新，原生支持 9:16 竖屏输出与 4K 超清画质，并显著强化多镜头间角色形象与场景环境的一致性，大幅提升 AI 短剧生产可用性。
  - 相关链接：[官网](https://deepmind.google/)
- **腾讯开源可控运镜视频模型并配套 Blender 插件**：腾讯开源可控运镜视频生成模型并配套 Blender 插件，支持将输入照片转为 3D 点云并在三维视口中自由拖拽相机轨迹，实现精准电影级运镜控制。
- **PixVerse 发布实时世界模型，支持一句话实时改写剧情**：PixVerse 发布实时交互世界模型 R1，摒弃传统离线等待渲染模式，支持无限时连续生成，用户可随时用一句话实时修改剧情走向、天气与角色动作。
- **Meta 开源 3D 重建基座模型 SAM 3D，支持物体级独立分割与重建**：Meta 开源 3D 重建基座模型 SAM 3D，联动 SAM 3 分割追踪能力，可将图像与视频中的每个物体独立分割并重建为带完整纹理与空间位姿的 3D 模型，支持单独编辑和移动。
  - 相关链接：[GitHub](https://github.com/facebookresearch/sam-3d-objects) · [论文](https://arxiv.org/abs/2511.16624)
- **开源研究团队｜研究员开源场景与人体联合 3D 重建模型**：研究人员开源联合 3D 重建模型，能够从画面中同时恢复完整三维环境几何与高质量 3D 人体网格。
- **开源研究团队｜研究员开源通用 3D 骨骼绑定与动作生成模型**：研究人员开源通用 3D 自动骨骼绑定模型，可智能分析任意造型物体的结构拓扑并生成合理的骨骼权重与动作动画。
- **开源研究团队｜研究员开源全点云轨迹追踪 4D 重建模型**：研究人员开源 4D 动态重建模型，能够在视频序列中稳定追踪场景内每个点云的连续三维运动轨迹。
- **Tavus 发布低延迟实时语音对话模型，优化自然接话节奏**：Tavus 推出专注对话轮次控制的新一代实时交互模型，能够精准识别说话停顿与插话时机，避免抢话与冷场，对话节奏更接近真人交流。
- **开源研究团队｜研究员开源支持声音克隆的流式实时语音生成模型**：研究人员开源实时语音生成模型，原生支持低延迟流式音频输出与高保真声音克隆。

### 机器人与硬件前沿

- **哥伦比亚大学工程学院｜哥伦比亚大学研发出“照镜子学说话”的仿真人脸机器人**：哥伦比亚大学工程师团队研发出配备 26 个驱动电机的仿真人脸机器人，通过“照镜子”建立面部肌肉运动映射，再观摩人类视频学会多语种口型同步与唱歌，显著减轻恐怖谷效应。

### 行业动态与生态

- **Thinking Machines Lab 核心高管重返 OpenAI，PyTorch 联合创始人接任 CTO**：前 OpenAI CTO Mira Murati 创立的 Thinking Machines Lab 发生核心人事震荡，联合创始人兼 CTO Barret Zoph 与多位骨干成员离职重返 OpenAI，随后 PyTorch 联合创始人 Soumith Chintala 出任该公司新任 CTO。
  - 相关链接：[官网](https://openai.com/)
- **苹果官宣牵手 Google，Siri 将由 Gemini 驱动**：苹果与 Google 官宣达成重要合作，新一代 Siri 将由 Gemini 模型驱动，使 Gemini 生态同时覆盖 iOS 与 Android 两大移动阵营，消息推动 Google 市值跨入 4 万亿美元俱乐部。
  - 相关链接：[官网](https://deepmind.google/)
- **Gemini 上线“个人智能”，打通全套个人数据打造私人助理**：Google 为 Gemini 上线“个人智能”（Personal Intelligence）能力，授权后可一键打通搜索、Gmail、Google 相册与 YouTube 历史记录，基于长期个人记忆提供高度定制化的私人助理服务。
  - 相关链接：[官网](https://deepmind.google/)
- **GRU Space 官宣 2032 年开设商业月球酒店**：获 YC 支持的太空初创公司 GRU Space 宣布将于 2032 年开设全球首座商业月球酒店，采用充气舱体与月壤制砖防护方案，现已开放百万美元级别预订。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
