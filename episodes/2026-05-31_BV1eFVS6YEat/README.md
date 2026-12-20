[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=163) · [← 上一期（第 162 期）](../2026-05-24_BV1RHGH6DEPy/README.md) · [下一期（第 164 期） →](../2026-06-07_BV1AgEh6kEad/README.md)

# 第 163 期｜盘点一周AI大事(5月31日)｜Claude重夺最强

> 发布日期：2026-05-31 · 视频时长：2:53 · [观看 B 站原视频](https://www.bilibili.com/video/BV1eFVS6YEat/)

## 本期概览

Anthropic 本周全面领跑：Claude Opus 4.8 重夺跑分榜首，H 轮融资估值超越 OpenAI，安全模型 Claude Mythos 预告上线；Google 数学模型攻克 9 道埃尔德什难题，3D 物理建模、游戏世界模型与音视频工具密集上新。

## 内容整理

### 大模型与前沿研究

- **Anthropic 升级旗舰模型 Claude Opus 4.8**：基准跑分超越 GPT 系列重夺第一，显著改善以往模型“假装完成任务”的行为问题；配合 Claude Code 可自主编排动态工作流，并行调度上百个智能体处理超大型复杂任务。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Claude Mythos 发现上万高危漏洞并定档 6 月上线**：专注于前沿推理与高阶网络安全攻防的新一代安全向模型，在内部测试中已自主发现超过 1 万个高危零日软件漏洞，官方预告将于 6 月正式投入受控防御场景上线。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 数学模型攻克 9 道埃尔德什难题与 44 个 OEIS 猜想**：Google 数学大模型联合形式化证明系统挑战 300 余道埃尔德什（Erdős）公开难题，成功攻克 9 题（含两道悬而未决 56 年的难题），并额外证明了 44 个 OEIS 整数序列猜想。
  - 相关链接：[官网](https://deepmind.google/)
- **Meta 开源新一代生物蛋白质大模型 ESM**：专注于蛋白质结构预测与生物分子设计的新一代开源生物大模型，多项核心预测指标超越 AlphaFold，有望将原本耗时数月的药物研发早期发现缩短至几天。
- **高校研究团队｜高校专家训练启发式标注教学 AI 老师**：常春藤高校研究者开发出启发式 AI 教师系统，摒弃直接给出标准答案的做法，而是通过界面实时标注与手绘草图逐步引导学生独立思考与推导解法。

### 智能体与开发工具

- **OpenAI｜Codex 电脑控制正式登陆 Windows 平台**：Codex 桌面控制能力正式登陆 Windows 系统，无需额外配置 Mac 设备即可操控本地电脑执行任务，并支持通过手机端远程下发指令与追踪执行进度。
  - 相关链接：[官网](https://openai.com/)
- **开源前端美学与网页“去塑料味” Agent 技能走红**：围绕消除 AI 生成网页“塑料感”的 Frontend Aesthetics 与网页重构技能在开源社区走红，可自动剔除千篇一律的紫蓝渐变、修正布局间距，让编程智能体稳定输出具设计感的现代前端页面。
- **Figma 上线实时代码双向编辑工具 Figma Make Now**：支持直连本地代码仓库并生成实时交互 UI 预览，设计师在画布中调整页面元素后可直接同步回源代码，打通“设计即代码、代码即设计”的双向工作流。
  - 相关链接：[官网](https://www.figma.com/)
- **Harvard MIMS 等研究团队｜开源自组织科研智能体框架 AutoScientists**：去中心化多智能体科研实验框架，让多个并行智能体小组通过共享实验日志同步探索状态、记录有效方向与失败路径，在长周期科研基准上击败传统主从式子智能体框架。
  - 相关链接：[GitHub](https://github.com/mims-harvard/AutoScientists) · [论文](https://arxiv.org/abs/2605.28655)

### 多模态与生成式 AI

- **CapCut 上线 AI 无限画布功能**：上线 AI 无限画布工作区，创作者可在画面任意区域进行视觉标注并下发指令，驱动 AI 连续生成与延展多样化视频与设计创意。
- **开源图像重打光模型平滑修复废片曝光**：开源图像重打光模型，能够对既有照片进行平滑精细的光照与曝光重建，在不引入额外噪点与伪影的前提下修复欠曝或过曝废片。
- **英伟达开源像素扩散超分模型 PiD**：用条件像素空间扩散解码器取代传统 VAE 解码环节，将潜在特征解码与 4×/8× 超分辨率融为一体，使常规图像生成模型直接输出锐利清晰的 2K–4K 高清图。
  - 相关链接：[GitHub](https://github.com/nv-tlabs/PiD) · [Hugging Face](https://huggingface.co/nvidia/PiD)
- **英伟达开源自然语言视觉定位分割模型**：开源开放词汇视觉定位与分割模型，支持通过一句自然语言描述精确查找并分割画面中的任意对象，大幅提升自动化数据标注与图文检索效率。
  - 相关链接：[官网](https://www.nvidia.com/)
- **xAI 上线图生视频模型 Grok Imagine Video 1.5**：xAI 上线新一代图生视频模型，综合跑分表现击败 Seedance，支持音画同步动态生成并采用较为宽松的内容生成策略。
- **开源免传统渲染管线的高保真 CG 毛发模型**：开源面向影视与游戏制作的生成式毛发模型，无需依赖耗时昂贵的传统 3D 物理渲染流程即可直接合成高保真毛发细节。
- **开源手机拍照生成可编辑 3D 场景重建模型**：开源轻量级多视角 3D 场景重建方案，仅需使用普通手机拍摄数张照片，无需专业扫描设备即可快速生成可编辑的 3D 房屋与建筑场景。
- **开源 FPS 游戏世界模型 SCOPE**：基于 CrossFPS 多游戏动作数据集训练的交互式游戏世界模型，采用空间动作解耦模块支持 10-DoF 高频操作，凭单张图即可实时推演可游玩的 FPS 游戏画面。
  - 相关链接：[GitHub](https://github.com/z2tong/SCOPE) · [Hugging Face](https://huggingface.co/zizhaotong/SCOPE) · [论文](https://arxiv.org/abs/2605.23345)
- **ACE Robotics / 开源社区｜开源仿真级物理 3D 建模模型 PhysX-Omni**：在 PhysXVerse 物理资产集上训练的统一 3D 生成框架，单个模型一体化完成刚体、柔性体与关节物体的 3D 建模、骨骼绑定及物理交互属性合成，直接面向机器人仿真。
  - 相关链接：[GitHub](https://github.com/physx-omni/PhysX-Omni) · [Hugging Face](https://huggingface.co/ACERobotics/PhysX-Omni) · [论文](https://arxiv.org/abs/2605.21572)
- **Google 推出 4 摄像头全息数字人通信方案**：推出面向远程沉浸式通信的全息数字人技术（Google Beam），仅通过四颗空间摄像头捕捉真人动作与光影，即可实时重建全息人像并自然融入目标环境。
  - 相关链接：[官网](https://deepmind.google/)
- **ElevenLabs 上线新一代音乐模型 Music v2**：全面升级 AI 音乐生成模型，大幅提升人声情绪表现力、音效层次与编曲质感，支持风格迁移与分段局部编辑，中文人声演唱自然度显著增强。
  - 相关链接：[官网](https://elevenlabs.io/)
- **ElevenLabs 上线多语种情感配音模型 Dubbing v2**：支持保留原说话人音色与情感语气翻译 90 余种外语，并自动对齐原始说话时长，彻底消除机械“翻译腔”，成为短剧出海与跨语种视频二创利器。
  - 相关链接：[官网](https://elevenlabs.io/)

### 行业动态与生态

- **Anthropic 完成 H 轮融资，估值反超 OpenAI**：Anthropic 正式宣布完成 H 轮融资，最新公司估值正式超越 OpenAI，跻身全球估值最高的私营人工智能实验室。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
