[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=111) · [← 上一期（第 110 期）](../2025-05-25_BV1zHj3zREt4/README.md) · [下一期（第 112 期） →](../2025-06-08_BV1mST9zPEFE/README.md)

# 第 111 期｜盘点一周AI大事(6月1日)｜AI修改自己代码完成进化

> 发布日期：2025-06-01 · 视频时长：1:45 · [观看 B 站原视频](https://www.bilibili.com/video/BV1tx7rztESH/)

## 本期概览

本期看点集中在开源推理与自进化智能体：DeepSeek-R1-0528 幻觉减半逼近 o3，Flux.1 Kontext 改图超越 GPT-4o，Sakana 推出自改代码进化的达尔文智能体 DGM，Perplexity Labs 与 Opera Neon 掀起工作流智能体潮。

## 内容整理

### 大模型与前沿研究

- **DeepSeek 发布新版 R1-0528：推理逼近 o3/o4-mini，幻觉率减半**：DeepSeek 发布重要升级版开源推理模型 DeepSeek-R1-0528，推理能力大幅跃升至紧追 OpenAI o3 与 o4-mini 的第一梯队，幻觉率降低约一半，同时强化了前端编程、JSON 输出与函数调用能力。
  - 相关链接：[Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528) · [GitHub](https://github.com/deepseek-ai)
- **Sakana AI 推出“达尔文智能体”DGM，通过自改代码将编程跑分从 20% 提至 50%**：Sakana AI 联合 UBC 推出达尔文哥德尔机 DGM，智能体通过不断改写自身代码并在真实编程基准上实证进化，令 SWE-bench 得分从 20% 飙升至 50%，突破了模型部署后无法自我迭代的限制。
  - 相关链接：[论文](https://arxiv.org/abs/2505.22954) · [GitHub](https://github.com/jennyzzt/dgm)
- **AI 科研多点开花：助力发现小行星、刷新逆合成预测纪录并将线虫延寿 75%**：AI 在自然科学多学科取得实质突破：大学生团队借助 AI 在观测数据中成功发现新小行星；科研团队开发出刷新准确率纪录的化学逆合成路径 AI 模型；Scripps 研究所与 Gero 团队用图神经网络设计的多靶点抗衰老化合物将秀丽隐杆线虫寿命延长近 75%。

### 智能体与开发工具

- **Claude 上线语音模式，全面接入日历、待办与邮件生态**：Anthropic 为 Claude 正式上线语音交互模式，并打通个人日历、待办清单与邮件上下文，进一步向全天候个人工作助理形态演化。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Google 推出本地应用 AI Edge Gallery，支持手机离线直跑大模型**：Google 开源移动端本地大模型运行应用 AI Edge Gallery，支持用户在手机离线环境下直接加载并运行多种开源多模态及文本大模型。
  - 相关链接：[GitHub](https://github.com/google-ai-edge/gallery)
- **ElevenLabs 推出 AI 批量外呼功能，支持自动化语音用户调研**：ElevenLabs 上线 AI 批量语音外呼功能，支持企业部署高拟真对话语音智能体自动拨打电话开展客户沟通与用户调研。
- **Perplexity 上线 Perplexity Labs，一句话自动生成报告、代码与迷你应用**：Perplexity 推出项目式工作区智能体 Perplexity Labs，用户仅需一次提问即可自主调研并生成图文报告、分析图表、代码、交互式仪表盘乃至迷你 Web 应用。
  - 相关链接：[官网](https://www.perplexity.ai/)
- **Opera 发布智能体浏览器 Opera Neon，支持代订酒店、填表与做 PPT**：Opera 推出 AI 智能体浏览器 Opera Neon，原生集成网页行动代理、深度研究与编程能力，可自动代用户预订酒店、填写表格与制作 PPT。

### 多模态与生成式 AI

- **Black Forest Labs 上线 FLUX.1 Kontext，上下文精准改图能力超越 GPT-4o**：Black Forest Labs 推出多模态上下文图像生成与编辑模型 FLUX.1 Kontext，支持文本与图像双输入协同编辑，在局部修改与多轮迭代中对原图细节和角色一致性的保留能力超越 GPT-4o。
  - 相关链接：[Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev)
- **Hume AI 发布语音模型 EVI 3，情绪共情与真实度超越 GPT-4o**：Hume AI 推出第三代共情语音交互基础模型 EVI 3，在情绪理解、共情表达与语音自然真实度方面超越 GPT-4o 语音模式。
  - 相关链接：[官网](https://hume.ai/)
- **Google 发布手语翻译模型 SignGemma，支持手语转语音文本并预告开源**：Google 发布基于 Gemma 架构开发的手语理解与翻译模型 SignGemma，能够实时将手语动作转换为自然语音与文本，并计划于下半年开源。
  - 相关链接：[官网](https://deepmind.google/)

### 机器人与硬件前沿

- **ETH Zurich 研发出羽毛球机器狗 ANYmal，视觉运动统一训练实现人机对打**：苏黎世联邦理工学院工程师利用强化学习将视觉感知与全身运动控制统一训练，使四足机器狗 ANYmal 能够依靠机载立体相机追踪羽毛球轨迹，并与人类选手连续对打。
- **高速乒乓球陪练机器人｜高速乒乓球机器人亮相：每秒 19 米回球并可模仿人类击球风格**：工程团队研发出高速乒乓球机械臂系统，峰值击球速度达每秒 19 米（逼近职业运动员水平），可精准打出旋转球并模仿任意人类对手的打法进行陪练。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
