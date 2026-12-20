[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=122) · [← 上一期（第 121 期）](../2025-08-10_BV1pKbKzyEJu/README.md) · [下一期（第 123 期） →](../2025-08-24_BV17KeHztEqQ/README.md)

# 第 122 期｜盘点一周AI大事(8月17日)｜奥特曼揭秘GPT6

> 发布日期：2025-08-17 · 视频时长：1:46 · [观看 B 站原视频](https://www.bilibili.com/video/BV1mwY2zVEVD/)

## 本期概览

本期热点围绕模型进化与开源视觉突破展开：OpenAI 修复 GPT-5 路由、启动 GPT-6 并摘得 IOI 金牌；Google 推出端侧小模型 Gemma 3 270M 并预热 Nano Banana，Meta 开源 DINOv3，智谱开源 GLM-4.5V，世界人形机器人运动会开幕。

## 内容整理

### 大模型与前沿研究

- **OpenAI 修复 GPT-5 路由故障，奥特曼证实 GPT-6 已启动**：OpenAI 紧急修复 GPT-5 上线初期的路由降智 Bug，并重新调整对话风格以恢复亲和力；Sam Altman 回应“大模型撞墙”质疑，表示日常聊天场景已趋饱和才让人觉得进步变慢，同时透露下一代旗舰 GPT-6 已经启动，等待周期将短于 GPT-4 到 GPT-5 的 16 个月。
  - 相关链接：[官网](https://openai.com/)
- **GPT-5 Pro 智商测试突破 148 分**：第三方智商评测机构发布 GPT-5 Pro 的推理智商测试成绩，高达 148 分的表现正式跨入传统人类高智商天才门槛。
- **OpenAI 未发布推理模型斩获 IOI 信息学奥赛金牌**：OpenAI 尚未公开的推理模型在国际信息学奥林匹克竞赛（IOI）中全程不联网、不做专门赛题微调，仅凭纯通用推理能力夺得金牌，延续了此前 IMO 金牌与编程竞赛亚军的强势战绩。
  - 相关链接：[官网](https://openai.com/)
- **Google 推出端侧小模型 Gemma 3 270M 并预告 Nano Banana**：Google 预告将于下周发布神秘强力图像编辑模型 Nano Banana（自然语言修图表现超越 GPT-4o 与 FLUX）；同时正式开源超轻量小模型 Gemma 3 270M，支持 128K 上下文，可在手机等端侧设备低功耗运行并快速微调。
  - 相关链接：[Hugging Face](https://huggingface.co/google/gemma-3-270m)
- **Meta 开源自监督通用视觉模型 DINOv3**：Meta 正式开源自监督视觉基础模型 DINOv3（规模扩展至 7B 参数），无需任何人工标注即可通过自监督学习提取高密度像素级视觉特征，在深度估计、图像分割与目标检测上免微调刷新 SOTA。
  - 相关链接：[GitHub](https://github.com/facebookresearch/dinov3)

### 智能体与开发工具

- **Vercel v0 升级智能体模式，全流程自动构建全栈应用**：Vercel 旗下 AI 开发平台 v0 正式上线智能体模式（Agent Mode），从单纯的前端组件生成器升级为可读取上下文、规划多文件架构并自动修复报错的全栈一条龙构建助手。
  - 相关链接：[官网](https://v0.app/)

### 多模态与生成式 AI

- **智谱开源旗舰多模态视觉模型 GLM-4.5V**：智谱 AI 开源多模态视觉语言模型 GLM-4.5V，强化复杂图表理解、多步视觉推理与桌面/GUI 智能体屏幕定位能力，并同步适配 vLLM 与 SGLang 高效推理部署。
  - 相关链接：[Hugging Face](https://huggingface.co/zai-org/GLM-4.5V) · [GitHub](https://github.com/zai-org/GLM-V)
- **昆仑万维 Skywork 开源交互世界模型 Matrix-Game**：昆仑万维 Skywork 团队开源交互式世界模型 Matrix-Game，将游戏物理控制输入与流式因果视频生成结合，能够实时生成支持玩家交互探索的 3D 虚拟世界。
  - 相关链接：[GitHub](https://github.com/SkyworkAI/Matrix-Game)
- **微软 Copilot 上线一键 3D 建模能力**：微软在 Copilot Labs 推出实验性功能 Copilot 3D，允许用户将静态 2D 图片或文本创意一键转化为可旋转、可导出的 3D 建模资产。
- **Higgsfield 上线视频无缝对象植入功能**：视频生成平台 Higgsfield 上线高精度对象与产品植入功能，支持上传真实商品或主体图片并无缝融入生成的商业广告与场景视频中，高度还原品牌 Logo 与外观细节。
  - 相关链接：[官网](https://higgsfield.ai/)
- **Pika 推出实时音频嘴型同步能力**：AI 视频平台 Pika 推出实时嘴型同步（Lip Sync）功能，可快速驱动视频人物口型与输入音频及台词实现精准对齐。
  - 相关链接：[官网](https://pika.art/)
- **ElevenLabs 上线视频自动配乐与音效生成功能**：ElevenLabs 为视频创作者推出智能配乐与音效匹配功能，可根据上传视频的画面节奏、镜头切换与情绪氛围自动生成贴合的背景音乐及环境音效。

### 机器人与硬件前沿

- **群体智能机器人研究｜多机器人通过声波交流涌现群体协作智慧**：研究人员开展机器人声波通信实验，让多台机器人仅通过声音信号相互传递信息与协作，实验中观测到了超出预设规则的自发群体协同智慧。
- **世界人形机器人运动会开幕，500 余台机器人同场竞技**：2025 世界人形机器人运动会正式开幕，来自全球的 500 余台人形机器人在田径、球类、技能挑战等多个项目现场展开高强度竞技与实用能力比拼。

### 行业动态与生态

- **Hinton 再发 AI 安全警告，呼吁植入“母性本能”**：图灵奖得主 Geoffrey Hinton 再次发出 AI 安全警示，指出历史上从未有低智能长期控制高智能的先例（唯一接近的例外是婴儿依赖母爱影响母亲），呼吁人类必须在超级智能超越人类前向其植入“母性本能”。
- **xAI 宣布 Grok 4 向全体用户免费开放**：xAI 宣布将旗下主力模型 Grok 4 面向所有用户免费开放使用，进一步加剧全球头部闭源模型生态的免费化竞争。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
