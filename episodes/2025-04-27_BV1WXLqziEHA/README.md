[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=106) · [← 上一期（第 105 期）](../2025-04-21_BV1Gn51zqEbz/README.md) · [下一期（第 107 期） →](../2025-05-04_BV1hZVAz7Eom/README.md)

# 第 106 期｜盘点一周AI大事(4月27日)｜OpenAI 6月发布最强开源模型

> 发布日期：2025-04-27 · 视频时长：1:37 · [观看 B 站原视频](https://www.bilibili.com/video/BV1WXLqziEHA/)

## 本期概览

本周 AI 迈向经验学习与物理世界泛化：DeepMind 提出“经验时代”，OpenAI 计划推出开源推理模型，微软开源 1-bit 框架 BitNet，Physical Intelligence 发布家务通用模型 π0.5。

## 内容整理

### 大模型与前沿研究

- **OpenAI 计划 6 月发布高水准开源推理模型，支持工具调用与宽松商用许可**：OpenAI 披露计划最早于 6 月推出一款具备强劲推理能力的开放权重模型，内部基准测试领先 Llama 4 与满血版 DeepSeek-R1，支持原生工具与搜索/生图接口调用，并拟采用比 Gemma 和 Llama 更宽松的商用许可协议。
  - 相关链接：[官网](https://openai.com/)
- **DeepMind 发表《欢迎来到经验时代》论文，指明后人类数据时代 AI 演进方向**：强化学习先驱 David Silver 与图灵奖得主 Richard Sutton 联合发表重磅论文《Welcome to the Era of Experience》，指出单纯依赖静态人类数据的预训练正触及天花板，AI 正在迈入通过与真实世界持续交互生成经验数据、借强化学习实现超人突破的“经验时代”。
  - 相关链接：[官网](https://deepmind.google/)
- **微软开源原生 1-bit 大模型 BitNet b1.58 2B4T 与 bitnet.cpp 框架**：微软正式开源原生 1.58-bit（三值权重）大模型 BitNet b1.58 2B4T 与极致压缩推理框架 bitnet.cpp，大幅压缩内存与能耗开销，使普通桌面 CPU 也能流畅运行大规模语言模型。
  - 相关链接：[GitHub](https://github.com/microsoft/BitNet) · [Hugging Face](https://huggingface.co/microsoft/bitnet-b1.58-2B-4T)

### 智能体与开发工具

- **OpenAI 向普通免费用户开放轻量版 Deep Research（每月 5 次）**：OpenAI 向免费普通用户开放由 o4-mini 驱动的轻量版深度研究功能 Deep Research，每月免费提供 5 次额度，降低专业多源信息调研的使用门槛。
  - 相关链接：[官网](https://openai.com/)
- **微软 Copilot 上线数据分析智能体 Analyst Agent**：微软 Copilot 正式上线数据分析智能体 Analyst Agent，能够像专业数据科学家一样读取多份电子表格与文档数据、执行统计分析并自动生成可视化图表与洞察报告。
- **Descript 上线自然语言视频剪辑智能体 Underlord**：音视频编辑平台 Descript 全面上线内置剪辑智能体 Underlord，支持创作者直接通过自然语言指令自动完成口误剪除、B-Roll 素材匹配与成片精修。

### 多模态与生成式 AI

- **字节跳动发布高清文生图模型 Seedream 3.0，盲测紧追 GPT-4o**：字节跳动 Seed 团队推出双语高清文生图模型 Seedream 3.0，支持原生 2K 分辨率输出与高精度中英文小字排版生成，推理速度大幅提升，在盲测排行榜上紧追 GPT-4o 位居前列。
- **Tavus 上线高精度实时嘴型同步模型**：视频 AI 公司 Tavus 上线高精度零样本多语言嘴型同步模型（Hummingbird 等），实现音频流与人物唇形、面部微表情的像素级自然对齐。
- **两名大学生组建 Nari Labs 开源超拟真对话语音模型 Dia-1.6B**：由两名非资深背景大学生创立的 Nari Labs 训练并开源 1.6B 参数对话级文本转语音模型 Dia，能够一次性合成极其逼真的多人自然对话，支持笑声、叹气等非语言情绪表达与声音克隆。
  - 相关链接：[GitHub](https://github.com/nari-labs/dia) · [Hugging Face](https://huggingface.co/nari-labs/Dia-1.6B)

### 机器人与硬件前沿

- **TU Delft AI 自动驾驶无人机在世锦赛首次正面击败人类世界冠军**：在阿布扎比举行的 A2RL 自主无人机竞速世锦赛中，代尔夫特理工大学 MAVLab 研发的纯机载视觉与神经网络控制无人机在淘汰赛中正面对决并首次击败人类世界冠军飞手夺冠。
- **稀土磁体供应受限扰动特斯拉 Optimus 人形机器人生产线进度**：受稀土永磁材料出口管控影响，特斯拉 Optimus 人形机器人关键关节电机所需的稀土磁体供应链承压，产线与量产进度面临短缺扰动。
- **Physical Intelligence 发布具身基础模型 π0.5，实现陌生家居环境开箱即用**：具身智能明星初创公司 Physical Intelligence 发布新一代视觉-语言-动作（VLA）模型 π0.5，通过融合网页多模态知识、跨本体机器人数据与低层控制微调，使家务机器人能够开箱即用地在从未见过的陌生家庭环境中执行复杂整理与清洁任务。
  - 相关链接：[GitHub](https://github.com/Physical-Intelligence/openpi)

### 行业动态与生态

- **Google DeepMind (Demis Hassabis)｜Demis Hassabis 预测：AGI 最快 2030 年实现，AI 或将助人类攻克疾病**：Google DeepMind 首席执行官 Demis Hassabis 在专访中表示，通用人工智能（AGI）最快有望在 2030 年左右实现，AI 存在演化出自我意识的可能性，并预测到 2035 年前后 AI 有望助力人类攻克绝大多数疾病。
  - 相关链接：[官网](https://deepmind.google/)
- **Anthropic 启动“AI 模型福祉”研究，探讨 AI 意识阈值与数字尊严**：Anthropic 正式启动“模型福祉”（Model Welfare）研究项目，由专职研究员探讨前沿 AI 是否可能出现意识、偏好或痛苦体验，负责人评估当前大模型具备某种意识的概率约为 15%，并开始研究赋予模型拒绝严重侮辱或恶意交互的边界机制。
  - 相关链接：[官网](https://www.anthropic.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
