[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=161) · [← 上一期（第 160 期）](../2026-05-10_BV1C75J6YEKM/README.md) · [下一期（第 162 期） →](../2026-05-24_BV1RHGH6DEPy/README.md)

# 第 161 期｜盘点一周AI大事(5月17日)｜AI终于正常说话

> 发布日期：2026-05-17 · 视频时长：2:59 · [观看 B 站原视频](https://www.bilibili.com/video/BV1PSLH6VE3A/)

## 本期概览

本周人机交互与端侧智能迎来拐点：Thinking Machines 发布 200ms 全双工交互模型打破回合制对话，Codex 打通手机遥控且周活破 400 万，Google 亮出安卓大脑与 Veo 4，多款开源视频与 3D 模型集中发布。

## 内容整理

### 大模型与前沿研究

- **贝勒医学院等神经科学团队｜全麻大脑神经元预测下一词研究揭示人脑与 AI 机制同源**：发表于《Nature》的研究首次记录了人类全身麻醉无意识状态下海马体单个神经元的精细语言活动，发现大脑即便处于无意识状态仍会解析语音、辨识词性并预测下一个词，其信息处理机制与现代大模型预测 Token 的机制高度一致。

### 智能体与开发工具

- **Codex 打通 ChatGPT 手机端远程控电脑，周活破 400 万**：OpenAI 升级 ChatGPT 移动端 App 并打通桌面端 Codex 能力，支持用户在手机端随时远程调度电脑上的 Codex 执行代码开发、电脑操作与浏览器办公任务；目前 Codex 周活跃用户已突破 400 万，进化为高活跃度自主办公智能体。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布 Android 系统级自主大脑 Gemini Intelligence**：Google 发布深度融入 Android 系统的智能体大脑 Gemini Intelligence，可像真人一样跨多个手机 App 串联完成复杂任务，并具备主动上下文意图理解能力，能在用户开口前预判并代为完成操作。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 推出视觉感知交互功能“Gemini 光标”**：Google 推出桌面辅助工具 Gemini 光标，用户只需轻晃鼠标即可随时呼出 AI，系统会自动感知光标周围的屏幕视觉内容，无需冗长文字描述即可秒懂局部修改意图。
  - 相关链接：[官网](https://deepmind.google/)
- **Kimi 上线智能体浏览器扩展，赋能网页提取与复刻**：Kimi 推出本地智能体浏览器扩展，通过本地守护进程为各类 OpenClaw 自主智能体提供实时浏览器控制与已登录会话复用能力，支持自动提取网页结构甚至一键复刻任意前端页面。
- **Sakana AI 发布多模型智能体指挥官 Conductor Model / Fugu**：Sakana AI 发布基于强化学习训练的多智能体调度“指挥官”系统 Fugu（核心为 Conductor 模型），能够精准评估不同大模型的强项与短板并动态分工、组织交叉审查，还能针对各模型“性格”编写差异化提示词以充分榨干底层模型性能。
  - 相关链接：[官网](https://sakana.ai/)
- **Adaption 发布自动化模型训练系统 AutoScientist**：Adaption Labs 发布自动化模型训练研究员 AutoScientist（含端侧小模型版本 Tiny AutoScientist），能够根据目标场景自动挑选与重构数据集、联合优化超参数与训练配方并持续迭代直至收敛，实现无需人工调参的自动化模型研发。
  - 相关链接：[官网](https://adaptionlabs.ai/)

### 多模态与生成式 AI

- **Google Veo 4 曝光：融合绘图能力实现视频内精准数学推导**：Google 新一代旗舰视频生成模型 Veo 4 实测能力曝光，深度融合 Nano Banana 的精确作图与视频生成能力，甚至能在动态视频画面中连续写出逻辑完全正确的数学公式推导；Google I/O 2026 还将同步亮相下一代旗舰大模型与 Google 版自主智能体。
  - 相关链接：[官网](https://deepmind.google/)
- **Thinking Machines 发布 200ms 全双工实时交互模型 Interaction Models**：由 Mira Murati 创立的 Thinking Machines Lab 发布原生全双工交互模型 Interaction Models，彻底打破传统语音模型的回合制等待模式，以 200ms 微回合流式架构实现边听边看边说、同声传译以及随时被打断插嘴；后台异步推理模型协同处理复杂工具调用，使人机语音对话流畅度逼近真人。
  - 相关链接：[官网](https://thinkingmachines.ai/)
- **面壁智能开源手机离线多模态模型 MiniCPM-V 4.6**：面壁智能发布并开源端侧多模态小模型 MiniCPM-V 4.6（约 1.3B 参数，采用 SigLIP2-400M 与 Qwen3.5-0.8B 结合混合 4x/16x 视觉 Token 压缩），支持在手机端完全离线本地运行，断网状态下即可流畅完成高精度识图、多图推理与视频内容理解。
  - 相关链接：[GitHub](https://github.com/OpenBMB/MiniCPM-V) · [Hugging Face](https://huggingface.co/openbmb/MiniCPM-V-4.6)
- **开源无 VAE 端到端像素空间图像生成模型**：开源社区兴起无 VAE 像素级扩散生成新路线（如 EPG 与 PixelGen），摒弃传统的潜空间压缩与 VAE 解码模块，直接让神经网络在像素空间端到端生成图像，大幅消除常见“AI 味”伪影，成片真实感逼近实拍照片。
  - 相关链接：[GitHub (EPG)](https://github.com/AMAP-ML/EPG) · [论文](https://arxiv.org/abs/2510.12586) · [GitHub (PixelGen)](https://github.com/Zehong-Ma/PixelGen)
- **开源高可控运镜视频生成模型 Warp-as-History**：研究人员开源可控运镜视频生成模型 Warp-as-History，支持仅基于单段视频训练泛化，并严格遵循用户指定的三维相机运动轨迹生成高一致性视频镜头。
  - 相关链接：[GitHub](https://github.com/yyfz/Warp-as-History) · [论文](https://arxiv.org/abs/2605.15182)
- **开源自然语言视频重打光模型 Relit-LiVE**：研究人员开源无需相机位姿先验的视频重打光模型 Relit-LiVE，通过联合建模环境光视频保证物理一致与时序稳定性，支持自然语言指令直接重新曝光与布光，省去繁琐的视频后期调色。
  - 相关链接：[GitHub](https://github.com/zhuxing0/Relit-LiVE) · [论文](https://arxiv.org/abs/2605.06658)
- **工程师开源电影级皮克斯风格 LoRA**：工程师开源电影级皮克斯（Pixar）风格 LoRA 微调权重，能够高还原度生成具备柔和质感与电影布光的 3D 卡通角色及场景。
- **Tencent ARC｜开源像素级还原图生 3D 模型 Pixal3D**：研究人员开源像素对齐图像生 3D 模型 Pixal3D，引入显式像素反投影条件机制，仅靠单张图像即可精准还原 3D 建模几何与纹理细节，模型精度可直接满足 3D 打印需求。
  - 相关链接：[GitHub](https://github.com/TencentARC/Pixal3D) · [论文](https://arxiv.org/abs/2605.10922)
- **开源自然语言生成带关节交互 3D 模型**：研究人员开源交互式 3D 资产生成模型，支持通过自然语言直接生成带有可动关节与物理交互结构的 3D 模型，高效服务游戏资产制作与机器人仿真训练。
- **NVIDIA 开源分钟级可探索世界模型 SANA-WM**：英伟达联合 MIT 开源高效世界模型 SANA-WM（2.6B 参数），采用 Gated DeltaNet 混合线性注意力与双分支 6-DoF 相机轨迹控制，单张 GPU 即可根据单图生成分钟级 720p 可探索 3D 交互世界视频流。
  - 相关链接：[GitHub](https://github.com/NVlabs/Sana) · [Hugging Face](https://huggingface.co/collections/Efficient-Large-Model/sana-wm-6a08211324798e4bba8bb3d6)
- **开源音画同步跨语种配音模型 Just-Dub-It**：研究人员开源音画联合视频配音模型 Just-Dub-It，通过轻量级 LoRA 改造基础音视频扩散模型，打破先配音后对嘴型的割裂流程，同步生成高拟真配音与自然面部嘴型，支持克隆原声说出 13 种外语，大幅赋能视频出海与短剧本地化。
  - 相关链接：[GitHub](https://github.com/justdubit/just-dub-it) · [论文](https://arxiv.org/abs/2601.22143)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
