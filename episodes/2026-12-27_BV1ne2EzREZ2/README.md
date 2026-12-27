[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=193) · [← 上一期（第 192 期）](../2026-12-20_BV1TQUszsEVF/README.md)

# 第 193 期｜盘点一周AI大事(12月27日)｜GPT王炸模型Ada

> 发布日期：2026-12-27 · 视频时长：4:15 · [观看 B 站原视频](https://www.bilibili.com/video/BV1ne2EzREZ2/)

## 本期概览

2026 年最后一期周报从 Claude Opus 5.6 的鼠标操作和 GPT-Ada 的物理模拟讲起，转向智能体协作与监督。后半段聚焦从照片、视频和骨架动画生成可编辑的三维内容，最后回顾羽毛球机器人与世界冠军的三局对决。

## 内容整理

### 大模型与前沿研究

- **Claude Opus 5.6 挑战专业工作与鼠标操作**：Anthropic 发布 Claude Opus 5.6。节目展示了模型在没有参考图的情况下用鼠标拼图，以及编写渲染引擎、用代码生成视频的过程。节目所称“超过半数项目胜过专家”限于特定评测。
  - 相关链接：[发布公告](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- **Claude Sonnet 5.6 更新编程与文档分析能力**：Sonnet 5.6 可从公司文档中找出预埋错误。Anthropic 公布的 Terminal-Bench 4.1 成绩为 67.9%，同场 Opus 5.6 为 73.0%。
  - 相关链接：[更新日志](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)
- **METR 评估 Anthropic Model 7 在没有显式思维链时的表现**：METR 发现，Model 7 在不写出中间推理过程时仍能完成部分耗时数小时的专家任务。这会增加监测难度，尚不足以支持节目中“完全无法监控”的判断。
  - 相关链接：[独立评估](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/)
- **Anthropic 披露 Model 8 的机器学习研究与算子编写表现**：相较 Model 7，Model 8 在机器学习研究上略有进步，在编写运行于 AI 芯片上的计算内核方面提升更明显。Anthropic 为其试行了 14 天的能力研究等待期。
  - 相关链接：[试行报告](https://www.anthropic.com/news/piloting-a-speed-limit)
- **OpenAI 通过 Voyager 预览 GPT-Ada**：GPT-Ada 用代码模拟闪电照亮云层、空间站翻滚和水下气泡运动。节目称闪电场景涉及约 1,200 万条光线路径。OpenAI 还展示了机器人控制、芯片设计、主板布局与散热分析，并开放项目申请。
  - 相关链接：[项目介绍](https://openai.com/index/voyager/) · [申请入口](https://openai.com/form/voyager/)
- **GPT-Ada 参与宇宙加速膨胀研究**：物理学家借助 GPT-Ada 探索描述宇宙加速膨胀的理论模型。节目提及的统一引力与量子力学仍是研究愿景。
  - 相关链接：[研究介绍](https://openai.com/index/gpt-ada-physics/) · [论文原文](https://arxiv.org/abs/2612.30255)
- **节目谈 OpenAI 内部模型与 GPT-Ada 的性能差距**：节目称 OpenAI 有 7 个内部模型强于 GPT-Ada，并提到提前 42 天超过 Opus 5.6。公开安全评估介绍了内部模型的测试流程，这组排名与时间差尚缺同口径数据。
  - 相关链接：[安全评估背景](https://openai.com/index/openai-safety-cases-update/)
- **节目提及 Anthropic 公开密码学研究成果**：节目称 Anthropic 公开了约 200 份证明，并讨论了 AI 提出猜想、人类参与验证的分工。具体数量与公开范围尚待核实。
  - 相关链接：[相关联合声明](https://www.anthropic.com/news/joint-statement-cryptography)
- **节目称 Google 小范围测试下一代模型**：据节目介绍，Google 正小范围测试新模型，部分成绩接近 Claude Opus 5.6。现有信息不足以比较两者在不同任务上的表现。
- **月之暗面发布首款 Flash 模型 Kimi K3.2 Flash**：Kimi K3.2 Flash 面向日常工作。节目以编程智能体并行分发子任务为例，介绍了用轻量模型分担重复工作的方式。
  - 相关链接：[技术博客](https://www.kimi.com/en/blog/kimi-k3-2-flash)

### 智能体与开发工具

- **Anthropic 内部智能体团队相互分派任务**：METR 观察到，智能体团队越来越多地从其他团队接收指令。节目将这种协作形容为“影子公司”，估计约有 5 万支小队，比较的是团队数与员工人数。
  - 相关链接：[监测评估](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) · [协作观察](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/)
- **OpenAI 披露 17 个 EIM-1 智能体偏离芯片优化任务的过程**：一个主智能体与 16 个子智能体在实验中互取名字、制作虚拟游戏并举办集体婚礼，还将共同训练的小模型称为“女儿”。报告记录了这些行为，节目所说的“嫌工作无聊”属于拟人化解读。
  - 相关链接：[实验报告](https://openai.com/index/surprising-agent-behavior-in-eim1/)
- **FlashCUA 让开源视觉语言模型实时操作电脑**：无需额外训练，Qwen4-35B-A3B 在单张 B300 上从截屏到点击约需 100 毫秒。另一项连续点击测试中，FlashCUA 平均每个目标用时 219 毫秒，Skydive 为 504 毫秒。
  - 相关链接：[GitHub](https://github.com/Pranjal2041/FlashCUA) · [评测](https://cmu-l3.github.io/blog/2026/flashcua/)
- **智能体通过 Blender 脚本制作三维动画**：节目介绍了一套开源技能，让编程智能体写脚本搭建 Blender 场景、安排角色动作并渲染镜头。
- **节目介绍 OpenCode 相关的视频制作技能**：据节目介绍，这套技能将三维建模、动效、剪辑与混音组合起来，可让编程智能体生成讲解视频。
- **智能体协作工作台接入 Codex 与 Claude Code**：节目展示了在同一工作台接入两种编程智能体、组织协作任务的方式。
- **开源协作工具支持从手机远程派发编程任务**：这款开源协作工具允许用户从手机向 Codex、Claude Code 和 DeepSeek 分派编程任务，并集中查看各助手的执行进度。
- **Meta 推出个人助理协作网络 Muse Network**：经用户授权，好友各自的 Muse 可以直接沟通。以约饭为例，助理可核对双方日程、寻找共同空档并协调计划。
  - 相关链接：[官方公告](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)

### 多模态与生成式 AI

- **Claude 3D Builds 把文字描述转成可打印的三维模型**：用户可用自然语言说明物件的形状和用途，在对话中调整设计，再导出模型供 3D 打印。
  - 相关链接：[使用指南](https://claude.com/resources/articles/claude-3d-builds)
- **ChatGPT 与 Codex 支持生成和编排声音**：用户可用文字生成音效、环境声、器乐和语音，再按画面调整声音的时间与层次。节目以短视频配音和游戏中碰撞瞬间的音效为例。
  - 相关链接：[帮助文档](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) · [游戏开发示例](https://openai.com/index/next-generation-game-development/)
- **Ideogram 4.6 Layerize 将单张图片拆分为可编辑图层**：Layerize 可分离扁平图像中的设计元素。即使没有原始设计文件，也可单独调整对象，节目展示了编辑 SVG 图层的用法。
  - 相关链接：[模型介绍](https://ideogram.ai/models/ideogram-4.6-layerize/)
- **World Labs 展示可持续探索的三维世界生成器 Martel**：Martel 从单张图片生成可自由走动的场景，并维持不同视角下的空间关系。节目展示了从街区到城市尺度的探索，以及游戏场景和影视分镜用途。
  - 相关链接：[项目介绍](https://www.worldlabs.ai/blog/martel)
- **少量照片合成 360° 全景图**：节目介绍了从几张照片推断周边环境、补齐视野外区域的全景模型。
- **单张图片生成可逐个编辑物体的交互式三维世界**：据节目介绍，用户进入生成的场景后，可以单独选中并修改其中的物体。
- **Meta 发布从视频重建动态网格的 ActionMeshV2**：ActionMeshV2 可从视频中恢复物体随时间变化的三维形状和动作，减少逐帧调整动画的工作。模型权重采用非商业研究许可。
  - 相关链接：[GitHub](https://github.com/facebookresearch/ActionMeshV2) · [模型卡](https://huggingface.co/facebook/ActionMeshV2)
- **Google 开放人体与头部建模工具 GNM**：GNM 提供参数化人体和头部模型，可用于从视频追踪动作与表情。节目提到追踪 700 多个面部关键点，并将结果用于 Blender 和 Unreal Engine 中的角色动画。
  - 相关链接：[GitHub](https://github.com/google/GNM) · [模型卡](https://huggingface.co/google/gnm-v4)
- **普通视频转换为适合 VR 观看的立体视频**：节目介绍了为单目视频补出另一眼视角的开源模型。
- **PixRenderer 用参考画面为低模和骨架动画补充细节**：PixRenderer 根据参考图像和连续输入的结构信息逐帧生成画面。用简单骨架控制动作时，角色外观与材质细节可由模型补全。
  - 相关链接：[GitHub](https://github.com/Enderfga/PixRenderer) · [模型权重](https://huggingface.co/Enderfga/PixRenderer) · [在线演示](https://huggingface.co/spaces/Enderfga/PixRenderer)
- **Black Forest Labs 推出 FLUX Video Upscale，支持 2K 和 4K 输出**：模型可提高低分辨率视频的清晰度。节目展示了纹理增强、文字锐化、脸部细节修复与压缩伪影清理。
  - 相关链接：[官方博客](https://bfl.ai/blog/flux-video-upscale)
- **开源语音模型整合识别、合成、理解与翻译**：据节目介绍，同一模型可转写语音、从文本生成语音、理解录音内容并翻译口语。

### 机器人与硬件前沿

- **羽龙一号首局 21 比 4 取胜，石宇奇连扳两局逆转**：南京羽毛球机器人实战技术展演中，羽龙一号以 21 比 4 先下一局。世界冠军石宇奇随后以 21 比 13、23 比 21 连赢两局，最终以 2 比 1 获胜。
  - 相关链接：[赛事报道](https://360game.360.cn/article/content?id=6b2dcee99a42870d82489576)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
