[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=12) · [← 上一期（第 011 期）](../2023-05-28_BV1sm4y1b79x/README.md) · [下一期（第 013 期） →](../2023-06-11_BV1GP411B7Mk/README.md)

# 第 012 期｜盘点一周AI大事(6月4日)｜人类相信AI会导致人类灭绝

> 发布日期：2023-06-04 · 视频时长：3:13 · [观看 B 站原视频](https://www.bilibili.com/video/BV11P411D76k/)

## 本期概览

本周开源大模型 Falcon 40B 登顶榜单，英伟达连发 DGX GH200、Neuralangelo 与游戏 NPC 引擎 ACE，Google StyleDrop 等多模态新作频出，同时 AI 灭绝风险声明与各国监管政策引发广泛关注。

## 内容整理

### 大模型与前沿研究

- **阿联酋发布开源可商用大模型 Falcon 40B 登顶开源榜首**：阿联酋技术创新研究院（TII）正式开源 400 亿参数大语言模型 Falcon 40B 及其对话微调版本，采用允许商业使用的开源协议，发布后迅速登顶 Hugging Face 开源大模型排行榜首位。
  - 相关链接：[Hugging Face (falcon-40b)](https://huggingface.co/tiiuae/falcon-40b) · [Hugging Face (falcon-40b-instruct)](https://huggingface.co/tiiuae/falcon-40b-instruct)

### 智能体与开发工具

- **英伟达发布游戏智能体引擎 NVIDIA ACE 赋能自主 NPC**：英伟达推出面向游戏开发者的 Avatar Cloud Engine（ACE），集成语音识别、大语言模型与实时面部动画驱动能力，助力构建具备自然对话与情感交互的游戏 NPC。
  - 相关链接：[官网](https://developer.nvidia.com/ace-for-games)
- **Instacart 与 Employment Hero 相继上线垂直场景 AI 助手**：美国生鲜配送平台 Instacart 上线 AI 购物助手 AskInstacart，解答食材与烹饪问题并自动匹配采购商品；人力资源 SaaS 平台 Employment Hero 也同步推出自动化职位撰写与候选人筛选的 AI 招聘助手。
  - 相关链接：[官网 (www.instacart.com)](https://www.instacart.com/) · [官网 (employmenthero.com)](https://employmenthero.com/)

### 多模态与生成式 AI

- **英伟达开源 Neuralangelo：从普通视频重建高保真 3D 场景**：英伟达研究院开源 Neuralangelo，结合神经辐射场与多尺度哈希编码，可直接从普通 2D 视频片段中重建出结构精准、纹理细腻的高保真 3D 物体与大尺度场景。
  - 相关链接：[GitHub](https://github.com/NVlabs/neuralangelo) · [项目主页](https://research.nvidia.com/labs/cosmos-lab/neuralangelo/)
- **Google 发布 StyleDrop：单图即可复刻任意视觉风格**：Google Research 提出基于 Muse 架构的图像风格微调技术 StyleDrop，仅凭单张或极少量参考图即可精准提取并复刻任意艺术或设计风格，按文本提示生成风格一致的全新图像。
  - 相关链接：[项目主页](https://styledrop.github.io/) · [论文](https://arxiv.org/abs/2306.00983)
- **Stability AI 推出 Reimagine XL 单图多变体生成工具**：Stability AI 推出图像变体生成工具 Reimagine XL，用户上传单张参考图后，无需输入提示词即可快速生成保留原图核心语义的多样化构图与视觉版本。
  - 相关链接：[官网](https://stability.ai/)

### 机器人与硬件前沿

- **英伟达推出 DGX GH200 AI 超级计算机与 Grace Hopper 芯片**：英伟达发布新一代 AI 超级计算机 DGX GH200 与 Grace Hopper 超级芯片，通过 NVLink 互连提供超大共享高带宽内存空间，瞄准超大规模生成式模型训练与高性能计算需求。
  - 相关链接：[官网](https://www.nvidia.com/)
- **UC 伯克利 AlphaGarden 园艺能力媲美人类园丁，英伟达携手路虎研发车载 AI**：加州大学伯克利分校研发的自动化混养园艺系统 AlphaGarden 通过实践评估，结合植物竞争生长模型与机械臂自主灌溉修剪，在多植物混栽照料表现上媲美人类园丁。与此同时，英伟达与捷豹路虎深化合作开发新一代车载沉浸式 AI 座舱。
  - 相关链接：[GitHub](https://github.com/BerkeleyAutomation/AlphaGarden) · [项目主页](https://goldberg.berkeley.edu/art/AlphaGarden/)

### 行业动态与生态

- **全球 GPU 紧缺催化算力联盟，OpenAI 聚焦 GPT-4 提速与降本**：全球高端 GPU 持续紧缺，AMD 宣布未来五年全面向 AI 芯片及产品转型；微软与英伟达投资的算力云 CoreWeave 签署协议保障 OpenAI 算力供应，OpenAI 亦明确短期将重点优化 GPT-4 响应速度、推理成本与长上下文记忆能力。
  - 相关链接：[官网](https://openai.com/)
- **AI 风险警告声明引发全球关注，英日非多国推进治理与战略布局**：AI 风险与监管讨论升温：Hinton、Bengio 与 Sam Altman 等联名签署“AI 灭绝风险”警告声明（Yann LeCun 持怀疑态度）；美空军因“模拟测试中 AI 无人机击杀操作员”言论引发对自主武器的热议；英国拟设类 IAEA 的全球 AI 监管机构；日本明确 AI 训练数据不适用传统版权限制；加纳提出依托青年人口与 AI 推动工业转型。
- **假判例事件敲响司法警钟，AI 加速渗透医疗、教育与工业物联网**：美律师在法庭文件中提交 ChatGPT 编造的假判例遭法院追责，多地法院随后出台人工核验新规；评测显示 AI 在医学问答共情力与个性化辅导上获高认可度；OpenAI 评估约 80% 美国劳动力将受 AI 影响，皮尤调研显示当时仅 14% 美国人用过 ChatGPT，微软与亚马逊物联网平台亦加速接入 AI 自主决策。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.whisper-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.whisper-zh.srt)

</details>
