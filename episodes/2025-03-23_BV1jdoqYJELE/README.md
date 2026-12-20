[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=101) · [← 上一期（第 100 期）](../2025-03-16_BV1F9QhYfEbK/README.md) · [下一期（第 102 期） →](../2025-03-30_BV1aJZrYWEsA/README.md)

# 第 101 期｜盘点一周AI大事(3月23日)｜奥特曼剧透GPT5

> 发布日期：2025-03-23 · 视频时长：1:46 · [观看 B 站原视频](https://www.bilibili.com/video/BV1jdoqYJELE/)

## 本期概览

本期聚焦多模态生成、开源小模型与具身智能爆发：Sam Altman 剧透 GPT-5 将开放免费使用，Mistral Small 3.1 与 Open-Sora 2.0 刷新开源基线，NVIDIA 开源双系统人形机器人模型 Isaac GR00T N1，3D 生成与科研 AI 密集落地。

## 内容整理

### 大模型与前沿研究

- **Mistral AI 开源 24B 多模态小模型 Mistral Small 3.1**：Mistral AI 开源 24B 参数轻量级多模态模型 Mistral Small 3.1，支持原生视觉理解与 128K 上下文窗口，在多项基准评测中击败同量级的 Gemma 3 等竞品，可在单张消费级显卡或 32GB 内存 Mac 本地部署。
  - 相关链接：[Hugging Face](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503)
- **剑桥大学 / 图灵研究所 / 微软研究院｜端到端 AI 天气模型 Aardvark Weather 登刊《Nature》，可在 PC 本地高速运行**：剑桥大学、阿兰·图灵研究所与微软研究院联合在《Nature》发表端到端 AI 天气预报模型 Aardvark Weather，直接从原始气象观测数据端到端输出预报，可在普通桌面 PC 上以数十倍速度运行，精度与效率大幅领先传统超算数值预报管线。
  - 相关链接：[GitHub](https://github.com/annavaughan/aardvark-weather-public)

### 智能体与开发工具

- **Google Gemini 上线 Canvas 画布与文档转播客功能**：Google 为 Gemini 正式上线交互式工作区画布（Canvas）功能，支持实时编写与预览代码及文档协同编辑，并支持将文档一键转换为播客风格的音频概览（Audio Overview）。
  - 相关链接：[官网](https://deepmind.google/)

### 多模态与生成式 AI

- **OpenAI 推出新一代 GPT-4o 语音识别与合成模型**：OpenAI 发布新一代语音识别模型 GPT-4o-transcribe / GPT-4o-mini-transcribe 与语音合成模型 GPT-4o-mini-tts，基于多模态基座显著降低复杂语境识别错误率，支持开发者在数分钟内构建可实时对话的语音智能体。
  - 相关链接：[官网](https://openai.com/)
- **生图模型新锐 Reve Image 1.0 发布，主打电影感与排版精度**：图像生成黑马 Reve Image 1.0（前期代号 Halfmoon）正式亮相，凭借出色的电影感美学表现、精确文字排版与高提示词遵循度，迅速引起海外创作者关注并在生图盲测榜中名列前茅。
  - 相关链接：[官网](https://app.reve.com)
- **Topaz Labs 上线新一代 16 倍超分图像修复模型**：Topaz Labs 上线新一代 AI 图像修复与增强模型，支持高达 16 倍的超分辨率细节重建，能够有效恢复低画质图像中的精细纹理与边缘锐度。
  - 相关链接：[官网](https://www.topazlabs.com)
- **HPC-AI Tech｜最强开源视频生成模型 Open-Sora 2.0 正式发布**：HPC-AI Tech 正式发布并开源 11B 参数视频生成模型 Open-Sora 2.0，在大幅压低训练成本的同时实现商业级画质，并在人类偏好盲测中击败混元视频与 Runway 等同类模型。
  - 相关链接：[GitHub](https://github.com/hpcaitech/Open-Sora)
- **Stability AI 开源 3D 视角合成视频模型 Stable Virtual Camera**：Stability AI 开源生成式多视角合成模型 Stable Virtual Camera，可从单张或多张输入图像生成具有 3D 一致性的任意相机轨迹视频，实现高质量虚拟运镜效果。
  - 相关链接：[GitHub](https://github.com/Stability-AI/stable-virtual-camera)
- **Roblox 发布并开源原生 3D 基础模型 Cube 3D**：Roblox 发布并开源原生 3D 基础模型 Cube 3D，通过 3D 形状词元化（3D Shape Tokenizer）将三维几何体像文本一样进行序列建模，支持文本直接生成可交互的 3D 资产与场景。
  - 相关链接：[GitHub](https://github.com/Roblox/cube)
- **阿里开源单图秒级生成 3D 动画数字人模型 LHM**：阿里巴巴通义实验室推出大型可动画人体重建模型 LHM，基于多模态 Transformer 与 3D 高斯泼溅技术，仅凭单张人物照片即可在数秒内生成高保真、可直接驱动动作的 3D 数字人模型。
  - 相关链接：[GitHub](https://github.com/aigc3d/LHM) · [论文](https://arxiv.org/abs/2503.10625)
- **Pika 官宣视频对象级操控与替换功能**：AI 视频平台 Pika 官宣上线对象级视频操控功能，支持在已有视频画面中精准替换、添加或交互控制指定物体，同时保持光影与动作的自然融合。
- **KwaiVGI｜快手研究人员推出视频视角重定位模型 ReCamMaster**：快手可灵团队研究人员推出单视频相机视角重渲染框架 ReCamMaster，可在保留原视频动态主体与场景细节的前提下，按全新相机轨迹重拍视频，例如让画面中的大象实现逼真转身视角切换。
  - 相关链接：[GitHub](https://github.com/KwaiVGI/ReCamMaster) · [论文](https://arxiv.org/abs/2503.11647)
- **MIT 与 NVIDIA 推出“自回归+扩散”混合图像生成模型 HART**：MIT 与英伟达研究团队提出混合自回归扩散图像生成模型 HART，先利用自回归 Transformer 快速生成图像整体草图结构，再通过轻量级残差扩散模块精细修复纹理细节，兼顾生成速度与高分辨率画质。
  - 相关链接：[GitHub](https://github.com/mit-han-lab/hart) · [论文](https://arxiv.org/abs/2410.10812)
- **纽约大学研发高精度食物视觉识别与热量估算模型**：纽约大学研究人员训练出基于深度学习的食物视觉识别与营养估算系统，仅通过餐食照片即可精准估算热量与营养成分，即使面对遮挡与复杂烹饪菜品仍达到约 80% 的识别准确率。

### 机器人与硬件前沿

- **NVIDIA 开源首个“快慢思考”双系统人形机器人模型 Isaac GR00T N1**：英伟达开源通用人形机器人视觉-语言-动作（VLA）基础模型 Isaac GR00T N1，采用类人脑“快慢思考”双系统架构，将高层视觉语言推理与低层连续动作控制结合，助力人形机器人执行复杂泛化操作任务。
  - 相关链接：[GitHub](https://github.com/NVIDIA/Isaac-GR00T) · [论文](https://arxiv.org/abs/2503.14734)
- **众擎、波士顿动力与宇树科技密集展示人形机器人高难度动作**：人形机器人运动控制迎来密集展示：众擎机器人上演《功夫》斧头帮经典舞蹈，波士顿动力展示流畅街舞与侧手翻动作，宇树科技 G1 人形机器人则完成了全球首例原地侧空翻。
- **康奈尔大学研发基于声呐的 AI 手语翻译戒指 SpellRing**：康奈尔大学团队研发出可穿戴手语翻译智能戒指 SpellRing，集成微型声呐与惯性测量单元（IMU）实时追踪手指精细位移，通过深度学习模型将连续指拼手语翻译为文字，准确率达 92%。
  - 相关链接：[论文](https://arxiv.org/abs/2502.10830)
- **IntuiCell 研发出具备仿生数字神经系统的持续学习机器狗 Luna**：瑞典初创公司 IntuiCell 推出搭载仿生“数字神经系统”的四足机器狗 Luna，不依赖海量预训练数据，而是模仿生物神经机制在与现实环境的实时互动中自主学习行走与适应，并引入专业训犬师进行交互训练。

### 行业动态与生态

- **Sam Altman 复盘 DeepSeek 冲击并剧透 GPT-5 将开放免费使用**：Sam Altman 公开表示 DeepSeek 的成功是 OpenAI 的重要教训，早期隐藏思维链与高昂定价为 DeepSeek-R1 提供了走红契机；同时透露 GPT-5 已进入最终测试阶段，未来将向用户开放免费使用。
  - 相关链接：[官网](https://openai.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
