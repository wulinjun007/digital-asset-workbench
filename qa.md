# 任务对标、资料和验证记录

查询日：2026-12-13（Asia/Shanghai）。范围：GitHub 仓库搜索 `design system workflow`，按 Stars 降序取前 20；[动态原榜](https://github.com/search?q=design+system+workflow&type=repositories&s=stars&o=desc)。此查询噪声较高，部分结果无关；Stars 只反映热度，不构成质量、商用权或可运行性的证明。下表保留原始顺序；本次对非重点项目未逐一检查用途，因此不把猜测写成适配性。

| 排名 | 仓库 | Stars | 本任务适用性 |
|---|---|---:|---|
| 1 | [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | 27215 | 工作流框架，适配待实测 |
| 2 | [sbhooley/ainativelang](https://github.com/sbhooley/ainativelang) | 596 | 名称或简介命中；业务适配未核验 |
| 3 | [Flame-Code-VLM/Flame-Code-VLM](https://github.com/Flame-Code-VLM/Flame-Code-VLM) | 563 | 设计稿转代码研究，非组件包完整交付 |
| 4 | [iusztinpaul/designing-real-world-ai-agents-workshop](https://github.com/iusztinpaul/designing-real-world-ai-agents-workshop) | 527 | 多智能体教学，适配待实测 |
| 5 | [a-agmon/rs-graph-llm](https://github.com/a-agmon/rs-graph-llm) | 393 | 名称或简介命中；业务适配未核验 |
| 6 | [hustcer/pptx-nova](https://github.com/hustcer/pptx-nova) | 380 | 名称或简介命中；业务适配未核验 |
| 7 | [AndroidCSIDE/ACSIDE](https://github.com/AndroidCSIDE/ACSIDE) | 355 | Android 开发环境，与样题距离较远 |
| 8 | [myinvestpilot/ai-architecture](https://github.com/myinvestpilot/ai-architecture) | 335 | 名称或简介命中；业务适配未核验 |
| 9 | [Sfedfcv/redesigned-pancake](https://github.com/Sfedfcv/redesigned-pancake) | 288 | 搜索噪声，不纳入推荐 |
| 10 | [Kronova-Intelligent-Systems/asset-intel-orchestration-engine](https://github.com/Kronova-Intelligent-Systems/asset-intel-orchestration-engine) | 257 | 名称或简介命中；业务适配未核验 |
| 11 | [originaleric/dig-ui-skill](https://github.com/originaleric/dig-ui-skill) | 230 | 名称或简介命中；业务适配未核验 |
| 12 | [sirioberati/YouTube-AI-Video-Editing-System](https://github.com/sirioberati/YouTube-AI-Video-Editing-System) | 188 | 名称或简介命中；业务适配未核验 |
| 13 | [akj2018/Multi-AI-Agent-Systems-with-crewAI](https://github.com/akj2018/Multi-AI-Agent-Systems-with-crewAI) | 174 | 多智能体参考，适配待实测 |
| 14 | [Haaaiawd/ANWS](https://github.com/Haaaiawd/ANWS) | 141 | 名称或简介命中；业务适配未核验 |
| 15 | [senaiverse/reactnative-expo-ai-agent-system-workflow](https://github.com/senaiverse/reactnative-expo-ai-agent-system-workflow) | 135 | 名称或简介命中；业务适配未核验 |
| 16 | [Ormus-Solutions/LibreUIUX-Claude-Code](https://github.com/Ormus-Solutions/LibreUIUX-Claude-Code) | 131 | 名称或简介命中；业务适配未核验 |
| 17 | [palash-alt/youtube-ai-video-editing-system](https://github.com/palash-alt/youtube-ai-video-editing-system) | 121 | 名称或简介命中；业务适配未核验 |
| 18 | [enescingoz/roo-advanced-memory-bank](https://github.com/enescingoz/roo-advanced-memory-bank) | 119 | 名称或简介命中；业务适配未核验 |
| 19 | [philippe-page/taskflowai](https://github.com/philippe-page/taskflowai) | 113 | 名称或简介命中；业务适配未核验 |
| 20 | [swati1024/torrents](https://github.com/swati1024/torrents) | 110 | 搜索噪声，不纳入推荐 |

## 任务约定

面向希望尝试数字产品的独立设计师；以“原创的游戏设置组件包”作为统一假设样题，产品需求、获客、付费、兼容及授权均待实证。以用户截图对应的既有 [副业进化 O03](https://github.com/wulinjun007/sidework-atlas/tree/main/evolution) 为原始基线；不覆盖旧站。既有 [组件星图](https://github.com/wulinjun007/design-components-top50) 与 [AI UX Atlas](https://github.com/wulinjun007/ai-ux-workflow-atlas) 可参考，但其既往检查不视为本任务实测。新增费用预算 0 元；不公开私人资产与客户文件。

## 基线模型的实际试跑

2026-12-13，本地 Ollama 使用 qwen3:4b，temperature 0，最多 700 输出 token，不调用远程模型。输入为虚构、无真实 IP 的游戏设置菜单组件包请求；实际耗时 57.38 秒，模型输出达到 700 token 上限，主要输出自我规划，并未完成规定的四部分，判定 **失败**。该次测试只证明本地模型端点有响应，并不证明组件制作、授权可售、多智能体交接或超时恢复。未产生真实 Figma 文件。

## 验收矩阵

| 要求 | 方法 | 结果 |
|---|---|---|
| 可获取 | 打开网站与三份资料页 | 通过：GitHub Pages 已构建；Chrome 实际打开公开首页、研究页，工作流及 QA 页面 HTTP 200 |
| 可理解 | 检查目标用户、样题、方案与决策门槛 | 浏览器可见目标、样题、行动与限制；Chrome 测试 375px 无横向溢出；真实读者未验证 |
| 可追溯 | 检查关键平台限制与原始链接 | 有一手来源；规则与地区资格仍可能变化 |
| 可延续 | 保留源码与旧站，文件可维护 | 不覆盖旧站；以实际部署和仓库读回为准 |
| 可验证 | 核对模型输出、交互和部署 | 本地 Chrome：价格 100、费率 10%、单份成本 10、固定成本 1000 得单份 80、回本 13 份；勾选刷新后保留；0 元价格显示无法回本；375px 无横向溢出。单模型样题失败；第三方项目真实接入、客户付款与省时未验证 |
| 用户验收 | 用户明确接受 | 尚未请求，未知 |

## 费用与权利

本次模型试验调用本机 Ollama；未购买 API 或发布付费商品。Token 总用量未知；本地基线返回 700 输出 token。开源软件、字体、素材和商品各自的再分发权利应分别核查。
