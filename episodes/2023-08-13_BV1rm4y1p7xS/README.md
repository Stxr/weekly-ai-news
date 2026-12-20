[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=22) · [← 上一期（第 021 期）](../2023-08-06_BV1Jh4y1F7c9/README.md) · [下一期（第 023 期） →](../2023-08-20_BV1F14y117wo/README.md)

# 第 022 期｜盘点一周AI大事(8月13日)｜ 数据是AI的新石油

> 发布日期：2023-08-13 · 视频时长：2:02 · [观看 B 站原视频](https://www.bilibili.com/video/BV1rm4y1p7xS/)

## 本期概览

本期聚焦算力硬件、数据合规与多智能体爆发：OpenAI 推出官网爬虫 GPTBot，英伟达发布 HBM3e 加持的 GH200 芯片并成立 OpenUSD 联盟，多智能体框架 MetaGPT 走红，加州则正式批准 Waymo 与 Cruise 全天候商业运营无人出租车。

## 内容整理

### 大模型与前沿研究

- **Anthropic 发布轻量级模型 Claude Instant 1.2，速度更快成本更低**：Anthropic 正式发布轻量级模型 Claude Instant 1.2，将旗舰模型 Claude 2 的多项推理、代码与数学能力下放至更快、更低延迟且更具成本优势的入门级产品线。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Stability AI 开源日语大模型 Japanese StableLM Alpha**：Stability AI 推出并开源针对日语场景优化的 70 亿参数基础与指令微调大模型 Japanese StableLM Alpha，显著提升日语语境下的对话理解与文本生成表现。
  - 相关链接：[Hugging Face](https://huggingface.co/stabilityai/japanese-stablelm-instruct-alpha-7b)
- **开源医学大模型 DoctorGPT 发布，挑战美国执业医师考试**：基于 Meta Llama 2 7B 架构微调的开源轻量化医学大模型 DoctorGPT 发布，专注于医疗健康问答并面向美国执业医师资格考试（USMLE）基准进行优化，模型体积小巧且支持本地离线隐私运行。

### 智能体与开发工具

- **微软 New Bing 上线半周年，宣布向非 Edge 浏览器开放**：微软庆祝新版 Bing（New Bing）上线六个月，宣布即将解除长期以来仅限 Edge 浏览器的绑定限制，陆续在 Chrome、Safari 等非 Edge 浏览器端全面开放 Bing Chat 服务。
- **开源多智能体开发框架 MetaGPT 爆火，模拟软件公司全流程研发**：开源多智能体协作框架 MetaGPT 迅速爆火出圈，其通过将大模型编排为产品经理、架构师、项目经理与软件工程师等遵循标准作业程序（SOP）的虚拟角色，仅需一句话需求即可协同生成 PRD、架构设计与可运行代码库。
  - 相关链接：[GitHub](https://github.com/geekan/MetaGPT)

### 多模态与生成式 AI

- **Midjourney 预告 5.3 版本，Runway Gen-2 延展图生视频至 16 秒**：Midjourney 筹备推进 5.3 版本迭代以继续提升画面细节与美学可控性；同时 Runway 为旗下视频模型 Gen-2 推出视频延展功能，支持从单张静态图片生成最长 16 秒的动态视频。
  - 相关链接：[Midjourney 官网](https://www.midjourney.com/) · [Runway 官网](https://runwayml.com/)

### 机器人与硬件前沿

- **英伟达发布 HBM3e 加持的 GH200 超级芯片**：英伟达在 SIGGRAPH 大会正式发布配备超高速 HBM3e 内存的新一代 Grace Hopper GH200 超级芯片，相较上一代内存容量提升至 3.5 倍、带宽提高 3 倍，计划于次年二季度量产上市以支撑万亿级大模型训练与推理。
  - 相关链接：[官网](https://www.nvidia.com/)
- **加州批准 Waymo 与 Cruise 在旧金山全天候商业运营无人驾驶出租车**：加州公用事业委员会（CPUC）正式投票批准 Alphabet 旗下 Waymo 与通用旗下 Cruise 在旧金山全城提供 7×24 小时全天候商业化无人驾驶出租车（Robotaxi）载客运营，成为自动驾驶商业化的重要里程碑。

### 行业动态与生态

- **OpenAI 发布官方网络爬虫 GPTBot，开放网站屏蔽控制机制**：OpenAI 正式推出官方网络爬虫 GPTBot，全天候抓取互联网公开文本、代码与多媒体数据以训练 GPT-5 等未来模型并增强实时信息获取能力，同时向站长公布通过 `robots.txt` 拒绝抓取的配置指南。
  - 相关链接：[官网](https://openai.com/)
- **Zoom 更新隐私条款引发 AI 训练争议后紧急承诺不滥用用户数据**：视频会议平台 Zoom 因更新服务条款涉及使用用户聊天、音频与视频内容训练 AI 引发用户强烈不满；舆论发酵后 Zoom 紧急修订声明，承诺未经用户明确许可绝不使用客户音视频及沟通数据训练模型。
- **Google 与环球音乐洽谈开发授权版 AI 音乐创作工具**：据媒体报道，Google 正与全球最大唱片公司环球音乐（UMG）展开深入谈判，探讨共同开发授权版 AI 音乐创作工具，让创作者可合法使用歌手音色与旋律创作新歌并向版权方支付版税。
- **英伟达联合皮克斯等成立 OpenUSD 联盟，推动 3D 数字化开放标准**：英伟达联合皮克斯、Adobe、苹果及 Autodesk 共同成立 OpenUSD 开放联盟（AOUSD），发布并推进通用场景描述标准 OpenUSD 标准化，助力打造统一的 3D 资产交换与工业数字孪生底层生态。
  - 相关链接：[NVIDIA 官网](https://www.nvidia.com/)
- **Durham University / 声学侧信道攻击｜AI 声学侧信道攻击实测：隔着视频会议听键盘声即可 93% 准确率还原输入**：英国研究人员发布论文演示了基于深度学习模型的键盘声音侧信道攻击：通过分析键盘敲击音频频谱识别按键字符，在手机近距离录音下准确率达 95%，即便通过 Zoom 视频会议麦克风收音仍可达到 93% 的高精度还原率。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
