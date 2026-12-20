[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=56) · [← 上一期（第 055 期）](../2024-04-28_BV13r421u7en/README.md) · [下一期（第 057 期） →](../2024-05-12_BV1hZ421j7Gj/README.md)

# 第 056 期｜盘点一周AI大事(5月5日)｜OpenAI即将开源神秘模型GPT2

> 发布日期：2024-05-05 · 视频时长：1:08 · [观看 B 站原视频](https://www.bilibili.com/video/BV1qi421k7jT/)

## 本期概览

本期聚焦神秘模型悬念与 AI 工程基建演进：OpenAI 匿名测试 gpt2-chatbot 引爆全网猜测，奥特曼为下代模型造势；Google 发布医疗大模型 Med-Gemini，GitHub 推出 Copilot Workspace，Meta 提出多 Token 预测，Scale AI 揭露跑分过拟合。

## 内容整理

### 大模型与前沿研究

- **OpenAI 神秘模型 gpt2-chatbot 现身盲测，推理编程能力引发热议**：匿名代号为 gpt2-chatbot 的神秘大模型现身 LMSYS 竞技场盲测，展现出惊人的数学、代码与推理表现；Sam Altman 公开澄清其并非传闻中的 GPT-4.5，引发社区对其真实归属的广泛猜测。
  - 相关链接：[官网](https://openai.com/)
- **Google 发布医疗领域 SOTA 多模态大模型 Med-Gemini**：Google 发布面向医疗健康领域的专业多模态大模型系列 Med-Gemini，覆盖临床文本推理、电子病历分析及 2D/3D 医学影像与基因组解读，在 MedQA 等多项医学基准测试刷新 SOTA。
  - 相关链接：[论文 (2404.18416)](https://arxiv.org/abs/2404.18416) · [论文 (2405.03162)](https://arxiv.org/abs/2405.03162)
- **Meta 提出多 Token 预测架构，兼顾前瞻推理与加速生成**：Meta FAIR 提出多 Token 预测（Multi-Token Prediction）训练新范式，令模型在每步前向计算时同时预测多个未来 Token，既增强了代码与推理中的全局前瞻性，又使大模型推理速度最高提升 3 倍。
  - 相关链接：[论文](https://arxiv.org/abs/2404.19737) · [GitHub](https://github.com/facebookresearch/lingua)
- **Scale AI 发布 GSM1K 评测，揭露大模型在 GSM8K 上存在背题过拟合**：Scale AI 构建全新人工小学数学测试集 GSM1K 并展开全面评测，发现多款开源及闭源大模型在经典 GSM8K 榜单上存在严重数据污染与“背题”过拟合，一旦面对新题推理准确率显著下滑。
  - 相关链接：[论文](https://arxiv.org/abs/2405.00332) · [GitHub](https://github.com/scaleapi/gsm1k_eval) · [Hugging Face](https://huggingface.co/datasets/ScaleAI/gsm1k)

### 智能体与开发工具

- **亚马逊正式上线企业级 AI 助手 Amazon Q**：亚马逊云科技（AWS）宣布企业级生成式 AI 助手 Amazon Q 正式全面上线，深度整合企业内部知识库与 AWS 云开发工作流，协助开发者编写代码、迁移系统与管理云资源。
  - 相关链接：[官网](https://aws.amazon.com/q)
- **GitHub 推出 AI 原生代理开发环境 Copilot Workspace**：GitHub Next 推出 AI 原生端到端开发工作区 Copilot Workspace，开发者只需用自然语言描述目标或关联 Issue，系统即可自动生成规范、实现方案并协同完成多文件编码与测试。
  - 相关链接：[项目主页](https://githubnext.com/projects/copilot-workspace)

### 机器人与硬件前沿

- **Brilliant Labs 发布首款全开源多模态 AI 眼镜 Frame**：初创公司 Brilliant Labs 正式推出全球首款开源多模态 AI 智能眼镜 Frame，采用轻量化日常眼镜造型并全面开放硬件设计与软件栈源码，支持实时视觉识别、语音交互与多语种翻译。
  - 相关链接：[GitHub](https://github.com/brilliantlabsAR/frame-codebase)
- **PsiQuantum 将在澳大利亚建造商用容错光子量子计算机**：量子计算公司 PsiQuantum 宣布与澳大利亚政府合作，将在布里斯班建造世界首台百万量子比特级商用容错硅光子量子计算机。
  - 相关链接：[官网](https://psiquantum.com)
- **Festo 发布微型自主集群飞行机器蜜蜂 BionicBee**：德国自动化巨头费斯托（Festo）发布仿生微型自主飞行机器人 BionicBee，单机仅重约 34 克、翼展 24 厘米，结合室内超宽带定位系统成为首个能够实现全自主无碰撞集群协同飞行的机器蜜蜂。
  - 相关链接：[官网](https://www.festo.com)

### 行业动态与生态

- **传 OpenAI 筹备推出 AI 搜索，奥特曼称 GPT-4“最愚蠢”为下代造势**：业内消息传出 OpenAI 筹备于 5 月 9 日推出 AI 搜索产品；与此同时 Sam Altman 在斯坦福大学演讲时为 GPT-5 造势，直言当前最强的 GPT-4 依然是“最愚蠢的模型”。
  - 相关链接：[官网](https://openai.com/)
- **科研团队｜研究揭示非洲数据标注外包深刻塑造了大模型的语言风格偏好**：语言学与 AI 研究人员分析发现，由于肯尼亚等非洲地区外包数据标注团队在 RLHF 阶段对文本偏好产生系统性影响，导致 ChatGPT 等大模型输出中高频涌现“delve”等具有当地英语风格的词汇特征。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
