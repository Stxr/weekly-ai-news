[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=11) · [← 上一期（第 010 期）](../2023-05-21_BV1hk4y1s7eH/README.md) · [下一期（第 012 期） →](../2023-06-04_BV11P411D76k/README.md)

# 第 011 期｜盘点一周AI大事(5月28日)｜AI越来越像人类，人类却想成为AI

> 发布日期：2023-05-28 · 视频时长：2:56 · [观看 B 站原视频](https://www.bilibili.com/video/BV1sm4y1b79x/)

## 本期概览

微软 Build 2023 官宣 Windows Copilot，英特尔推出万亿参数科学模型 Aurora genAI，Meta 提出去分词化架构 MEGABYTE 并开源多语种语音模型 MMS；英伟达市值逼近万亿美元，Neuralink 获批人体试验。

## 内容整理

### 大模型与前沿研究

- **英特尔发布万亿参数科学基础大模型 Aurora genAI**：英特尔联合阿贡国家实验室宣布打造参数规模高达 1 万亿的科学基础大模型 Aurora genAI，专攻分子设计、气候科学预测与药物研发等前沿课题。
- **Meta 发布百万字节级多尺度架构 MEGABYTE，有望摆脱 Token 化**：Meta 提出可扩展多尺度模型架构 MEGABYTE，直接对百万级原始字节序列建模并预测，有望彻底摆脱传统大模型对 Tokenizer 分词器的依赖。
  - 相关链接：[论文](https://arxiv.org/abs/2305.07185)
- **MIT & McMaster University｜科学家利用 AI 发现新型抗生素 Abaucin，可精准杀死超级细菌**：MIT 与麦克马斯特大学科学家利用深度学习模型对数千种化合物进行高通量筛选，成功发现能够精准杀灭耐药“超级细菌”鲍曼不动杆菌的新型窄谱抗生素 Abaucin。
  - 相关链接：[论文](https://doi.org/10.1038/s41589-023-01349-8)

### 智能体与开发工具

- **微软 Build 大会官宣 Windows Copilot，系统级集成 AI 助手**：微软在 Build 2023 开发者大会重磅官宣 Windows Copilot，将 AI 助手直接嵌入桌面侧边栏，使 Windows 11 成为首个系统级原生集成生成式 AI 的操作系统。
- **Opera 推出内置 AI 助手 Aria，TikTok 测试聊天机器人 Tako**：浏览器厂商 Opera 发布接入实时网页与 GPT 能力的内置 AI 助手 Aria；同时 TikTok 被曝正在测试名为 Tako 的内置聊天机器人，辅助用户发现并推荐短视频内容。
  - 相关链接：[官网](https://www.opera.com/)
- **Naval 创立的 AI 语音社交应用 Airchat 开放排队申请**：硅谷知名投资人 Naval Ravikant 创立的 AI 驱动语音社交应用 Airchat 开放排队申请，探索以语音与 AI 转录为核心的新型社区互动形态。
- **NVIDIA 发布《我的世界》GPT-4 具身智能体 Voyager，探索提速 15 倍**：NVIDIA 研究团队发布首个基于 GPT-4 的《我的世界》具身终身学习智能体 Voyager，能够自主规划学习课程、不断积累可复用代码技能库，新物品解锁速度达到此前 SOTA 方法的 15 倍以上。
  - 相关链接：[GitHub](https://github.com/MineDojo/Voyager) · [论文](https://arxiv.org/abs/2305.16291)

### 多模态与生成式 AI

- **MindVideo 论文公布：AI 读取大脑 fMRI 信号重建所看视频**：研究团队发布 MindVideo（Cinematic Mindscapes）论文，利用时空注意力与增强版扩散模型解码人类 fMRI 脑部扫描信号，直接重建受试者所观看的连续动态视频。
  - 相关链接：[论文](https://arxiv.org/abs/2305.11675) · [GitHub](https://github.com/hzlab/2023_Chen_NeurIPS_MindVideo)
- **MIT 与 Adobe 联合研究让机器人跨光照识别物体材质**：MIT 与 Adobe 联合发布 Materialistic 研究成果，利用自监督视觉特征让计算机和机器人能够跨越阴影与光照变化（如柜台与冰箱内的黄油），准确识别物体相同材质。
- **Adobe Firefly 网页版公测，Photoshop 正式接入生成式填充**：Adobe 面向大众开放 Firefly 网页版公测，并正式将由 Firefly 驱动的“生成式填充（Generative Fill）”功能集成至 Photoshop 测试版，实现无痕扩图与画面元素增删。
  - 相关链接：[官网](https://www.adobe.com/)
- **Carvana 用 AI 批量生成 130 万支个性化客户纪念视频**：美国二手车电商平台 Carvana 借助生成式 AI 与云端视频渲染流水线，为历史购车客户批量制作了 130 万支融入提车日背景信息的个性化纪念短视频。
- **Google 推出对话式 AI 广告并用 Flamingo 自动标注 YouTube Shorts**：Google 推出面向广告主的对话式 AI 广告生成方案，并披露 DeepMind 正利用多模态视觉语言模型 Flamingo 为海量 YouTube Shorts 自动生成语义元数据以提升推荐与搜索精度。
- **Meta 开源多语言语音模型 MMS，支持识别超 4000 种语言**：Meta 开源大规模多语言语音模型 MMS（Massively Multilingual Speech），将语音转文字与文字转语音能力覆盖至超过 1,100 种语言，并支持超 4,000 种口语识别。
  - 相关链接：[论文](https://arxiv.org/abs/2305.13516) · [GitHub](https://github.com/pytorch/fairseq/tree/master/examples/mms)
- **Google 发布并行高效文本生成语音模型 SoundStorm**：Google Research 发布高效非自回归并行音频生成模型 SoundStorm，在保持自然音色与对话连贯性的同时，可在半秒内并行生成 30 秒高质量语音（社区已有活跃 PyTorch 复现）。
  - 相关链接：[论文](https://arxiv.org/abs/2305.09636) · [GitHub](https://github.com/lucidrains/soundstorm-pytorch)

### 机器人与硬件前沿

- **丰田参与推动日本“社会 5.0”仿生人 Saya 研发计划**：丰田参与引领日本“社会 5.0”愿景下的仿生机器人 Saya 研发项目，探索结合人工智能与仿生技术的未来社会协同及数字安全治理应用。
- **OpenAI 投资的 1X 公司将安保人形机器人 EVE 投入商业上岗**：获得 OpenAI 投资的挪威机器人公司 1X 正式将旗下人形形态安保机器人 EVE 投入商业安保岗位执行巡检任务，率先实现专业领域商用上岗。
  - 相关链接：[官网](https://www.1x.tech/)
- **人形机器人创企 Figure 获得 7000 万美元 A 轮融资**：专注通用双足人形机器人的初创公司 Figure AI 宣布完成 7,000 万美元 A 轮融资，加速推进通用型商用人形机器人原型迭代与量产准备。
  - 相关链接：[官网](https://www.figure.ai/)
- **瑞士洛桑联邦理工学院 (EPFL)｜瑞士科学家用 AI 脑脊接口助瘫痪男子重获行走能力**：瑞士科学家借助“脑-脊髓接口（BSI）”结合 AI 解码算法读取瘫痪患者大脑运动意图，并无线刺激脊髓神经，成功帮助患者重新实现自主站立与自然行走。
- **马斯克脑机接口公司 Neuralink 获 FDA 批准开展人体试验**：马斯克旗下脑机接口公司 Neuralink 宣布正式获得美国食品药品监督管理局（FDA）批准，获准启动首次人体临床试验。
- **微软展示 TinyML“AI 电子鼻”，通过气体传感器识别气味**：微软技术团队展示结合多通道气体传感器与 TinyML 机器学习模型的“AI 电子鼻”开源装置，可学习并识别咖啡、发酵面包、酒精及变质食物等多种气体气味。

### 行业动态与生态

- **欧盟 LEAM 计划拟筹资 3–4 亿欧元建超算训练本土大模型**：欧洲大模型计划 LEAM（Large European AI Models）拟筹集 3 亿至 4 亿欧元建设超算基础设施，旨在训练欧洲本土开源基础大模型，降低对美国技术的依赖。
- **阿联酋推出智能税务 AI 助手应对企业税申报咨询**：配合联邦企业税政策落地，阿联酋推出基于大语言模型的智能税务助手，为企业与纳税人提供全天候自动化税务合规咨询。
- **摩根大通研发金融投资顾问模型 IndexGPT**：金融巨头摩根大通着手研发面向投资顾问服务的对话式 AI 工具 IndexGPT，利用生成式 AI 辅助客户分析行业趋势并生成证券投资建议。
- **AI 算力需求爆发推动英伟达股价单日大涨 25%，市值逼近万亿美元**：受 AI 算力芯片需求激增与强劲财季指引刺激，英伟达股价单日暴涨约 25%，总市值逼近 1 万亿美元大关。
- **Anthropic 融资 4.5 亿美元，Claude Elo 评分超越 ChatGPT**：由前 OpenAI 核心成员创立的 Anthropic 宣布完成 4.5 亿美元 C 轮融资；同时在 LMSYS 社区盲测 Elo 排行榜中，Claude 评分超越 ChatGPT（GPT-3.5），位列第二仅次于 GPT-4。
  - 相关链接：[官网](https://www.anthropic.com/)
- **AI 伪造“五角大楼爆炸”图片引发美股短暂波动 5000 亿美元**：一张由 AI 生成的“五角大楼附近发生爆炸”虚假新闻图片在社交媒体迅速传播并被多个账号转发，短暂引发美股市场避险抛售，造成约 5,000 亿美元市值瞬时波动。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
