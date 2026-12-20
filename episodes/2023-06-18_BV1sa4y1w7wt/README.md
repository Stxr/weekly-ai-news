[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=14) · [← 上一期（第 013 期）](../2023-06-11_BV1GP411B7Mk/README.md) · [下一期（第 015 期） →](../2023-06-25_BV17s4y1r7CM/README.md)

# 第 014 期｜盘点一周AI大事(6月18日)｜第一批AI已经出现了电子包浆

> 发布日期：2023-06-18 · 视频时长：2:21 · [观看 B 站原视频](https://www.bilibili.com/video/BV1sa4y1w7wt/)

## 本期概览

本周 OpenAI 为 API 引入原生 Function Calling 并大幅降价，Meta 接连抛出世界模型架构 I-JEPA 与语音模型 Voicebox，AMD 发布 192GB 显存芯片 MI300X，“模型坍塌”论文则对合成数据递归训练敲响警钟。

## 内容整理

### 大模型与前沿研究

- **Meta 开源世界模型新架构 I-JEPA：在抽象表征空间理解世界**：Yann LeCun 主导的 Meta AI 团队开源世界模型新架构 I-JEPA，摒弃像素级补全范式，转而在抽象表征空间预测缺失区域的语义信息，以更低算力消耗学习真实世界结构。
  - 相关链接：[GitHub](https://github.com/facebookresearch/ijepa) · [论文](https://arxiv.org/abs/2301.08243)
- **Shumailov 等研究团队｜论文警告“模型坍塌”：AI 训练数据递归污染将致能力不可逆退化**：研究论文《递归的诅咒》发出警告：若模型持续使用 AI 生成的合成数据递归训练自身，会迅速遗忘原始真实数据分布并发生“模型坍塌（Model Collapse）”，呈现类似“电子包浆”式的退化。同期调研显示约 45% 的数据标注员已在使用 AI 辅助标注。
  - 相关链接：[论文](https://arxiv.org/abs/2305.17493)

### 智能体与开发工具

- **OpenAI API 重大更新：引入 Function Calling 并大幅降本增效**：OpenAI 推出重磅 API 更新，为 `gpt-3.5-turbo` 与 `gpt-4` 正式引入 Function Calling（函数调用）能力，使大模型可稳定输出结构化参数并自主调用外部工具与 API；同时新增 16K 上下文版本并将部分接口价格最高下调 75%。
  - 相关链接：[官网](https://openai.com/)
- **Salesforce 发布 AI Cloud，微软用 AI 取代 Cortana，Framer 上线 AI 建站**：企业级应用加速重构：Salesforce 推出整合数据安全层的 AI Cloud；微软在 Windows 端推整合 Bing Chat 的桌面助手以取代 Cortana，并携手奔驰将 ChatGPT 引入车载语音；Framer AI 上线文生网站工具；GitHub 调研显示 92% 程序员已在日常使用 AI 编程工具。
  - 相关链接：[官网 (www.salesforce.com)](https://www.salesforce.com/) · [官网 (www.framer.com)](https://www.framer.com/)

### 多模态与生成式 AI

- **Meta 发布跨语种通用语音生成模型 Voicebox**：Meta 发布通用多语言语音生成模型 Voicebox，基于 Flow Matching 技术，仅需极短音频样本即可克隆音色并支持跨六种语言的文本引导语音生成、降噪与局部语音编辑。
  - 相关链接：[官方博客](https://ai.meta.com/research/voicebox/) · [论文](https://arxiv.org/abs/2306.15687)
- **Google 发布虚拟试衣模型 TryOnDiffusion 落地购物场景**：Google 发布基于 Parallel-UNet 架构的虚拟试衣模型 TryOnDiffusion，仅凭单张服装图即可在多种真实体型与肤色模特身上自然模拟衣物褶皱与贴合效果，并已上线 Google Shopping。
  - 相关链接：[项目主页](https://tryondiffusion.github.io/) · [论文](https://arxiv.org/abs/2306.08276)
- **Adobe Illustrator 上线 AI 着色，AI 助披头士提取列侬原声制作新歌**：Adobe Illustrator 上线 AI 生成式重新着色（Generative Recolor），支持文本一键重绘矢量插画配色；此外，披头士乐队借助 AI 音频分离技术从老旧录音带中提取约翰·列侬人声，用于完成乐队“最后一首”新歌。
  - 相关链接：[官网](https://www.adobe.com/)

### 机器人与硬件前沿

- **AMD 发布旗舰 AI 芯片 Instinct MI300X 正面挑战 H100**：AMD 正式发布旗舰级 AI 加速芯片 Instinct MI300X，单卡集成高达 192GB HBM3 显存与 5.3 TB/s 带宽，可单卡容纳大参数量大模型推理与训练，正面挑战英伟达 H100。
  - 相关链接：[官网](https://www.amd.com/)

### 行业动态与生态

- **法国 Mistral AI 获 1.05 亿欧元种子轮融资，英伟达投资数字人独角兽 Synthesia**：成立仅数周的法国 AI 初创公司 Mistral AI 宣布完成 1.05 亿欧元（约 1.13 亿美元）破纪录种子轮融资，由前 DeepMind 与 Meta 核心研究员领衔，致力打造欧洲本土开源与商业大模型。与此同时，英伟达 NVentures 参投数字人独角兽 Synthesia 9000 万美元 C 轮融资，后者估值突破 10 亿美元。
  - 相关链接：[官网](https://mistral.ai/)
- **欧洲议会通过《欧盟 AI 法案》草案，麦肯锡测算 AI 年增 4.4 万亿美元产值**：欧洲议会投票通过《欧盟人工智能法案》草案，对大模型提出严格数据透明度要求；英国政府获 OpenAI、DeepMind 与 Anthropic 模型早期访问权；Meta 酝酿开源商用大模型持续施压闭源阵营；麦肯锡测算生成式 AI 每年可为全球贡献 4.4 万亿美元经济增量，AI 亦逐步走入融资路演、宗教布道与急诊医患沟通等日常场景。
  - 相关链接：[官网](https://www.synthesia.io/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
