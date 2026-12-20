[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=92) · [← 上一期（第 091 期）](../2025-01-12_BV1sKcVegEry/README.md) · [下一期（第 093 期） →](../2025-01-26_BV12LfzYGEn6/README.md)

# 第 092 期｜盘点一周AI大事(1月19日)｜AI复活猛犸象

> 发布日期：2025-01-19 · 视频时长：1:16 · [观看 B 站原视频](https://www.bilibili.com/video/BV1kXwkesEZD/)

## 本期概览

本周基础架构与 AI+生命科学齐头并进：Google 推出类人脑记忆模型 Titans，Sakana AI 发布自适应模型 Transformer²，OpenAI 确认 o3-mini 即将上线；同时 Luma Ray 2 与开源 3D/虚拟试穿走红，AI 抗蛇毒蛋白与 Colossal 2 亿美元复活猛犸象引发广泛瞩目。

## 内容整理

### 大模型与前沿研究

- **OpenAI 确认推理模型 o3-mini 通过安全评估即将上线**：Sam Altman 宣布高性价比推理模型 o3-mini 已完成内部安全评估，确认将在未来几周内正式上线 ChatGPT 服务。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布类人脑长短期记忆架构 Titans**：Google Research 发表受人脑记忆机制启发的新型神经网络架构 Titans，将短期注意力与测试时可学习的长期神经记忆、持久记忆模块结合，成功将上下文高效扩展至 200 万以上 token。
  - 相关链接：[论文](https://arxiv.org/abs/2501.00663) · [GitHub](https://github.com/lucidrains/titans-pytorch)
- **Sakana AI 推出推理期动态自适应模型 Transformer²**：Sakana AI 提出自演化自适应模型框架 Transformer²，通过在推理时动态组合强化学习训练的任务专家向量来调节权重矩阵奇异分量，以更小参数规模实现跨越传统静态微调的任务泛化能力。
  - 相关链接：[论文](https://arxiv.org/abs/2501.06252) · [GitHub](https://github.com/SakanaAI/self-adaptive-llms)
- **诺奖得主 David Baker 利用 AI 设计出可中和蛇毒的新型蛋白**：2024 年诺贝尔化学奖得主 David Baker 团队在《Nature》发表研究，利用生成式 AI 从头设计出全新微型蛋白，可高效结合并中和致死性眼镜蛇神经毒素，比传统抗蛇毒血清更安全、耐高温且廉价。

### 多模态与生成式 AI

- **Luma AI 发布高真实度视频生成模型 Ray 2**：Luma AI 正式发布新一代大型视频生成模型 Ray 2，算力规模提升至前代 10 倍，生成视频在物理规律遵从度、动态连贯性与画面真实感上实现大幅跃迁。
- **腾讯混元 (Hunyuan3D-2)｜开源图片一键转 3D 模型工具上线并引发创作热潮**：新一代图片一键生成 3D 资产系统（如腾讯开源混元 3D 2.0）上线，支持由单张参考图快速生成高精度几何网格与高分辨率纹理贴图，大幅提升 3D 创作效率。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/Hunyuan3D-2)
- **Leffa 等开源项目｜开源 AI 虚拟试穿项目走红开源社区**：AI 虚拟试穿开源项目（如基于注意力流场学习的 Leffa 等）在社区爆火，能够在保持人物姿态与纹理细节的同时实现秒级高保真服装试穿与迁移。
  - 相关链接：[GitHub](https://github.com/franciszzj/Leffa) · [Hugging Face](https://huggingface.co/spaces/franciszzj/Leffa)

### 机器人与硬件前沿

- **皮质仿生研究联盟 (Cortical Bionics)｜脑机接口成功为仿生假肢建立精细多维触觉感知**：芝加哥大学、匹兹堡大学等机构研究人员在《Science》发表成果，通过脑机接口向体感皮层发送精密微电流刺激，成功让假肢使用者感知物体边缘、曲率、方向与动态滑动等精细触觉。
- **.lumen 推出基于自动驾驶 AI 的可穿戴盲人导航眼镜**：欧洲助盲科技公司 .lumen 推出搭载“行人自动驾驶”视觉 AI 技术的可穿戴智能导航眼镜，模拟导盲犬行为模式实时识别障碍与路径，帮助视障人士在真实世界自由行走。
  - 相关链接：[官网](https://www.dotlumen.com/)

### 行业动态与生态

- **硅谷巨头向特朗普就职典礼捐款，Meta 调整内容与多元化政策**：美国主要科技巨头纷纷向特朗普就职典礼捐赠 100 万美元；其中 Meta 宣布大幅调整内容审核机制并削减 DEI 相关项目，引发硅谷政治风向转向讨论。
- **AI 换脸假冒“布拉德·皮特”实施跨国诈骗，受害者损失约 85 万美元**：不法分子利用 AI 换脸图片与合成语音伪装成好莱坞演员布拉德·皮特，对一名法国女性实施长期情感诈骗，累计骗取约 83 万欧元（约 85 万美元），再次敲响深度伪造反诈警钟。
- **Colossal 获 2 亿美元融资，用 AI 基因组技术推进猛犸象复活计划**：基因编辑与物种复活公司 Colossal Biosciences 完成 2 亿美元新一轮融资（估值超百亿美元），其利用 AI 解析复原古猛犸象完整基因组并结合亚洲象干细胞培养胚胎，加速推进猛犸象、袋狼与渡渡鸟等灭绝物种复活工程。
  - 相关链接：[官网](https://colossal.com/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
