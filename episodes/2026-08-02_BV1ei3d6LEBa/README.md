[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=172) · [← 上一期（第 171 期）](../2026-07-26_BV1b5g96fETu/README.md) · [下一期（第 173 期） →](../2026-08-09_BV1rYuS6KER6/README.md)

# 第 172 期｜盘点一周AI大事(8月2日)｜DeepSeek屠榜

> 发布日期：2026-08-02 · 视频时长：2:42 · [观看 B 站原视频](https://www.bilibili.com/video/BV1ei3d6LEBa/)

## 本期概览

本周 DeepSeek 上线 V4-Flash 凭借百倍性价比冲击编程赛道，Kimi K3 正式放出完整开源权重；OpenAI 披露内部模型 Astra 攻克十道数学难题并大幅降价 GPT-5.6；Google 与上海创智学院则分别在时间感知机器人大脑与家务 VLA 模型上取得进展。

## 内容整理

### 大模型与前沿研究

- **DeepSeek 上线「DeepSeek-V4-Flash-0731」，百倍降价且编程逼近 Opus**：DeepSeek 重磅上线「DeepSeek-V4-Flash-0731」，仅通过后训练优化即实现跑分反超 V4 Pro 与 GLM 系列并原生适配 Codex，编程能力逼近 Claude Opus 5，而 API 价格便宜百倍、低至几分钱级别，且单台 DGX 即可部署运行。
  - 相关链接：[GitHub](https://github.com/deepseek-ai)
- **Kimi 正式放出「Kimi K3」完整开源权重**：Moonshot AI 正式面向社区放出「Kimi K3」完整开源模型权重，标志着开源大模型正式跨入约 3 万亿参数（2.8T–3T）量级时代。
- **OpenAI 内部模型「Astra」攻克 10 道人类未解数学难题并开源 Lean 4 证明**：OpenAI 披露内部未发布模型「Astra」在重度测试时计算（单题约 2,000 美元算力）下，一口气攻克高维球堆积与非索菲克群等 10 道人类几十年未解的数学与理论计算机难题，并已将全套经 Lean 4 编译器“零 sorry”严格验证的形式化证明发布至 GitHub。
  - 相关链接：[官网](https://openai.com/)

### 智能体与开发工具

- **OpenAI 推出面向 Vibe Coding 的自动化漏洞修复工具**：针对“Vibe Coding”时代快速生成的网站普遍存在安全隐患的问题，OpenAI 推出自动化安全审计与漏洞修复工具，可自主扫描代码仓库安全缺陷并编写测试补丁。
  - 相关链接：[官网](https://openai.com/)
- **工程师开源内置完整沙盒的手机端 AI 智能体「OpenMinis」**：工程师开源跨端移动智能体「OpenMinis」，直接在手机端塞入完整沙盒 Linux 运行环境，支持加载 Skill、本地知识库以及原生系统日历与浏览器能力，让用户在手机上即可部署可连续执行的 AI 员工。
- **阿里开源语音智能体，支持对 Codex 电话式实时派活与汇报**：阿里开源面向编码智能体的实时语音交互方案，为 Codex 接通实时语音“耳朵和嘴巴”，用户可像打电话一样语音派活，Codex 则一边执行代码开发一边语音汇报工作进展。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **开源研究｜开源设计图层重建智能体「ReDesign」，静态截图一键转可编辑图层**：研究人员开源面向图形设计的智能体分解框架「ReDesign」，基于 VLM 控制器与矢量化、分割工具链，可将任意静态图片或截图逐步恢复出文字、矢量形状与层级树，直接重建为可编辑的设计源文件。
- **Replit 上线新一代设计智能体，自然语言抽象设计系统并生成网站**：Replit 正式上线具备无限画布协作能力的新一代设计智能体，支持像 Claude Design 一样从零抽象出完整设计系统，通过自然语言即可同步生成美观的前端视觉方案与配套全栈网站。

### 多模态与生成式 AI

- **Nyra Labs｜开源 SOTA 逐字语音识别模型「CrisperWhisper 2」，3GB 显存可跑**：Nyra Labs 开源 SOTA 逐字语音识别模型「CrisperWhisper 2」，在识别准确率与词级时间戳精度上超越商业闭源模型，能够精准自动标注停顿与口癖填充词，且仅需 3GB 显存即可运行，适用于字幕生成、会议录音与视频剪辑工具开发。
  - 相关链接：[GitHub](https://github.com/nyrahealth/CrisperWhisper) · [Hugging Face](https://huggingface.co/nyralabs/CrisperWhisper)
- **Ideogram 上线鼠标点选无痕对象移除工具**：Ideogram 上线无提示词交互式对象移除功能「Object Remover」，用户只需鼠标点击画面中的指定元素，即可连同其阴影与倒影痕迹一并干净消除。
- **字节跳动上线新一代视频模型，显著消除画面“油腻感”**：字节跳动正式上线新一代视频生成模型更新（Seedance 2.5 世代），着力优化写实人物与场景材质表现，有效去除常见 AI 视频的“油腻感”与塑料质感，并进一步升级长镜头音画同步与多参考控制能力。
- **MiniMax 发布原生多模态视频模型「MiniMax H3」，支持 15 秒 2K 生成与编辑**：MiniMax 正式发布对标 Gemini Omni 的新一代视频基础模型「MiniMax H3」，具备原生多模态理解与输出能力，支持单次生成长达 15 秒的原生 2K 高清立体声视频，并可对任意已有视频进行交互式编辑。
- **Netflix 开源物理感知关键帧视频编辑模型「VOID」**：Netflix Research 开源物理感知视频编辑模型「VOID」，支持修改或删除任意关键帧中的对象并自动将编辑效果一致性地应用至整段视频，同时具备因果物理推理能力，在移除互动主体后可自动补全物体自然掉落等真实物理后果。
  - 相关链接：[GitHub](https://github.com/netflix/void-model) · [Hugging Face](https://huggingface.co/netflix/void-model)
- **Adobe 公开单图生成可探索空间的实时世界模型技术**：Adobe 公开实时空间世界模型技术方案，仅凭单张静态图像即可生成支持连续视角切换与交互探索的三维虚拟世界。
- **行业新品｜10 秒参考视频数字人克隆模型上线，高保真保留语气与表情**：新上线的 10 秒超短参考数字人克隆模型支持仅凭 10 秒目标人物视频完成形象克隆，并在生成过程中高保真保留原人物的说话语气、神态与微表情。
- **xAI 上线高自然度实时语音对话模型「Grok Voice 2.0」**：xAI 正式上线「Grok Voice 2.0」实时语音对话模型，在语音自然度与交互拟真度上超越同期 GPT 与 Gemini 语音能力，适合实时翻译、智能客服与口语陪练等低延迟场景。

### 机器人与硬件前沿

- **Google 上线具备精确时间感的机器人大脑「Gemini Robotics 2」**：Google DeepMind 上线新一代机器人大脑模型「Gemini Robotics 2」，仅需数小时即可快速适应全新的机器人硬件本体，并实现精确“时间感”突破，执行倒咖啡等连续操作时停止时机误差不超过 1 秒。
  - 相关链接：[官网](https://deepmind.google/)
- **上海创智学院开源长程家务机器人模型「τ₀-VLA」**：上海创智学院团队开源层级式家务机器人模型「τ₀-VLA」，将高层记忆增强规划、世界模型测试时计算与条件流匹配底层动作策略相结合，部署至人形机器人后可自主完成打扫房间、洗衣与做饭等长程家务操作。
  - 相关链接：[GitHub](https://github.com/sii-research/tau-0-vla)

### 行业动态与生态

- **OpenAI 下调 GPT-5.6 售价，最高降幅达八成**：OpenAI 宣布旗下主力模型 GPT-5.6 大幅降价，最高降幅达 80%，行业竞争焦距正从单纯比拼智力上限转向“每美元可购买的工作量”极致性价比。
  - 相关链接：[官网](https://openai.com/)
- **Mixfont / 开源社区｜设计师开源抗 AI 识别动态“幽灵字体”**：设计师团队开源「Ghost Font（幽灵字体）」对抗实验，将文字编码为与背景同色的动态点阵，静态单帧呈现为无序噪点，人眼可通过连续运动轻松辨认而常规视觉 AI 无法直接识别（随后社区亦出现了运动规律解码工具）。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
