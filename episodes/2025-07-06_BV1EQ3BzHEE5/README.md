[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=116) · [← 上一期（第 115 期）](../2025-06-29_BV1qb3AznEQV/README.md) · [下一期（第 117 期） →](../2025-07-13_BV1mguwzdENE/README.md)

# 第 116 期｜盘点一周AI大事(7月6日)｜AI合成人类

> 发布日期：2025-07-06 · 视频时长：1:56 · [观看 B 站原视频](https://www.bilibili.com/video/BV1EQ3BzHEE5/)

## 本期概览

本周 AI 跨学科与开源多模态成果密集涌现：Sakana 开源多模型协作框架 TreeQuest，微软发布超强医疗诊断系统 MAI-DxO，B站、阿里与字节分别在动漫视频、动作克隆与视频配音开源前沿工具，SynHG 合成人类染色体计划正式启动。

## 内容整理

### 大模型与前沿研究

- **Grok 4 跑分泄露，“人类最后的考试”获 45% 得分**：尚待正式发布的 Grok 4 测试分数曝光，在超高难度综合推理基准 Humanity's Last Exam 中拿下 45% 的成绩，大幅领先同期 Gemini 模型。
- **Helmholtz Munich / Marcel Binz｜科学家发布人类心理决策预测基础模型 Centaur**：跨学科科研团队基于 Llama-3.1-70B 与覆盖 1000 万次人类决策的 Psych-101 数据集微调出认知基础模型 Centaur，在《Nature》发表并精准预测人类在各类未见心理实验中的选择。
  - 相关链接：[GitHub](https://github.com/marcelbinz/Llama-3.1-Centaur-70B) · [Hugging Face](https://huggingface.co/marcelbinz/Llama-3.1-Centaur-70B)
- **微软推出准确率达人类医生 4 倍的 AI 诊断系统 MAI-DxO**：微软推出多智能体医疗诊断协调系统 MAI-DxO，模拟多学科医生团队协同会诊并迭代申请检查项目，在复杂疑难病例测试中的诊断准确率达到人类专业医生的 4 倍。
  - 相关链接：[论文](https://arxiv.org/abs/2506.22405)

### 智能体与开发工具

- **Sakana AI 开源多模型协作推理框架 TreeQuest**：Sakana AI 开源基于自适应分支蒙特卡洛树搜索（AB-MCTS）的多模型协作框架 TreeQuest，让 ChatGPT、Gemini 与 DeepSeek 等模型优势互补并互相纠错，在 ARC-AGI 取得 30% 高分。
  - 相关链接：[GitHub](https://github.com/SakanaAI/treequest) · [论文](https://arxiv.org/abs/2503.04412)
- **Shortcut 上线“超人级”Excel 表格智能体**：由 MIT 背景团队打造的表格智能体 Shortcut 上线，支持自然语言一键构建 DCF 等复杂财务模型与透视表，在 Excel 世锦赛经典赛题中速度超越人类冠军 10 倍。
  - 相关链接：[官网](https://www.shortcut.ai/)

### 多模态与生成式 AI

- **Bilibili 开源动漫视频生成模型 AniSora V3**：哔哩哔哩开源专注二次元场景的动漫视频生成模型 AniSora V3，支持一键生成连贯番剧片段，并提供时空遮罩控制与单图生成 360 度角色旋转视频等能力。
  - 相关链接：[GitHub](https://github.com/bilibili/Index-anisora)
- **字节跳动推出全身与手部动作克隆框架 X-UniMotion**：字节跳动提出统一且身份无关的全身动作表征框架 X-UniMotion，结合扩散 Transformer 可同时精准克隆复杂手部动作、身体姿态与面部表情。
  - 相关链接：[论文](https://arxiv.org/abs/2508.09383)
- **Morphic 上线单图角色一致性模型 One-Shot Character**：AI 创作平台 Morphic 上线 One-Shot Character 功能，创作者仅凭单张人物参考图即可锁定角色形象特征，在不同镜头与场景切换中保持稳定视觉一致性。
  - 相关链接：[官网](https://www.morphic.com/)
- **阿里通义开源思维链视频配音框架 ThinkSound**：阿里巴巴通义实验室开源基于多模态思维链（CoT）的交互式视频配音框架 ThinkSound，能够分步解析画面动作与声学环境，合成与视频高度同步的拟真音效。
  - 相关链接：[论文](https://arxiv.org/abs/2506.21448) · [GitHub](https://github.com/QwenAudio/ThinkSound)
- **Songscription 推出 AI 听歌自动生成乐谱工具**：音乐 AI 工具 Songscription 上线音频自动记谱功能，支持直接解析歌曲音频并转录生成适配多种乐器的精准乐谱。

### 机器人与硬件前沿

- **Carnegie Mellon University｜CMU 非侵入式脑电波头戴设备实现单指级机械手控制**：卡内基梅隆大学团队在《Nature Communications》发布非侵入式脑机接口突破，通过深度学习实时解码头戴式脑电波（EEG）信号，首次实现单根手指级别的灵巧机械手控制。

### 行业动态与生态

- **Meta 高薪挖角 OpenAI 研究员，奥特曼发声回应**：Meta 超级智能实验室被曝从 OpenAI 挖角多名顶尖研究员；Sam Altman 回应称真正的核心骨干并未动摇，批评竞争对手仅靠高薪驱动而非使命感。
- **Cloudflare 上线 Pay Per Crawl，支持站长向 AI 爬虫收费**：Cloudflare 推出 Pay Per Crawl（按次抓取付费）公测功能，基于 HTTP 402 状态码建立结算机制，允许网站站长向抓取内容的 AI 爬虫直接收取版权费用。
  - 相关链接：[官网](https://www.cloudflare.com/)
- **牛津大学 / 萨里大学｜牛津研究发现头皮微弱电刺激可辅助提升数学解题效率**：牛津大学与萨里大学发表研究显示，通过经颅随机噪声电刺激（tRNS）作用于大脑前额叶可提升基础较弱者的数学学习能力，但对本就擅长数学的高手反而会产生负作用。
- **哥伦比亚大学｜哥大 AI 显微寻精系统 STAR 助力 18 年不孕夫妇成功妊娠**：哥伦比亚大学生殖中心利用 AI 视觉追踪与微流控平台 STAR，在一小时内从重度无精症患者样本的数百万帧显微图像中成功寻获健康精子，帮助不孕 18 年夫妇圆梦。
- **Wellcome Trust / SynHG｜科学家正式启动“合成人类基因组计划” SynHG**：英国惠康信托联合剑桥、牛津等顶尖高校正式启动“合成人类基因组计划”（SynHG），获 1000 万英镑资助，目标 5 年内借助 AI 从头编写并合成第一条人类染色体。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
