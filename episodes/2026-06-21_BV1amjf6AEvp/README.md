[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=166) · [← 上一期（第 165 期）](../2026-06-14_BV1HXJA6AEQX/README.md) · [下一期（第 167 期） →](../2026-06-28_BV1KeTu64EQg/README.md)

# 第 166 期｜盘点一周AI大事(6月21日)｜Fable重新上线

> 发布日期：2026-06-21 · 视频时长：2:29 · [观看 B 站原视频](https://www.bilibili.com/video/BV1amjf6AEvp/)

## 本期概览

本周 GLM-5.2 测评跑分逼近顶尖闭源模型且仅需两台 Mac Studio 即可量化运行；OpenAI Codex 开放第三方模型接入并上线录屏转技能，多模态视频与世界模型密集上新。

## 内容整理

### 大模型与前沿研究

- **「GLM-5.2」第三方测评出炉，量化版两台 Mac Studio 即可运行**：开源 MoE 旗舰模型 GLM-5.2 第三方测评出炉，编程能力比肩顶尖闭源模型，综合跑分仅次于 Claude Fable 与 GPT-5.5，API 定价约为同梯队闭源模型的 1/5；量化版本体积压缩至约 200GB，两台 Mac Studio 即可本地运行，显著降低了 Vibe Coding 与 OpenClaw 等自主智能体的使用成本。智谱同时透露下一代 GLM 模型目标对标 Fable 水平。
  - 相关链接：[GitHub](https://github.com/zai-org/GLM-5) · [Hugging Face](https://huggingface.co/zai-org/GLM-5.2)
- **「Claude Fable」将于下周重新上线**：Anthropic 内部消息显示，此前下线的旗舰大模型 Claude Fable 将于下周重新恢复上线。
  - 相关链接：[官网](https://www.anthropic.com/)
- **「GPT-5.6」开启内测，视觉与推理能力再升级**：OpenAI 下一代旗舰模型 GPT-5.6 开启内测，视觉理解与复杂推理能力进一步提升，预计将于下周四正式发布并与 Claude Fable 正面交锋。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **OpenAI｜Codex 开放第三方与本地模型接入，并上线「录屏转技能」**：OpenAI Codex 宣布开放第三方模型接入，开发者可将底层推理模型替换为开源模型甚至本地模型；同时新增「录屏转技能」功能，只需向 Codex 演示一遍屏幕操作，即可自动解析并转化为可复用的自动化技能。
  - 相关链接：[官网](https://openai.com/)
- **Claude Design 重大升级，与 Claude Code 实现双向打通**：Claude Design 迎来重大升级，与 Claude Code 实现双向打通：工程项目可直接拖入设计编辑器修改页面布局，设计稿的调整也能实时同步回代码仓库继续开发，已能胜任绝大多数界面设计工作。
  - 相关链接：[官网](https://www.anthropic.com/)
- **开源社区推出 Claude Design 平替工具，支持一键复刻网站**：开源社区推出多款 Claude Design 本地替代方案，支持通过自然语言和参考输入一键复刻任意网站界面并生成可编辑前端工程。
- **Sakana AI 上线 SOTA 科研智能体「Marlin」**：Sakana AI 上线深度科研智能体 Marlin，只需输入研究主题即可持续自主检索、验证假设并解决信息冲突，最长连续运行 8 小时产出专业级行业研究报告与演示文稿。
  - 相关链接：[官网](https://sakana.ai)
- **工程师开源「图书转技能」Agent 技能转换工具**：开源开发者推出「图书转技能」工具流，可将任意专业工具书的知识与操作规范提炼并封装为供编码智能体直接调用的复用技能。
- **工程师开源 Claude 自动化视频剪辑工具**：开发者开源基于 Claude 的视频剪辑工具，可通过自然语言指令驱动智能体编排时间轴、生成过渡视频素材并添加画面动效。
- **Epic Games｜虚幻引擎上线 AI Agent 插件，一句话构建 3D 游戏场景**：虚幻引擎（Unreal Engine）上线 AI Agent 插件集成，开发者通过一句话描述即可驱动智能体在编辑器内自动搭建 3D 游戏场景与资产管线。

### 多模态与生成式 AI

- **工程师开源可一键生成发布级海报的「图文创作技能」**：开源社区发布「图文创作技能」工具包，支持 AI 智能体自动排版与配图，直接生成可用于发布的营销海报与图文内容。
- **xAI 上线 SOTA 视频生成模型「Grok Imagine Video 1.5」**：xAI 正式上线旗舰视频生成模型 Grok Imagine Video 1.5，大幅强化画面真实感与物理引擎模拟精度，并支持原生音画同步生成。
  - 相关链接：[官网](https://grok.com/)
- **开源研究｜研究员开源手机多图高保真 3D 重建模型**：研究团队开源新型 3D 场景重建模型，仅需用手机拍摄数张多角度照片即可快速重建出高保真 3D 场景。
- **阿里上线实时开放世界模型「HappyOyster 1.0」**：阿里巴巴上线实时交互式开放世界模型 HappyOyster 1.0，支持通过一句话提示生成可自由探索的数字世界，并允许用户在交互过程中通过自然语言实时改写剧情走向。
- **Zyphra 开源 SOTA 语音合成与声音克隆模型「ZONOS2」**：Zyphra 开源总参数 8B（激活 900M）的 MoE 语音合成模型 ZONOS2，基于数百万小时多语种语音数据训练，支持中文、零样本声音克隆与高表现力情感控制，可生成工作室级实时流式音频。
  - 相关链接：[GitHub](https://github.com/Zyphra/ZONOS2) · [Hugging Face](https://huggingface.co/Zyphra/ZONOS2)

### 机器人与硬件前沿

- **英伟达开源实时动作生成模型「MotionBricks」**：英伟达开源可扩展的实时神经动作生成框架 MotionBricks，无需传统骨骼绑定或针对性重训，即可实时驱动游戏 NPC 与人形机器人完成流畅的全身动作，生成速率高达 1.5 万帧。
  - 相关链接：[官网](https://www.nvidia.com/)
- **Sony AI｜乒乓球机器人「Ace」再进化，正式比赛击败人类奥运选手**：智能乒乓球机器人「Ace」在正式国际赛事规则下持续进化，能够基于高速多视角视觉追踪主动变化击球落点与旋转角度以迫使人类失误，并在对抗中击败人类奥运选手。

### 行业动态与生态

- **Anthropic 发布 40 万次 Claude Code 对话研报：领域经验比编程技能更关键**：Anthropic 发布覆盖约 20 万名用户、40 万次真实对话的 Claude Code 使用研报。数据显示任务能否成功与用户的编程水平关联不大，具备深厚专业领域经验的用户比纯软件工程师更易用好编程智能体。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
