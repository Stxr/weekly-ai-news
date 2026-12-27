[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=192) · [← 上一期（第 191 期）](../2026-12-13_BV1K4C1zeEZu/README.md) · [下一期（第 193 期） →](../2026-12-27_BV1ne2EzREZ2/README.md)

# 第 192 期｜盘点一周AI大事(12月20日)｜GPT6.3疯狂出圈

> 发布日期：2026-12-20 · 视频时长：4:14 · [观看 B 站原视频](https://www.bilibili.com/video/BV1TQUszsEVF/)

## 本期概览

实时交互智能体与 AI 科研范式迎来爆发：ChatGPT 上线视频流桌面操控 Skydive，Gemini Helium 与 DeepSeek-V4.1-Flash 引爆轻量模型竞赛；Anthropic 发布 270 项生物学猜想并开源 Agent 专属语言 Rattle。

## 内容整理

### 大模型与前沿研究

- **GPT-6.3 Astra 极限视听推理能力出圈：拍照配钥匙、听音扒谱、碎纸复原**：GPT-6.3 Astra 凭借极致的跨模态视听推理能力出圈：拍一张钥匙照片即可重建模型并 3D 打印出实体钥匙，精准识别虚空打字与虚空弹钢琴，20 分钟复原 4 份碎纸机文件，听一遍演奏写出吉他六线谱，看钢笔笔迹走势反推手写内容，并能根据摄像头画面线索推断地理位置。
  - 相关链接：[官方博客](https://openai.com/index/introducing-gpt-6-3-astra/)
- **Google 发布高性能低成本 Flash 级模型 Gemini Helium**：Google 发布下一代 Flash 级主力模型 Gemini Helium，基准性能追平 Opus 级旗舰模型而成本仅为其三分之一，直接接替仅上线一个月的 Gemini Hydrogen。
  - 相关链接：[官网](https://deepmind.google/)
- **Google 发布每秒处理 100 份 PDF 的决策模型 Gemini Decision 2**：Google 发布新一代单遍决策模型 Gemini Decision 2，原生支持文本、图片、音视频与 PDF 混合评估，无需生成冗余输出 Token 即可实现每秒处理 100 份 PDF 文件的极速决策与分类吞吐。
  - 相关链接：[官网](https://deepmind.google/)
- **DeepSeek 升级 DeepSeek-V4.1-Flash-1214，代码超 Opus 且后台不抢鼠键**：DeepSeek 升级推出 DeepSeek-V4.1-Flash-1214，编程跑分反超 Opus 系列大模型，并重点强化长程电脑操作能力，可驱动 DeepSeek Harness（DSH）在后台独立操作桌面软件而不抢占用户的鼠标与键盘。
  - 相关链接：[Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- **Mistral AI 开源低成本百万上下文主力模型 Mistral 5 Flash**：Mistral AI 开源新一代 MoE 轻量主力模型 Mistral 5 Flash（422B 总参 / 24B 激活，百万上下文），评测性能追平 DeepSeek 同级模型而参数量与推理成本大幅降低。
  - 相关链接：[Hugging Face (NemoChonk-Flash-422B-A24B-Pre...)](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview) · [Hugging Face (mistral-5-6b23ee2603ae49269d2...)](https://huggingface.co/collections/mistralai/mistral-5-6b23ee2603ae49269d2d1937)
- **Meta 开源 16GB 显存可跑的 30B 多模态编程小模型 Muse Glimmer 1.5**：Meta 开源 30B 原生多模态小模型 Muse Glimmer 1.5，支持 100 万上下文窗口，在 50B 以下梯队表现无敌且编程能力超越万亿参数级大模型，仅需 16GB 显存即可本地部署并接入 Codex 与 DeepSeek Harness（DSH）。
  - 相关链接：[Hugging Face](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)
- **Anthropic 公布基于 6000 亿 DNA 生成的 270 项生物学猜想**：Anthropic 公布重大生命科学突破：Claude 智能体团队深度研读了地球上 6000 亿个原始 DNA 序列并发布首批 270 项生物学猜想（Claude Conjectures），覆盖真核生物起源、人脑遗传密码、鲨鱼嗅觉受体、打破遗传中心法则及新型基因编辑，推动 AI 从解题迈向“为人类出科研题”。
  - 相关链接：[项目主页](https://conjectures.claude.com)
- **OpenAI 团队借助 GPT 提出“算术张量几何”数学新理论**：OpenAI 数学团队发布最新预印本，由 GPT 提出全新数学框架“算术张量几何”（Arithmetic Tensor Geometry），探索用于证明广义黎曼猜想、ABC 猜想与沙努尔猜想等世纪数论难题的统一路径。
  - 相关链接：[GitHub](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)

### 智能体与开发工具

- **ChatGPT 上线实时视频流电脑操控能力 Skydive，速度暴涨 26 倍**：ChatGPT 桌面端上线实时电脑操控能力 Skydive，抛弃“截屏-思考”的慢速循环，直接实时接收屏幕视频流与麦克风音频流，操作速度暴涨 26 倍；支持边对话边以超人类手速打游戏、设计 UI、剪辑视频甚至弹奏电子吉他（高配极速模式定价 500 美元档且每周限用 2 小时）。
  - 相关链接：[官网](https://openai.com/)
- **工程师 30 分钟复刻并发布开源版 Skydive「Freefall」**：开发者借助 AI 辅助逆向复刻，仅用 30 分钟开发并开源了面向桌面端实时视频流操控的 Skydive 开源替代方案 Freefall。
  - 相关链接：[GitHub](https://github.com/walidboulanouar/freefall)
- **Google 推出 24 小时云端在线个人 AI 助理**：Google 推出 24 小时在线云端个人 AI 助理，深度连接邮箱、日历、云盘与移动设备，支持全天候在云端后台持续执行跨应用多步任务。
  - 相关链接：[官网](https://gemini.google.com)
- **Sakana AI 开源多模型融合编程智能体 Sakana Code**：Sakana AI 开源高性能编程智能体 Sakana Code，采用 Rust 核心并支持多模型自动路由与融合协作，软件工程基准得分超越 Fable 的同时将调用成本降低 10 倍。
  - 相关链接：[GitHub](https://github.com/SakanaAI/SakanaCode)
- **Anthropic 开源内置形式化验证的 Agent 专属编程语言 Rattle**：Anthropic 开源专为大模型智能体打造的全新系统编程语言 Rattle，人类几乎难以手写，但原生内置依赖类型与形式化验证证明器（AnTT），编译产物运行速度提升百倍且具备端到端数学级稳定性。
  - 相关链接：[GitHub](https://github.com/anthropics/rattle)

### 多模态与生成式 AI

- **OpenAI 发布全双工实时音视频模型 GPT-Live-1.2**：OpenAI 正式推出支撑 Skydive 的原生实时对话模型 GPT-Live-1.2，原生支持全双工实时视频与音频交互，开启摄像头即可进行零延迟健身动作指导与外语口语陪练。
  - 相关链接：[官网](https://openai.com/)
- **QuiverAI 发布支持 MCP 调用的矢量图生成模型**：QuiverAI 发布高精度矢量图生成模型，一句话即可生成 Logo、插画与工程图纸，并提供标准 MCP 接口让 Codex 等编程智能体直接调用出图。
  - 相关链接：[官网](https://quiver.ai/)
- **Meta 发布支持 30 秒长视频与 30 素材参考的 Muse Video 2**：Meta 发布新一代视频生成模型 Muse Video 2，支持单次生成长达 30 秒带原生同步音频的高清视频，可输入多达 30 个图片与音视频参考素材并执行精准的局部细节编辑。
  - 相关链接：[官网](https://ai.meta.com/)
- **字节跳动升级支持原生 4K 画质的 Seedance 2.6 视频模型**：字节跳动升级视频生成模型 Seedance 2.6，正式引入原生 4K 超清画质输出，大幅提升复杂高速动作流畅度与物理规律一致性。
  - 相关链接：[官方博客](https://seed.bytedance.com/blog)
- **开源 6GB 显存可跑的实时直播换脸模型**：研究员开源实时直播视频换脸模型，仅需一张参考照片即可将直播画面中的真人实时替换为目标角色并完整保留表情与头部动作，6GB 显存即可流畅运行。
- **开源数字人实时换装虚拟试穿视频模型**：研究员开源虚拟试穿视频模型，提供一套服装参考图即可让数字人视频中的角色实时完成换装展示，10GB 级显存即可本地运行。
- **ElevenLabs 推出首个嘴型同步视频模型 Eleven Lipsync**：ElevenLabs 推出首个自研嘴型同步视频模型 Eleven Lipsync，输入原视频与新音轨即可自动对齐人物嘴型动作，实现免重拍修改台词与短剧海外本地化。
  - 相关链接：[官网](https://elevenlabs.io/)
- **开源浏览器端可导出绑骨模型的 3D 角色编辑器 Humanoit**：工程师开源浏览器端 3D 角色编辑器 Humanoit，支持在网页端精细雕刻超写实 3D 人物模型、毛发与布料，并直接导出带完整骨骼绑定的 3D 资产。
  - 相关链接：[GitHub](https://github.com/azakhary/humanoit)
- **开源单图生成带绑骨可跳舞 3D 数字人模型**：研究员开源照片生成 3D 数字人模型，上传单张人物照片即可生成自带骨骼绑定且支持直接动作驱动跳舞的 3D 数字人。
- **阿里推出单图生成可探索虚拟世界的 HappyOyster 1.5**：阿里推出实时交互世界模型 HappyOyster 1.5，可将单张图片转化为 720p 24fps 带同步音频的可自由探索虚拟世界，支持 0.5–1 秒级实时指令转向。
  - 相关链接：[官网](https://happyoyster.com)
- **字节跳动推出草图生成可自由组装 3D 模型 Seed3D 3.0**：字节跳动推出 3D 生成大模型 Seed3D 3.0，根据单张草图或参考图即可重建出支持语义拆件与自由组装的模块化 3D 模型，直接适用于 3D 打印与双臂机器人操作仿真。
- **Boson AI 发布支持声音克隆的语音合成模型 Higgs TTS 3.1**：Boson AI 发布高表现力语音合成模型 Higgs TTS 3.1，支持高质量声音克隆与百余种语言，接入 DeepSeek Harness（DSH）后即可赋予桌面智能体自然语音交互能力。
  - 相关链接：[官网](https://www.boson.ai)
- **Google 发布支持单句改词与单轨换乐器的音乐模型 Lyria 4**：Google DeepMind 发布下一代音乐协同创作模型 Lyria 4，支持像编辑图像局部一样单独修改某一句歌词或精准替换某一轨乐器。
  - 相关链接：[官方博客](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/)
- **ElevenLabs 上线支持 90 种语言及跨语种翻唱的 Dubbing v2.5**：ElevenLabs 上线升级版视频配音模型 Dubbing v2.5，可将视频直接翻译成 90 种语言并保留说话人原始音色与时长节奏，同时支持一键跨语言翻唱歌曲。
- **Meta 开源 12 音轨精细音频分离模型 DeFormer**：Meta 开源高精度音频源分离模型 DeFormer，突破传统 4 轨限制，可将一首完整混音歌曲精细拆分为 12 条独立人声与乐器音轨。
  - 相关链接：[GitHub](https://github.com/facebookresearch/DeFormer) · [Hugging Face](https://huggingface.co/facebook/DeFormer)

### 机器人与硬件前沿

- **Physical Intelligence 发布可连续稳定做家务 30 分钟的机器人大脑 π1**：Physical Intelligence 推出新一代机器人基础大脑模型 π1，在叠衣、收拾购物袋、备餐等复杂长程家务任务中实现连续稳定运行长达 30 分钟不掉链子。
  - 相关链接：[官方博客](https://pi.website/blog/pi1)
- **Meta 发布可从脑信号还原电影画面与剧情的解码模型**：Meta FAIR 发布非侵入式大脑感知解码模型（Brain Perception Decoder），通过扫描受试者观看电影时的脑部信号，即可直接重建还原出画面内容、声音乃至对应剧情对话。

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
