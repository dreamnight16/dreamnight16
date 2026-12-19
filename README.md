<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/profile-mobile-dark.svg">
    <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="assets/profile-mobile-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/profile-dark.svg">
    <img src="assets/profile-light.svg" alt="梦夜十六（DreamNight）：南京邮电大学人工智能专业本科生，方向 AI、系统与游戏，常用 C++、Python 和 TypeScript" width="100%">
  </picture>
</p>

## 关于

我是梦夜十六（DreamNight），南京邮电大学人工智能专业本科生。主要使用 C++、Python 和 TypeScript，写 LLM 与 Agent 运行时、本地推理、科研和数据整理工具，也做游戏。

仓库里既有可以直接用的工具，也有还在早期的实验。每个 README 会说明已经实现了什么、怎么运行、验证了哪些部分，以及哪些内容还没做或无法在当前环境验证。部分代码和文档在 AI 辅助下完成，具体以各仓库的测试和记录为准。

座右铭是「极致源于梦想，追求源于热爱」，项目还是按实际做到哪写到哪。

## 精选项目

- **[cpp-transformer](https://github.com/dreamnight16/cpp-transformer)** — C++20 从零实现的 decoder-only Transformer：手写张量视图、前向、反向自动微分、训练循环与 KV cache，并和 PyTorch 逐层对拍数值。没有深度学习框架依赖。
- **[Yumema](https://github.com/dreamnight16/ai-companion)** — Electron + TypeScript 的桌面 AI 伴侣。会话记录保存在本机，长期记忆按作用域分开，支持流式回复、多 Provider 和可选的 QQ / 微信接入（仅 CLI 模式）。
- **[companion-engine](https://github.com/dreamnight16/companion-engine)** — Yumema 使用的 TypeScript 运行时库：角色配置、关系阶段、分作用域长期记忆与流式消息管线。
- **[AIFabric](https://github.com/dreamnight16/aifabric)** — 给本地推理服务器用的点对点路由。节点互相发现并上报 GPU 状态，请求在可用节点间转发和故障转移，全部不可用时才尝试配置的云端回退；对外提供 OpenAI 兼容接口。
- **[ComiRadar](https://github.com/dreamnight16/anime-con-radar)** — 聚合国内漫展、同人展与 ACG 演出信息，清洗、去重后按城市和日期发布；包含 Python 采集管线和 Astro 静态站点。
- **[东方阵符录](https://github.com/dreamnight16/TouHouNights)** — 东方 Project 主题的 Unity 即时塔防：三条路线、五种可部署塔、符卡与弹幕；建造与战斗同时进行。

## 全部仓库

**AI 与系统**

- [cpp-transformer](https://github.com/dreamnight16/cpp-transformer) — C++20 Transformer、自动微分与 KV cache
- [osft](https://github.com/dreamnight16/osft) — 预训练 TopologyGAN 生成器的正交子空间微调实验
- [AIFabric](https://github.com/dreamnight16/aifabric) — 本地推理的点对点请求路由
- [companion-engine](https://github.com/dreamnight16/companion-engine) — AI 角色运行时库
- [Yumema](https://github.com/dreamnight16/ai-companion) — 桌面 AI 伴侣
- [研墨 / research-ink](https://github.com/dreamnight16/research-ink) — 本地科研工作台
- [见 AI / see-ai](https://github.com/dreamnight16/see-ai) — 面向非计算机专业学生的 AI 入门课

**数据与工具**

- [ComiRadar / anime-con-radar](https://github.com/dreamnight16/anime-con-radar) — 国内 ACG 活动聚合
- [格物 / weekly-hotspot](https://github.com/dreamnight16/weekly-hotspot) — 每周热点证据与分析流水线
- [Tibo Reset Radar](https://github.com/dreamnight16/tibo-reset-radar) — Tibo 公开的 Codex 额度重置信息跟踪（非官方）
- [BugShot](https://github.com/dreamnight16/bugshot) — Windows 截图与标注工具
- [algorithm-templates](https://github.com/dreamnight16/algorithm-templates) — C++ 算法竞赛模板
- [chinese-scraper-utils](https://github.com/dreamnight16/chinese-scraper-utils) — 中文网页抓取工具
- [MCM-Resource](https://github.com/dreamnight16/MCM-Resource) — 数学建模竞赛资料与可运行代码
- [maven](https://github.com/dreamnight16/maven) — TypeScript 内部实验工具集（已不维护）

**Web 与界面**

- [DNDL 4.0 / dreamnight-design](https://github.com/dreamnight16/dreamnight-design) — 基于明日方舟界面语言的通用设计系统
- [歧点 / career-compass](https://github.com/dreamnight16/career-compass) — 升学与职业选择的数据与决策工作台
- [世界线 / edutrack](https://github.com/dreamnight16/edutrack) — 竞赛、强基、综合评价三条升学路径的资料站
- [dreamnight16.github.io](https://github.com/dreamnight16/dreamnight16.github.io) — 旧 Hexo 博客的静态存档

**游戏**

- [东方阵符录 / TouHouNights](https://github.com/dreamnight16/TouHouNights) — 东方 Project 主题的 Unity 即时塔防

**归档**

- [njupt-kb](https://github.com/dreamnight16/njupt-kb) — 已归档的南邮知识平台
- [myBlog](https://github.com/dreamnight16/myBlog) — 旧 Astro 博客源码（已归档，由 Blog-mizuki 取代）

## 常用工具

- 语言：C++20（含 Qt 6 桌面程序）、Python 3.11+、TypeScript / Node.js、C#（Unity）
- 模型与推理：PyTorch、Ollama、OpenAI 兼容接口
- Web 与桌面：Next.js、React、Astro、Vite、Electron、Tauri、FastAPI
- 数据与测试：SQLite、pytest、Vitest、GitHub Actions
- 界面：DNDL 4.0、CSS、SVG

## 代码之外

兴趣包括东方 Project、虚拟歌姬、MMD、音游、摄影、COS、漫展、游戏制作、数码 DIY 和视觉设计。东方阵符录和 ComiRadar 是其中两个落到代码里的项目。

## 动态

这里不挂第三方动态统计图。公开提交与维护记录可以直接在 GitHub 主页查看；各项目当前能做什么、还缺什么，以仓库 README 为准。

## 联系

- 个人站：<https://www.dreamnight.net.cn/>
- 博客：<https://blog.dreamnight.net.cn/>
- Bilibili：<https://space.bilibili.com/514345038>
- YouTube：<https://www.youtube.com/@sixtdreamnight>
- X：<https://x.com/sixtdreanight>
- PyPI：<https://pypi.org/user/sixtdreamnight/>
- npm：<https://www.npmjs.com/~sixtdreamnight>
- 邮箱：<mengyeshiliu@gmail.com>
