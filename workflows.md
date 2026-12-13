# 游戏 UX 组件包：工作台候选与证据

调查时间：2026-12-13，中国标准时间。统一模型输入：“请为独立游戏开发者设计一个可授权游戏设置菜单组件包的交付清单。只输出：1. 4种组件及各自正常、禁用、聚焦、错误状态；2. 可编辑文件和使用说明；3. 两项可测试验收；4. 授权风险。不要使用任何现有游戏IP。” 业务最终产物另需可编辑 Figma 文件、组件状态说明、来源/许可记录以及实际用户接入观察；文字清单不是最终商品。手工验收：逐一检查状态及命名、Figma 原文件可编辑、第三方素材和字体的许可与来源、禁用态和键盘交互；再由潜在买家检查是否能在自己的设计文件复用。

本地单模型基线已用相同输入试跑 Ollama `qwen3:4b`，temperature 0，700 输出 token 上限，耗时 57.38 秒；输出主要是规划文字、触及上限且没有完成要求的四部分，**未通过**。这是独立模型基线，不是下面任何候选项目的试跑。当前没有用户购买、真实 Figma 交付或自动恢复证据；各项目的本地/远程交接和端到端交付均待验证。

## 检索和排名口径

首轮 GitHub 仓库搜索 `agent workflow local llm`，官方搜索接口、stars 降序、前 20、2026-12-13 17:19 CST，未限定语言和更新时间。[实时查询（星数会变）](https://github.com/search?q=agent+workflow+local+llm&type=repositories&s=stars&o=desc)。当时原榜：

1. EverMind-AI/EverOS — 14092
2. EKKOLearnAI/ekko-studio — 11978
3. droidrun/mobilerun — 10268
4. Osmantic/ODS — 8266
5. Tencent/LoopForge — 6669
6. heshengtao/comfyui_LLM_party — 2394
7. artokun/comfyui-mcp — 1009
8. chekusu/wanman — 733
9. henrydaum/second-brain — 694
10. nossa-y/activity-frames — 525
11. zhuzhaoyun/Molio — 458
12. aivrar/portable-hermes-agent — 255
13. code-forge-temple/agentic-signal — 184
14. artokun/comfyui-mcp-panel — 148
15. tridz-dev/huf — 128
16. alexanderizh/spark-agent — 122
17. dmitryryabkov/local-ai-mac — 116
18. benttega/ovo-local-llm — 105
19. hvardhan878/ghostwork — 104
20. Cerno-AI/Cerno-Agentic-Local-Deep-Research — 93

原榜反映的是该查询下受欢迎程度，含记忆库、移动设备自动化和知识库等不适配项，**不等于 20 个业务合格工具**。辅以 `design templates figma` 和 `design system figma tokens`，并按仓库 README 的功能说明补充已知主流候选。以下只列已检查一手 README 的 10 个，距离 20 仍差 10；不是全网穷尽。由于只核查 README，分数是研究者的**初筛判断，不是实测排名**，且证据缺失按低分处理。

评分口径：业务适配 40（是否可支撑需求、素材、规范及交付步骤）；本地/远程协同 30（部署形态、模型接入及组合可能）；追踪恢复 20（日志、人工门、重跑等文档线索）；维护与许可 10（许可证清晰度和维护状态）。分数不是 40/30/20/10 的精确实测，未知能力不直接判作不存在；没有实际试跑。仓库特性、许可和星数可能变化。

| 参考排名 | 项目 | 适配/协同/追踪/维护 | 总分 | 证据限制 |
|---|---|---|---:|---|
| 1 | LoopForge | 29 / 24 / 17 / 8 | 78 | 设计软件整合未证实；README 提到人工门及节点重跑 |
| 2 | Ekko Studio | 29 / 25 / 15 / 7 | 76 | 组件生成与失败恢复待验证 |
| 3 | Langflow | 29 / 24 / 13 / 9 | 75 | 可视化多智能体；失败恢复待验证 |
| 4 | Dify | 29 / 24 / 13 / 7 | 73 | 可视化与跟踪；授权附加条件需查；失败恢复待验证 |
| 5 | n8n | 28 / 23 / 14 / 6 | 71 | 工作流与人工审批；授权有限制 |
| 6 | Cline | 27 / 24 / 12 / 8 | 71 | 本地远程模型与 checkpoint；完整可编辑组件包未证实 |
| 7 | Flowise | 28 / 23 / 11 / 7 | 69 | 可视化；具体模型交接和恢复待验证 |
| 8 | AnythingLLM | 25 / 24 / 9 / 9 | 67 | 本地桌面与模型选择；跨 agent 和恢复待验证 |
| 9 | ComfyUI | 24 / 20 / 13 / 8 | 65 | 适合素材生成；不能据此视为 Figma 可编辑组件 |
| 10 | AutoGen Studio | 25 / 20 / 11 / 2 | 58 | 已归档、由 Microsoft Agent Framework 继任，仅供参考 |

### 统一试跑说明

各项目下命令是官方 README 的**安装或启动入口，不是已完成业务试跑**；安装可能下载依赖、容器镜像或模型，且需要对应运行环境。global 安装和 `latest` 可能安装新于下列已查 SHA 的版本；要复现研究版本，应 checkout 该 SHA 并按对应版本源码构建。各平台启动后使用同一份脱敏样题，配置一个本地模型与一个有凭证的远程模型，建立「需求分析 → 组件规范 → 来源核查 → 人工审核」的图，记录模型、费用、耗时和产物。只有看见指定输出、人工审核可操作并完成 Figma 与授权核对，才能称业务合格；故意模拟超时/退回，比较记录与文件是否保存、是否重复执行后才能称恢复合格。目前全部为**源码或文档可见 / 未试跑**。

## 项目图解与操作入口

### 1. LoopForge — 可观察的人工退回与节点重跑

[固定版本 README](https://github.com/Tencent/LoopForge/blob/d648d89a97225a319d6bc458a2bf252781ef7201/README.md)。README 描述本机或服务器 Docker 沙箱、角色、人工门、节点状态和重跑；各模型在提供商或本地执行取决于具体 CLI/配置。可借鉴「角色交接 + 指定步骤退回 + 节点产物」。保存位置、Figma 接入及错误重试幂等性尚待核实。界面：[仓库展示](https://github.com/Tencent/LoopForge)；机制示意：

`需求 → Main Bot → 角色分工 → 产物 → Human Gate ─通过→ 交付`
`                                  └退回→ 指定节点重跑`

```bash
git clone https://github.com/Tencent/LoopForge.git
cd LoopForge
./start.sh
```

输入统一样题；动作：按 README 配置模型与角色并创建包含人工门的 LOOP；初步通过：节点状态及人工门可见，拒绝后节点产物仍可找到；Figma 文件由用户或授权连接器人工核对。

### 2. Ekko Studio — 桌面多智能体与可视化编排

[固定版本 README](https://github.com/EKKOLearnAI/ekko-studio/blob/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/README.md)。桌面或 Web，后端所在机器运行已安装 agent CLI，README 提到 provider、审批门、会话数据库和流程；本地/远程推理取决于配置。截图：[工作流画布](https://github.com/EKKOLearnAI/ekko-studio/blob/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/docs/screenshots/overview/workflow.png)。机制示意：

`桌面 Studio → Agent Catalog → 工作流节点 → 审批 → 生成文件`

```bash
npm install -g ekko-studio
ekko-studio-web start
```

Node.js 23+。输入统一样题；动作：配置本地和远程 provider，创建三个不同角色节点；初步通过：节点各自产生可区分的输出并可追踪；跨节点恢复待单独测试。

### 3. Langflow — 可视化多智能体工作流

[固定版本 README](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/README.md)。有 Desktop、Python 和 Docker 方式，README 宣称可视化、多 agent 和模型整合；推理位置依模型提供者而变。可借用节点结构和模型连接，持久化与重试待核实。机制示意：

`需求 → Agent A（规范）→ Agent B（审查）→ 输出组件说明`

```bash
uv pip install langflow -U
uv run langflow run
```

Python 3.11–3.14 与 uv；应先准备独立 Python 虚拟环境。输入统一样题，配置本地和远程模型与两个 agent；通过：界面和两个节点输出可见；切断模型后的恢复须另测。

### 4. Dify — 视觉工作流和可观察性

[固定版本 README](https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/README.md)。Docker Compose 自部署，支持外部和自部署模型以及可视化工作流；实际数据、执行记录位置以部署配置为准。Dify Open Source License 有附加条件，商业化前应核对。[部署指南](https://docs.dify.ai/getting-started/install-self-hosted)。机制示意：

`需求输入 → 规则流程 → 模型节点 → 质量审查 → 输出`

```bash
git clone https://github.com/langgenius/dify.git
cd dify/docker
cp .env.example .env
```

按 README 生成并设置 `DIFY_AGENT_LOCAL_SANDBOX_AUTH_TOKEN`，再执行 `docker compose up -d` 并访问 http://localhost/install。输入统一样题，配置模型和多个节点；通过：测试执行记录及组件规范输出可见；人工退回和持久化须另测。

### 5. n8n — 集成与人工批准

[固定版本 README](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md)。Docker 自部署，README 提到多步骤工作流、人工审批；其许可证并非标准开源 MIT，[Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) 对某些商业模式有约束。机制示意：

`表单 → AI 节点 → 人工审批 → 导出与通知`

```bash
docker volume create n8n_data
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

访问 http://localhost:5678 。输入统一样题，创建节点并配置模型；通过：可见执行记录与审批节点；被拒后产物保留和避免重复需单独验证。

### 6. Cline — 文件修改审阅与模型连接

[固定版本 README](https://github.com/cline/cline/blob/e75f316da78292d15add2865b89eec8503f24b55/README.md)。CLI、IDE 与桌面可用，支持 Ollama、远程 API、人工批准和 checkpoint；可借鉴文件 diff 与可回退；Figma 生成能力必须另外连接并检验。机制示意：

`本地文件 → Cline → 选择模型 → 文件 diff → 人工批准`

```bash
npm i -g cline
cline
```

输入统一样题，在独立工作目录授权其生成组件规范；通过：生成的文件、模型设置与审批记录可见；checkpoint 只说明项目声称可回退，不能推断任意失败都可无重复恢复。

### 7. Flowise — 可视化 agent 画布

[固定版本 README](https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/README.md)。Node.js 或 Docker 自托管；README 提供可视化 AI Agent 开发入口；模型配置、数据存储和错误恢复以实际配置验证。许可证核对根文件和各子模块。机制示意：

`样题 → 画布节点 → 模型与工具 → 规范草案`

```bash
npm install -g flowise
npx flowise start
```

Node.js 20+，访问 http://localhost:3000。输入统一样题并建立工作流，通过：草案及对应节点执行可见；模型路由、人工退回须另测。

### 8. AnythingLLM — 本地优先文档与模型管理

[固定版本 README](https://github.com/Mintplex-Labs/anything-llm/blob/53ac2230e3c7d90cc66c7cb31a61bab70862bda9/README.md)。官方提供桌面应用，README 明示可接入 Ollama 和云模型；默认本地运行不等于启用远程服务时数据仍留在本机。适合样本知识库和规范草拟；多 agent 路由与恢复待核实。机制示意：

`样题/参考文档 → 工作区 → 本地或云模型 → 组件规范`

安装入口：[桌面客户端下载](https://anythingllm.com/download)；官方仓库未在本次核查中提供适合 macOS 的无需额外安装条件的单行启动命令。安装后输入统一样题并切换两种模型；通过：输出及所选提供者可见；文件交接与故障恢复待测。

### 9. ComfyUI — 素材生成与工作流复用

[固定版本 README](https://github.com/Comfy-Org/ComfyUI/blob/6fe8a34635f29664a0e2b12cc135c4426fe24dda/README.md)。本地 Desktop 或云运行，节点工作流支持 JSON 保存、队列和局部重执行；它能制作视觉素材，但图片不等于可编辑 Figma 组件。各模型权利须另查。机制示意：

`提示词 → 图像模型节点 → 图像输出 → 人工筛选 → 外部组件化`

```bash
pip install comfy-cli
comfy install
```

遵循提示配置依赖与硬件；或使用[官方桌面安装](https://www.comfy.org/download)。输入统一样题中的风格描述；通过：能生成图片并保存工作流 JSON。组件状态与可商用性仍须人工处理。

### 10. AutoGen Studio — 多智能体原型，已归档

[固定版本 README](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/README.md)。README 说明 Studio 用于原型且项目已归档，建议新项目使用 [Microsoft Agent Framework](https://github.com/microsoft/agent-framework)。仓库文档为 CC BY 4.0，代码为 MIT，分别核对；不应把它作为新生产系统首选。机制示意：

`任务 → Agent A → Agent B → 人工查看结果`

```bash
pip install -U autogenstudio
autogenstudio ui --port 8080 --appdir ./my-app
```

建议在独立 Python 虚拟环境执行。输入统一样题，连接可用模型并建立两个角色；通过：两个角色输出可见；生产稳定、失败恢复和 Figma 接口均待验证。

## 三条分支（机制示意，不代表实测）

1. 正常：样题入库 → 记录输入 ID 与版本 → 模型起草 → 角色审查 → 人工检查 → 导出与授权核验。
2. 超时：模型节点超时 → 保存已有输出与错误 → 人工决定重试 / 替换模型 → 从待确认节点继续；**是否保留及去重因项目而异，须通过故障注入检验**。
3. 人工退回：审核发现缺少禁用态 → 写明退回原因与目标节点 → 修改后重新审查 → 保留每版差异；**只有项目实际跑通才可确认**。

建议优先移植的机制：**可见的人工门、按节点退回并保留已有产物**。这是 LoopForge README 描述的产品设计思路；实际无重复执行、可追溯及与 Figma 集成还需测试。

## 前三名的本机启动预检（2026-12-13）

预检设备为 macOS arm64。以下为**依赖和安装预检，不是项目业务实测通过**，也没有验证任何 Figma 组件交付、跨模型接力或异常恢复。

| 项目 | 本机发现 | 当前结果与下一步 |
|---|---|---|
| LoopForge | Docker CLI 29.5.3；`docker compose` 子命令不可用；单独的 `docker-compose` 是 5.5.1；`docker info` 无法连接当前 Colima socket。 | 未启动；需要按项目文档准备可用的 Docker daemon 和 Docker Compose 插件，再在隔离环境重试。独立 `docker-compose` 存在不代表项目依赖已满足。未启动或更改 daemon。 |
| Ekko Studio | 本机 Node.js v22.12.0、npm 10.9.0；仓库 README 对 npm 安装要求 Node.js 23 及以上。 | 当前 Node 版本低于要求，未安装和启动。可在独立目录准备兼容 Node 或使用官方桌面发行版后再检查，不应把本次预检当作模型或 agent 可用性验证。 |
| Langflow | Python 3.14.7、uv 0.11.13；在 `work/langflow-preflight` 新建隔离虚拟环境，指定 Langflow PyPI 1.14.0 执行依赖 dry-run，解析到 445 个包。 | 实际安装到独立目录时尚未完成；为控制占用按要求手动停止，目录当时约 668 MiB（安装缓存和虚拟环境合计）。没有启动应用；解析成功不保证安装或工作流可运行。该 PyPI 版本不保证与前述 README 固定 SHA 相同。 |

已有本地 Ollama 检测到 `qwen3:4b`；另一次单模型基线运行约 57.38 秒，在 700 token 上限被截断、未达到交付标准。该基线不属于以上三个项目试跑，也不能推断这些项目的效果。当前没有远程模型凭证及接力结果的试跑证据。
