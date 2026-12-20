[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=127) · [← 上一期（第 126 期）](../2025-09-14_BV1VbpAz6EGe/README.md) · [下一期（第 128 期） →](../2025-09-28_BV1HjnfzuEUQ/README.md)

# 第 127 期｜盘点一周AI大事(9月21日)｜逆转老年痴呆

> 发布日期：2025-09-21 · 视频时长：1:57 · [观看 B 站原视频](https://www.bilibili.com/video/BV1p6JdzwERm/)

## 本期概览

本周 OpenAI GPT-5-Codex 与 ICPC 编程世界杯满分印证 AI 编码实力超越人类，Google 市值破 3 万亿美元且 Chrome 全面接入 Gemini；开源动画、3D、时序预测与深度研究智能体百花齐放。

## 内容整理

### 大模型与前沿研究

- **ICPC 编程世界杯：OpenAI 推理模型斩获满分，Gemini 摘得金牌**：在 ICPC 2025 国际大学生程序设计竞赛世界总决赛中，OpenAI 推理模型拿下全部题目满分超越所有人类队伍，Google Gemini 同样摘得金牌，标志着 AI 竞赛编程能力正式超越人类顶尖选手。
  - 相关链接：[官网 (openai.com)](https://openai.com/) · [官网 (deepmind.google)](https://deepmind.google/)
- **xAI 发布 Grok 4 Fast，支持 200 万上下文且成本降十倍**：马斯克旗下 xAI 发布高性价比模型 Grok 4 Fast，支持高达 200 万 Token 上下文窗口且推理成本降低十倍；同时透露下一代 Grok 5 即将启动大规模训练。
- **Google 开源时序预测模型 TimesFM 2.5**：Google 开源时间序列预测基础模型 TimesFM 2.5，以仅 2 亿参数实现高达 16K 步长的上下文预测与连续分位数估计，广泛适用于商品销量、金融与宏观经济走势预测。
  - 相关链接：[GitHub](https://github.com/google-research/timesfm)
- **DeepMind 用 AI 发现流体力学不稳定奇点，推进百年难题破解**：Google DeepMind 联合高校团队在《Science》发表研究，利用物理信息神经网络首次系统性发现 Navier-Stokes 等经典流体力学方程中的不稳定奇点家族，推进千禧年数学难题研究。
  - 相关链接：[论文](https://arxiv.org/abs/2509.14185) · [官网](https://deepmind.google/)
- **Stanford / Arc Institute｜科学家用 Evo 大模型首次从零生成可杀灭耐药菌的 AI 噬菌体**：斯坦福大学与 Arc Institute 利用基因组大模型 Evo 成功从零生成并合成世界首批功能性 AI 噬菌体基因组，在实验室中成功繁殖并精准杀灭耐药细菌。

### 智能体与开发工具

- **OpenAI 上线编码模型 GPT-5-Codex，复杂任务可连续运行 7 小时**：OpenAI 推出专为软件工程打造的编码模型 GPT-5-Codex，针对复杂代码库重构与终端操作深度优化，单次复杂任务可连续自主运行长达 7 小时，收获开发者极高口碑。
  - 相关链接：[官网](https://openai.com/)
- **阿里开源 30B 深度研究智能体 Tongyi DeepResearch**：阿里通义实验室开源深度研究智能体 Tongyi DeepResearch，采用 30B 总参数（激活约 3B）架构，在长程网络检索与复杂信息综合研究任务上媲美 OpenAI Deep Research。
  - 相关链接：[GitHub](https://github.com/Alibaba-NLP/DeepResearch)
- **Notion 3.0 接入自主智能体，支持 20 分钟长程多步骤执行**：Notion 正式发布 3.0 版本并全面引入自主智能体（AI Agents），支持智能体跨数十个文档、数据库及外部协作工具自主连续工作长达 20 分钟以完成复杂多步骤任务。
- **Gamma 上线 3.0 PPT 智能体，一句话修改整套幻灯片**：AI 演示文稿平台 Gamma 推出 3.0 PPT 智能体，用户仅需一句话指令即可对整套演示文稿的结构、排版与图文内容进行全局重构与批量修改。
- **Zoom 上线数字化身会议分身智能体**：Zoom 上线会议分身智能体功能，支持构建逼真的用户数字化身并自动代为参加常规线上会议，完成基础沟通与纪要同步。

### 多模态与生成式 AI

- **Luma 发布首个推理视频模型 Ray 3，支持 4K HDR 导出**：Luma AI 发布首个具备推理能力的视频生成模型 Ray 3，能够在生成过程中进行自我反思与迭代优化画面物理细节，并支持直接导出电影级 4K HDR 视频。
- **Meshy 发布 3D 生成模型 Meshy 6，支持一键 3D 打印导出**：3D 生成平台 Meshy 更新至 Meshy 6，大幅提升单图生成 3D 网格的拓扑结构与 PBR 材质贴图精度，支持直接导出可用于 3D 打印的高质量模型资产。
- **阿里开源动画与角色替换模型 Wan2.2-Animate**：阿里开源 14B 参数角色动画模型 Wan2.2-Animate，仅需一张参考人物图和一段驱动视频即可精准迁移表情与肢体动作，支持高保真动作捕捉与视频角色替换。
  - 相关链接：[Hugging Face](https://huggingface.co/Wan-AI/Wan2.2-Animate-14B)
- **字节跳动联合清华开源音画同步视频模型 HuMo**：字节跳动联合清华大学开源以人物为中心的视频生成框架 HuMo，支持结合文本、参考图像与音频进行协同控制，生成具备高度主体一致性与精准口型同步的剧情视频。
  - 相关链接：[GitHub](https://github.com/Phantom-video/HuMo)
- **YouTube 向创作者免费开放 Veo 3、20 语种口型配音与 AI 剪辑**：YouTube 面向创作者免费开放多项 AI 工具，包括免费调用 Veo 3 生成视频片段、支持 20 种语言的带口型同步自动配音翻译以及 AI 一键智能成片剪辑。

### 机器人与硬件前沿

- **Meta 发布带屏智能眼镜及肌电神经手环**：Meta 正式发布内置高清微显示屏的智能眼镜 Meta Ray-Ban Display，并标配采用肌电信号技术的神经腕带（Meta Neural Band），实现无声微手势“意念操控”。

### 行业动态与生态

- **OpenAI 发布用户调研报告并宣布上线年龄分级机制**：OpenAI 发布大规模用户使用调研报告，显示约七成 ChatGPT 对话聚焦生活建议而非纯工作场景；同时宣布将推出年龄分级机制，面向成年用户开放更宽松的成人话题限制。
  - 相关链接：[官网](https://openai.com/)
- **Google 市值破 3 万亿美元，Chrome 全面接入 AI 且 Gemini 反超 ChatGPT**：摆脱反垄断分拆阴霾的 Google 市值突破 3 万亿美元大关；随着 Chrome 浏览器全面接入 Gemini AI 能力，Gemini 应用下载量正式超越 ChatGPT 登顶榜首。
  - 相关链接：[官网](https://deepmind.google/)
- **Retro Biosciences 开启细胞重编程逆转老年痴呆临床试验**：Sam Altman 投资的抗衰老生物科技公司 Retro Biosciences 宣布开启临床试验，探索利用细胞重编程技术让大脑细胞恢复年轻状态，以逆转阿尔茨海默病等神经退行性疾病。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
