[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=97) · [← 上一期（第 096 期）](../2025-02-16_BV1UfAVeDEMg/README.md) · [下一期（第 098 期） →](../2025-03-02_BV1g498YLEmc/README.md)

# 第 097 期｜盘点一周AI大事(2月23日)｜GPT4.5下周上线，5月上线GPT5

> 发布日期：2025-02-23 · 视频时长：1:33 · [观看 B 站原视频](https://www.bilibili.com/video/BV1WhASe2E6m/)

## 本期概览

本周 AI 开源与硬核科研全面爆发：Grok 3 正式发布，国产视频大模型 Step-Video 与 SkyReels 接连开源，Figure Helix 与 Google 科学家智能体惊艳亮相，微软公布拓扑量子芯片 Majorana 1。

## 内容整理

### 大模型与前沿研究

- **OpenAI 加速扩容算力，预告下周上线 GPT-4.5 并拟开源 o3-mini**：OpenAI 加速扩充推理与训练算力集群，宣布即将于下周正式上线 GPT-4.5、预计 5 月推出 GPT-5，并释放未来将轻量推理模型 o3-mini 开源的信号。
  - 相关链接：[官网](https://openai.com/)
- **马斯克正式发布 Grok 3，推理与 DeepSearch 限时免费开放**：xAI 正式发布基于 20 万卡集群训练的 Grok 3，带来 Think 深度推理模式与 DeepSearch 联网检索功能并面向用户限时免费开放，同时以极低内容限制和较少的审查围栏引发社区热议。
- **悉尼科技大学 (UTS)｜全自主无监督算法 Torque Clustering 发表，无需标注即可发现数据规律**：悉尼科技大学研究团队在 IEEE TPAMI 正式发表全自主无监督算法 Torque Clustering（TORC），借鉴星系合并的引力力矩平衡原理，无需人工标注与预设聚类数量即可从任意数据中自动发现结构，在千组数据集评测中取得极高准确率。
  - 相关链接：[GitHub](https://github.com/JieYangBruce/TorqueClustering)
- **英伟达与 Arc 开源基因组大模型 Evo 2，可解析并合成生命 DNA 序列**：英伟达与 Arc Institute 携手开源史上最大基因组基础模型 Evo 2，基于 StripedHyena 2 架构并在覆盖所有生命域的 9.3 万亿个碱基对上训练，支持 100 万碱基超长上下文，不仅可精准预测致病突变，还能从零设计全新基因组序列。
  - 相关链接：[GitHub](https://github.com/ArcInstitute/evo2)

### 智能体与开发工具

- **Google 发布 AI Co-Scientist：48 小时破解科学家十年科研谜题**：Google 发布基于 Gemini 2.0 打造的多智能体科研助手 AI Co-Scientist，在细菌耐药性验证中仅用 48 小时便独立推导出的核心假设，与生物学家团队秘密研究了 10 年才得出的未公开结论完全一致。
  - 相关链接：[官网](https://deepmind.google/)

### 多模态与生成式 AI

- **Google 开源视觉语言模型 PaliGemma 2 mix，多任务开箱即用**：Google 推出全新开源视觉语言模型系列 PaliGemma 2 mix，结合 SigLIP 视觉编码器与 Gemma 2 解码器，针对 OCR 识别、多尺度图像描述、目标检测与图像分割等混合任务开箱即用。
  - 相关链接：[官网](https://deepmind.google/)
- **阶跃星辰开源 Step-Video 系列视频大模型，主攻复杂运动生成**：国产视频大模型迎来开源井喷：阶跃星辰正式开源 300 亿参数视频生成模型 Step-Video-T2V 及图生视频模型 Step-Video-TI2V，重点攻克复杂物理运动与长镜头连贯性生成难题。
  - 相关链接：[GitHub (Step-Video-T2V)](https://github.com/stepfun-ai/Step-Video-T2V) · [GitHub (Step-Video-TI2V)](https://github.com/stepfun-ai/Step-Video-TI2V)
- **昆仑万维开源 AI 短剧视频生成模型 SkyReels-V1**：昆仑万维开源面向 AI 短剧与影视叙事的人像中心视频生成基座模型 SkyReels-V1，强化人物表情细节、微动作演绎及影视级镜头的连贯生成表现。
  - 相关链接：[GitHub](https://github.com/SkyworkAI/SkyReels-V1)
- **阿里推出 Animate Anyone 2 并官宣即将开源 Wan2.1 视频模型**：阿里推出支持环境交互与角色一致性替换的动画模型 Animate Anyone 2，同时宣布即将正式开源新一代全能视频生成基础模型 Wan2.1（通义万相 2.1）。
  - 相关链接：[GitHub](https://github.com/Wan-Video/Wan2.1)
- **Pika 上线 Pikaswaps，支持视频内任意对象动态替换**：Pika 上线视频局部编辑功能 Pikaswaps，用户只需圈选画面区域并输入提示词或参考图，即可一键替换视频中的人物服饰、手持物品或背景元素。
- **微软发布动作游戏生成模型 Muse（WHAM），可推演游戏交互画面**：微软研究院联合 Xbox 团队发布游戏世界与人类动作生成模型 Muse（WHAM），基于海量游戏实机交互数据训练，能够根据当前画面与手柄操作指令实时推演并生成连贯的游戏玩法序列。
  - 相关链接：[GitHub](https://github.com/dweam-team/wham)

### 机器人与硬件前沿

- **Figure 发布快慢思考双系统机器人 VLA 大脑模型 Helix**：Figure AI 推出通用人形机器人 VLA 大脑模型 Helix，首创类似人类大脑「慢思考+快思考」的 System 2/System 1 双系统架构，实现高频 35 自由度上肢协同控制、零样本抓取海量未知物体以及双机器人默契协作。
- **OpenAI 投资的 1X 发布新一代家用人形机器人 NEO Gamma**：OpenAI 投资的人形机器人公司 1X 正式发布面向家庭场景的新一代机器人 NEO Gamma，采用温和的针织柔性外壳与拟人化自然步态，借助 VLA 模型安全执行端茶、整理等家庭服务。
- **Clone Robotics 展示仿生肌骨机器人 Protoclone，逼近《西部世界》形态**：仿生机器人公司 Clone Robotics 展示高拟真肌骨人形机器人 Protoclone V1，完整复刻人类 206 块骨骼并搭载超千根液压人工肌纤维，外观与解剖结构逼近科幻剧集《西部世界》的「接待员」。
- **微软发布拓扑量子芯片 Majorana 1，开辟高稳定性量子比特新路径**：微软重磅发布全球首款基于拓扑核心架构的量子芯片 Majorana 1，首次利用新型拓扑导体材料诱导出既是自身反粒子的马约拉纳准粒子，从而构建具备极强抗干扰能力的拓扑量子比特，将实用量子超算时间表大幅提前。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
