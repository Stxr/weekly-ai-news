[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=19) · [← 上一期（第 018 期）](../2023-07-17_BV1NW4y1d7ai/README.md) · [下一期（第 020 期） →](../2023-07-30_BV1zm4y1s7EZ/README.md)

# 第 019 期｜盘点一周AI大事(7月23日)｜用人脑打造AI生物芯片

> 发布日期：2023-07-23 · 视频时长：2:27 · [观看 B 站原视频](https://www.bilibili.com/video/BV1pX4y1n7s7/)

## 本期概览

本期迎来开源模型历史性节点：Meta 正式开源可商用大模型 Llama 2 并携手高通、微软布局端云生态，微软公布 365 Copilot 30 美元月费，苹果内部测试 Apple GPT，同时斯坦福研究指出 GPT-4 行为漂移，生物芯片与脑信号音乐重建展现前沿跨界探索。

## 内容整理

### 大模型与前沿研究

- **Meta 发布可商用开源大模型 Llama 2，携手高通与微软布局端云生态**：Meta 正式发布并开源支持免费商用的大模型 Llama 2（涵盖 7B/13B/70B 参数，条款禁止使用其输出训练其他大模型）；同步宣布与高通合作于 2024 年推进手机和 PC 端侧部署，并与微软达成合作登陆 Azure 云平台与 Windows 生态。
  - 相关链接：[GitHub](https://github.com/facebookresearch/llama)
- **Stability AI 发布开源大模型 FreeWilly，推理能力比肩并超越 GPT-3.5**：Stability AI 联合 CarperAI 发布基于 Llama 与 Llama 2 70B 架构指令微调的大语言模型 FreeWilly（后更名为 Stable Beluga），采用高质量 Orca 风格合成推理数据集训练，在多项推理与阅读理解基准上展现出超越 GPT-3.5 的表现。
  - 相关链接：[Hugging Face](https://huggingface.co/stabilityai/FreeWilly2) · [Hugging Face主页](https://huggingface.co/stabilityai)
- **斯坦福与伯克利研究指出 GPT-4 存在明显行为漂移与推理退化**：斯坦福大学与 UC 伯克利研究人员发表实证论文指出，2023 年 3 月至 6 月期间 GPT-4 在数学素数判断、代码格式遵循及思维链推理等任务上出现显著准确率下降与行为漂移，引发开发者对闭源模型静默更新与稳定性保障的热议。
- **苹果内部研发 Apple GPT，基于 JAX 框架探索重塑 Siri**：苹果公司内部正基于 Google JAX 机器学习框架秘密打造名为 Ajax 的大模型底座及内部测试聊天工具“Apple GPT”，积极探索将生成式大模型能力融入消费级生态与下一代 Siri 语音助手。

### 智能体与开发工具

- **微软推出 New Bing 企业版并官宣 365 Copilot 月费 30 美元**：微软发布面向企业的隐私隔离版搜索助手 Bing Chat Enterprise（New Bing 企业版），全面上线多模态识图能力，并正式公布 Microsoft 365 Copilot 商业定价为每用户每月 30 美元，推动微软股价创下历史新高。
- **ChatGPT 上线自定义指令功能并预告推出 Android 客户端**：OpenAI 为 ChatGPT 上线 Custom Instructions（自定义指令）功能，允许用户预先设置个人背景与输出风格要求并在后续对话中自动生效，同时宣布 ChatGPT Android 客户端将于下周正式上线。
  - 相关链接：[官网](https://openai.com/)
- **Google 测试新闻采编助手 Genesis，自动整合并生成新闻初稿**：Google 面向《纽约时报》《华盛顿邮报》等新闻机构测试内部 AI 新闻采编工具 Genesis，该工具能够根据实时资讯自动抓取信息并生成新闻报道初稿与多风格标题，辅助记者提升写作效率。

### 多模态与生成式 AI

- **Runway Gen-2 上线图片生成视频功能**：Runway 为其视频生成模型 Gen-2 正式上线“Image to Video”（图生视频）功能，用户无需复杂文本描述，仅上传一张参考图像即可将其转化为连贯运动的视频片段。
  - 相关链接：[官网](https://runwayml.com/)
- **Fable Studio 推出 Showrunner AI，实现全流程自动生成连续剧集**：Fable Studio 公开多智能体模拟系统 Showrunner 及底层模型 SHOW-1，仅需简短提示词即可自动完成剧本、配音、动画与剪辑，现场演示生成了完整且剧情连贯的《南方公园》风格 AI 模拟剧集。
- **Google 发布 Brain2Music：扫描人脑活动重建所听音乐**：Google 与大阪大学联合发布 Brain2Music 研究，通过读取受试者聆听音乐时的 fMRI 脑部扫描数据，将其映射至语义空间并驱动 MusicLM 模型，成功重建出与原曲流派及节奏高度接近的音频。
  - 相关链接：[论文](https://arxiv.org/abs/2307.11078)

### 机器人与硬件前沿

- **Cortical Labs / DishBrain｜澳大利亚资助集成人脑细胞的生物计算芯片 DishBrain 研究**：澳大利亚政府部门向墨尔本初创公司 Cortical Labs 与蒙纳士大学团队提供专项资助，推进集成人类脑细胞的生物计算芯片 DishBrain 研发（此前该系统已学会玩电子游戏《Pong》），旨在探索突破纯硅基芯片物理与能耗极限的新一代计算平台。

### 行业动态与生态

- **Google 创始人 Sergey Brin 重返一线推动 Gemini 研发**：Google 联合创始人谢尔盖·布林（Sergey Brin）重返公司研发一线，深度参与核心技术决策与人才调度，全力推动下一代多模态原生大模型 Gemini 的研发进程。
- **金融监管机构 / 华尔街｜金融监管人士警告 AI 模型趋同或引发交易羊群效应危机**：金融监管高层与分析机构发出警告，指出若金融机构普遍依赖同一批底层 AI 模型与数据做出交易决策，可能在市场波动时引发高度同步的“羊群效应”，从而埋下类似系统性金融危机的隐患。
- **Authors Guild / 出版与影视行业｜数千名作家联名抵制未授权 AI 训练，数字克隆版权争议升温**：数千名作家联名签署公开信，要求主流 AI 公司停止未经授权且无偿使用其版权书籍训练大模型；与此同时，部分影视明星形象被用于制作数字克隆也进一步激化了版权与肖像权争议。
- **暗网恶意大模型 WormGPT 现身，专用于生成钓鱼邮件与恶意代码**：暗网黑产圈出现名为 WormGPT 的恶意大语言模型服务，其基于开源模型并利用大量黑客与网络攻击数据微调训练，移除了所有安全护栏，可按需批量生成高仿真钓鱼邮件与恶意软件代码。
- **AI 婚恋应用以深度画像匹配提升约会与成婚成功率**：新兴 AI 婚恋匹配应用（如 Keeper）尝试引入多维心理画像与智能匹配模型取代传统“左滑右滑”算法，测试数据显示其促成的首次约会长期关系与成婚率明显高于传统交友软件。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
