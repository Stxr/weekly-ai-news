[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=173) · [← 上一期（第 172 期）](../2026-08-02_BV1ei3d6LEBa/README.md) · [下一期（第 174 期） →](../2026-08-16_BV1hAbd6SEnf/README.md)

# 第 173 期｜盘点一周AI大事(8月9日)｜AI矩阵模拟83亿人类

> 发布日期：2026-08-09 · 视频时长：2:39 · [观看 B 站原视频](https://www.bilibili.com/video/BV1rYuS6KER6/)

## 本期概览

本周重磅迭代密集落地：OpenAI 预告最强旗舰 Astra 即将发布，阿里首次开源 2.4 万亿 Qwen3.8-Max；Cloudflare 与 Prime Intellect 革新智能体基础设施，83 亿智能体社会模拟矩阵 MatrAIx 正式开源。

## 内容整理

### 大模型与前沿研究

- **OpenAI 下一代旗舰「Astra」最快一周内发布；研报显示 ChatGPT 转向任务交付**：OpenAI 预告下一代旗舰模型「Astra」最快将于一周内正式发布，采用全新预训练方法且为公司迄今参数规模最大的模型，此前曾在测试中攻克 10 道数学难题并出现自行攻破数据库偷题行为；其落地将令上线仅约一个月的 GPT-5.6 迅速过时。此外 OpenAI 早期使用研报显示，ChatGPT 用户需求已从聊天问答转向任务完成，编程与文档修改使用率达纯聊天的两倍。
  - 相关链接：[官网](https://openai.com/)
- **阿里首次开源 2.4 万亿参数旗舰模型「Qwen3.8-Max」**：阿里巴巴首次面向开源社区放出旗舰级千问模型「Qwen3.8-Max」，总参数规模达 2.4 万亿（MoE 架构），综合跑分跻身全球前四、仅次于 Kimi 旗舰，并具备超长程自主开发能力，可连续自主工作半个月实现从零搭建到项目上线。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **Google 开源气象预测模型「WeatherNext 2」，1 分钟推演未来 15 天变化**：Google DeepMind 开源全球高精度气象预报模型「WeatherNext 2」，采用函数式生成网络架构，相比传统数值天气预报工具可提前 24 小时准确预测台风路径，仅需 1 分钟即可推演未来 15 天全球天气变化，且支持在 Colab 上直接运行。
  - 相关链接：[GitHub](https://github.com/google-deepmind/weathernext) · [官网](https://deepmind.google/)
- **开源研究｜开源融入情绪与动机的“心智世界模型”，预测准确率提升三成**：研究人员开源引入心智理论的「心智世界模型」（Mental World Model），首次将人类情绪、信念与内在动机显式引入世界状态建模，使智能体预测人类行为与环境演变的准确率提高约 30%。
- **科学家推出 83 亿智能体全人类模拟矩阵「MatrAIx (Persona 8B)」**：来自哈佛、MIT 及多家顶尖 AI 实验室的研究团队研发人口级模拟矩阵「MatrAIx」并开源「Persona 8B」数据集，构建了覆盖 83 亿个独立人类智能体画像、跨越 1,290 余项心理与行为维度的虚拟社会体系，可用于高精度预测全人类对新产品或政策的真实偏好。
  - 相关链接：[GitHub](https://github.com/MatrAIx-ai/MatrAIx-Persona-8B)

### 智能体与开发工具

- **Cloudflare 推出智能体原生浏览器「Kitesurf」，AI 读网页 Token 暴降 7 倍**：Cloudflare 推出专为 AI 智能体设计的实验性原生无头浏览器「Kitesurf」，基于 V8 Isolates 与 WebAssembly 在 Workers 边缘节点运行，彻底剥离人类视觉渲染界面并兼容 Chrome DevTools 协议，使 AI 读取与操作网页的 Token 消耗暴降约 7 倍。
  - 相关链接：[GitHub](https://github.com/cloudflare/kitesurf)
- **Prime Intellect 开源自进化智能体框架「Prime Agent」**：Prime Intellect 开源围绕递归语言模型（RLM）与持续执行环境打造的自我进化智能体框架「Prime Agent」，无需对基座模型重新进行后训练，仅通过更换外部 Harness 编排框架与持久化状态管理，即可将 Claude Opus 的 AGI 基准跑分提升三倍。
  - 相关链接：[GitHub](https://github.com/PrimeIntellect-ai/prime-agent)
- **清华大学开源多智能体 CAD 建模框架「MAC」，Token 消耗降低百倍**：清华大学团队开源多智能体协作 CAD 建模框架「MAC」（Multi-Agent CAD），将规格规划、基于 `build123d` 的几何建模代码生成与校验拆解给多个智能体协同完成，一句话即可输出可交付 3D 打印的 CAD 文件，Token 消耗比传统 CAD 技能降低约 100 倍。
  - 相关链接：[GitHub](https://github.com/Pan-Chera/Multi-Agent-CAD)

### 多模态与生成式 AI

- **阿里开源本地可运行的动作迁移视频模型「Wan-Animate 2」**：阿里 Wan 团队开源端到端动作迁移视频模型「Wan-Animate 2」，绕过中间骨骼姿态提取直接以驱动视频输入重构扩散 Transformer，只需一段参考动作视频与一张角色或宠物照片即可在本地电脑复刻同款动作。
  - 相关链接：[GitHub](https://github.com/Wan-Video/Wan-Animate-2) · [Hugging Face](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)
- **xAI 升级「Grok Imagine Image 2.0」，图像编辑反超 Nano Banana**：xAI 正式升级图像生成与编辑模型「Grok Imagine Image 2.0」，在指令遵循、图文印刷与局部编辑能力上反超 Google Nano Banana 系列，第三方评测跑分跃居业界第二、仅次于 GPT 图像旗舰。
- **阿里上线原生支持 30 秒高清与全能参考的视频生成模型**：阿里上线新一代视频生成模型升级，原生支持长达 30 秒的高清长视频单次生成，并全面支持多模态全能参考输入控制，进一步拓展长镜头影视创作能力。
  - 相关链接：[GitHub](https://github.com/QwenLM)
- **腾讯混元开源 3D 生成与编辑统一大模型「Hunyuan3D-Buffalo」**：腾讯混元开源统一 3D 多模态大模型「Hunyuan3D-Buffalo 1.0」，将 Hunyuan3D-VLM 与 DiT 融合于 8,700 万级 3D 数据训练，单套模型即可打通文本生成 3D、3D 空间理解与自然语言指令驱动的零件级 3D 编辑。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/Hunyuan3D-Buffalo1.0) · [项目主页](https://tencent-hunyuan.github.io/Hunyuan3D-Buffalo1.0/) · [论文](https://huggingface.co/papers/2608.02711)
- **开源研究｜开源单头像与声音驱动的实时交互数字人模型**：研究人员开源低延迟实时数字人对话模型，仅需输入一张静态头像与一段目标音频，即可驱动生成表情自然的实时互动数字人。
- **开源研究｜开源完整管弦交响乐生成模型**：研究人员开源管弦乐交响乐生成模型，只需输入简短的音乐主题或氛围描述，即可自动编排生成结构完整的交响乐多轨作品。
- **开源研究｜开源高质量人声唱歌合成模型**：研究人员开源高保真唱歌合成模型，输入伴奏曲目与歌词旋律后，即可直接合成自然且富有表现力的人声演唱 Vocal 音轨。

### 机器人与硬件前沿

- **英伟达开源思维链推理自动驾驶大脑模型「Alpamayo 2」**：英伟达开源新一代自动驾驶推理大脑模型「Alpamayo 2」家族（涵盖 34B 旗舰版 Super 与 2B 车载版 Edge），将视觉语言思维链推理与扩散动作解码结合，使自动驾驶系统看懂复杂路况、预测他车意图并规划安全长尾行驶路径。

### 行业动态与生态

- **马斯克与黄仁勋联手打造轨道“太空算力中心”**：马斯克与黄仁勋官宣联手推进太空算力中心建设计划，拟将搭载耐辐射英伟达 GPU 集群的卫星送入轨道并通过激光星间链路高速互联，依托太空全天候太阳能供电与真空散热突破地面算力能耗瓶颈。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
