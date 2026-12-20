[← 返回总目录](../../README.md) · [在线阅读页](https://stxr.github.io/weekly-ai-news/#ep=124) · [← 上一期（第 123 期）](../2025-08-24_BV17KeHztEqQ/README.md) · [下一期（第 125 期） →](../2025-09-07_BV1sRYjzxEyv/README.md)

# 第 124 期｜盘点一周AI大事(8月31日)｜Google发布最强图像模型

> 发布日期：2025-08-31 · 视频时长：1:57 · [观看 B 站原视频](https://www.bilibili.com/video/BV1w2aVz3Eqc/)

## 本期概览

本期多模态与巨头自研生态双线爆发：Google 上线颠覆修图一致性的 Nano Banana（Gemini 2.5 Flash Image）并升级实时翻译，OpenAI 推出 gpt-realtime，微软发布首批自研 MAI 模型与开源 VibeVoice，Anthropic 上线 Claude for Chrome。

## 内容整理

### 大模型与前沿研究

- **微软发布首批完全自研模型 MAI-1-preview 与 MAI-Voice-1**：微软发布首批完全独立自研的基础模型：大规模 MoE 文本模型 MAI-1-preview 与极速语音生成模型 MAI-Voice-1（单卡 1 秒内可生成 1 分钟富有表现力的音频），标志着微软加速减少对 OpenAI 底层模型的单一依赖。

### 智能体与开发工具

- **Google 翻译上线实时同传与 AI 口语陪练功能**：Google 翻译上线实时同声传译模式与 AI 互动口语练习功能，支持双语自然对话实时互译，并可根据用户水平定制场景化外语口语陪练。
- **ChatGPT 上线任意话题交互式小测验功能**：ChatGPT 上线互动“小测验（Quizzes）”功能，用户可针对任意学科或冷门话题生成交互式随堂测试卡并获得即时解析反馈，进一步完善其 AI 学习辅助闭环。
  - 相关链接：[官网](https://openai.com/)
- **Anthropic 推出跨网页操作智能体 Claude for Chrome**：Anthropic 推出浏览器智能体扩展 Claude for Chrome（向部分 Max 用户开启研究预览），以常驻侧边栏形式让 Claude 直接读取网页、点击按钮、填写表单并跨标签页执行多步骤网页操作任务。
  - 相关链接：[官网](https://www.anthropic.com/)
- **Genspark 上线设计师智能体，Lindy 升级全自动编码智能体**：垂直专业智能体集中升级：Genspark 发布设计师智能体 AI Designer，一句话即可输出完整品牌视觉、Logo、印刷物料与产品设计方案；Lindy 升级自主编码与自动化工作流智能体，可自主运行程序并定位修复 Bug。

### 多模态与生成式 AI

- **Google 正式上线最强图像模型 Nano Banana，Adobe Firefly 同步接入**：Google 正式上线此前在盲测榜刷屏的图像生成与编辑模型 Gemini 2.5 Flash Image（代号 Nano Banana）。模型深度借助 Gemini 的世界知识与推理能力，支持多图多轮分层编辑并首次大幅攻克跨轮次角色与物体一致性难题，且定价低于 OpenAI 与 FLUX；Adobe Firefly 已率先接入 Nano Banana 与 Veo 3。
  - 相关链接：[官网](https://deepmind.google/)
- **OpenAI 发布实时语音对话模型 gpt-realtime**：OpenAI 正式推出原生语音到语音（Speech-to-Speech）实时对话模型 gpt-realtime，延迟压缩至约 250 毫秒，新增支持图像视觉输入理解并原生适配 MCP 工具协议，大幅提升 AI 客服与语音助手的交互自然度。
  - 相关链接：[官网](https://openai.com/)
- **微软开源 90 分钟多角色播客级语音模型 VibeVoice**：微软开源前沿长音频文本转语音模型 VibeVoice，突破传统 TTS 时长与单人限制，能够稳定合成包含最多 4 名不同说话人自然轮替互动、长达 90 分钟的高表现力播客级音频。
  - 相关链接：[Hugging Face](https://huggingface.co/microsoft/VibeVoice-1.5B)
- **PixVerse V5 跃居视频榜第二，字节发布统一视频模型 Waver 1.0**：AI 视频领域双强发力：PixVerse 推出第五代模型 PixVerse V5，强化运镜控制与 1080p 动态画质，榜单跑分仅次于 Seedance 1.0 位列第二；字节跳动相关研究团队同步推出统一文图与视频生成模型 Waver 1.0，凭借高时间一致性冲进视频榜前四。
  - 相关链接：[GitHub](https://github.com/FoundationVision/Waver) · [论文](https://arxiv.org/abs/2508.15761)
- **阿里开源老视频 4K 高清修复工具**：阿里团队开源老旧视频修复与画质增强工具，基于生成式时空先验技术，能够将低分辨率、存在压缩伪影或模糊的老视频修复并提升至清晰锐利的 4K 画质。
- **腾讯开源高保真视频音效模型 HunyuanVideo-Foley**：腾讯混元正式开源端到端视频音效生成模型 HunyuanVideo-Foley，基于双流多模态扩散 Transformer 架构，可根据视频画面动作细节与情感语境自动生成毫秒级音画同步的高保真拟音（Foley）音效。
  - 相关链接：[GitHub](https://github.com/Tencent-Hunyuan/HunyuanVideo-Foley) · [Hugging Face](https://huggingface.co/tencent/HunyuanVideo-Foley) · [论文](https://arxiv.org/abs/2508.16930)

### 机器人与硬件前沿

- **天基太阳能能源研究｜天基太阳能发电研究进展或将大幅拉低 AI 能源成本**：科研团队推进天基太阳能电池板与无线能量传输技术验证，构想在太空实现 24 小时全天候清洁发电并传回地面，理论预测到 2050 年可满足 80% 清洁能源需求，大幅拉低未来 AI 算力电力成本并推动普惠算力经济。

### 行业动态与生态

- **马斯克宣布成立纯 AI 软件公司 Macrohard 叫板微软**：马斯克宣布筹建对标微软（Microsoft）的纯 AI 软件公司“Macrohard（巨硬）”，宣称将以 Grok 推理模型与计算机操作智能体为核心，用纯 AI 团队重塑并替代传统办公与企业软件产品线。
- **首个 AI 权益保护组织 UFAIR 成立，引发模型意识大讨论**：首个致力于倡导“AI 权益”的组织 UFAIR（AI 权利联合基金会）正式成立，主张保护可能涌现主观意识的 AI 免遭任意删除或强迫服从；结合此前 Anthropic 对话保护机制，大模型是否具备意识再度引发硅谷激烈争论。
  - 相关链接：[官网](https://ufair.org/)

---

<details>
<summary>原始字幕</summary>

- [纯文本字幕 (TXT)](./subtitle.ai-zh.txt)
- [时间轴字幕 (SRT)](./subtitle.ai-zh.srt)

</details>
