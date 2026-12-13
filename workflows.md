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

原榜反映的是该查询下受欢迎程度，含记忆库、移动设备自动化和知识库等不适配项，**不等于 20 个业务合格工具**。辅以 `design templates figma` 和 `design system figma tokens`，并按仓库 README 的功能说明补充已知主流候选。以下列出 20 个已检查一手 README 的候选，并包含需要编程的框架及历史项目；并非均为开箱即用工作台，也不是全网穷尽。由于只核查 README，分数是研究者的**初筛判断，不是实测排名**，且证据缺失按低分处理。

评分口径：业务适配 40（是否可支撑需求、素材、规范及交付步骤）；本地/远程协同 30（部署形态、模型接入及组合可能）；追踪恢复 20（日志、人工门、重跑等文档线索）；维护与许可 10（许可证清晰度和维护状态）。分数不是 40/30/20/10 的精确实测，未知能力不直接判作不存在；没有实际试跑。仓库特性、许可和星数可能变化。

| 排名 | 项目 | 适配 / 协同 / 追踪 / 维护 | 总分 | Stars（同分参考） | 证据限制 |
|---|---|---|---:|---:|---|
| 1 | [LoopForge](https://github.com/Tencent/LoopForge) | 29 / 24 / 17 / 8 | 78 | 6668 | 人工门和节点重跑；设计工具集成待证 |
| 2 | [LibreChat](https://github.com/LibreChat-AI/LibreChat) | 28 / 25 / 15 / 8 | 76 | 48155 | 自托管模型与代理入口；Figma 待接 |
| 3 | [Ekko Studio](https://github.com/EKKOLearnAI/ekko-studio) | 29 / 25 / 15 / 7 | 76 | 11978 | 桌面多代理；本机 Node 版本不满足 |
| 4 | [Langflow](https://github.com/langflow-ai/langflow) | 29 / 24 / 13 / 9 | 75 | 157246 | 可视化工作流；故障恢复待验 |
| 5 | [LangGraph](https://github.com/langchain-ai/langgraph) | 28 / 21 / 16 / 9 | 74 | 46257 | 状态与持久化框架；需编程 |
| 6 | [Dify](https://github.com/langgenius/dify) | 29 / 24 / 13 / 7 | 73 | 162954 | 可视化工作流；商用附加条件需核对 |
| 7 | [n8n](https://github.com/n8n-io/n8n) | 28 / 23 / 14 / 6 | 71 | 214004 | 自动化与人工审批；许可限制需核对 |
| 8 | [OpenHands Agent Canvas](https://github.com/OpenHands/OpenHands) | 26 / 24 / 13 / 8 | 71 | 95452 | 代码代理；容器访问范围需隔离 |
| 9 | [LobeHub](https://github.com/lobehub/lobehub) | 29 / 24 / 12 / 6 | 71 | 86632 | 多代理协作；Figma 交付待测 |
| 10 | [Cline](https://github.com/cline/cline) | 27 / 24 / 12 / 8 | 71 | 72218 | 模型辅助编码与人工审阅；Figma 待接 |
| 11 | [CrewAI](https://github.com/crewAIInc/crewAI) | 27 / 21 / 12 / 9 | 69 | 61814 | 角色与任务框架；非现成设计工作台 |
| 12 | [Flowise](https://github.com/FlowiseAI/Flowise) | 28 / 23 / 11 / 7 | 69 | 55614 | 可视化流程；模型交接待测 |
| 13 | [Agent Zero](https://github.com/agent0ai/agent-zero) | 26 / 23 / 12 / 8 | 69 | 20113 | 自托管代理；文件访问权限需限制 |
| 14 | [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | 25 / 24 / 9 / 9 | 67 | 69167 | 桌面模型入口；多代理恢复待测 |
| 15 | [Haystack](https://github.com/deepset-ai/haystack) | 25 / 22 / 12 / 8 | 67 | 27215 | 模型与处理管线框架；需开发 |
| 16 | [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | 24 / 20 / 13 / 8 | 65 | 151110 | 视觉素材；图片不是可编辑组件 |
| 17 | [Open WebUI](https://github.com/open-webui/open-webui) | 25 / 24 / 9 / 6 | 64 | 160938 | 本地与云模型入口；自动交接待测 |
| 18 | [comfyui-mcp](https://github.com/artokun/comfyui-mcp) | 24 / 22 / 10 / 8 | 64 | 1009 | 连接 ComfyUI；需另有模型和客户端 |
| 19 | [Semantic Kernel](https://github.com/microsoft/semantic-kernel) | 24 / 22 / 11 / 6 | 63 | 28874 | 多代理 SDK；后继方向需评估 |
| 20 | [AutoGen Studio](https://github.com/microsoft/autogen) | 25 / 20 / 11 / 2 | 58 | 61996 | 已归档；仅供历史参考 |

### 统一试跑说明

各项目下命令是官方 README 的**安装或启动入口，不是已完成业务试跑**；安装可能下载依赖、容器镜像或模型，且需要对应运行环境。global 安装和 `latest` 可能安装新于下列已查 SHA 的版本；要复现研究版本，应 checkout 该 SHA 并按对应版本源码构建。各平台启动后使用文首同一份虚构样题，配置一个本地模型与一个有凭证的远程模型，建立「需求分析 → 组件规范 → 来源核查 → 人工审核」的图，记录模型、费用、耗时和产物。只有看见指定输出、人工审核可操作并完成 Figma 与授权核对，才能称业务合格；故意模拟超时/退回，比较记录与文件是否保存、是否重复执行后才能称恢复合格。目前全部为**源码或文档可见 / 未试跑**。

## 项目图解与操作入口

### LoopForge — 可观察的人工退回与节点重跑

[固定版本 README](https://github.com/Tencent/LoopForge/blob/d648d89a97225a319d6bc458a2bf252781ef7201/README.md)。README 描述本机或服务器 Docker 沙箱、角色、人工门、节点状态和重跑；各模型在提供商或本地执行取决于具体 CLI/配置。可借鉴「角色交接 + 指定步骤退回 + 节点产物」。保存位置、Figma 接入及错误重试幂等性尚待核实。界面：[仓库展示](https://github.com/Tencent/LoopForge)；机制示意：

`需求 → Main Bot → 角色分工 → 产物 → Human Gate ─通过→ 交付`
`                                  └退回→ 指定节点重跑`

```bash
git clone https://github.com/Tencent/LoopForge.git
cd LoopForge
./start.sh
```

输入统一样题；动作：按 README 配置模型与角色并创建包含人工门的 LOOP；初步通过：节点状态及人工门可见，拒绝后节点产物仍可找到；Figma 文件由用户或授权连接器人工核对。

### Ekko Studio — 桌面多智能体与可视化编排

[固定版本 README](https://github.com/EKKOLearnAI/ekko-studio/blob/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/README.md)。桌面或 Web，后端所在机器运行已安装 agent CLI，README 提到 provider、审批门、会话数据库和流程；本地/远程推理取决于配置。截图：[工作流画布](https://github.com/EKKOLearnAI/ekko-studio/blob/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/docs/screenshots/overview/workflow.png)（官方仓库截图，版本为链接中的固定 SHA；图示为产品展示，非本机试跑）：

![Ekko Studio 官方工作流画布截图](https://raw.githubusercontent.com/EKKOLearnAI/ekko-studio/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/docs/screenshots/overview/workflow.png)

机制示意：

`桌面 Studio → Agent Catalog → 工作流节点 → 审批 → 生成文件`

```bash
npm install -g ekko-studio
ekko-studio-web start
```

Node.js 23+。输入统一样题；动作：配置本地和远程 provider，创建三个不同角色节点；初步通过：节点各自产生可区分的输出并可追踪；跨节点恢复待单独测试。

### Langflow — 可视化多智能体工作流

[固定版本 README](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/README.md)。有 Desktop、Python 和 Docker 方式，README 宣称可视化、多 agent 和模型整合；推理位置依模型提供者而变。可借用节点结构和模型连接，持久化与重试待核实。机制示意：

`需求 → Agent A（规范）→ Agent B（审查）→ 输出组件说明`

```bash
uv pip install langflow -U
uv run langflow run
```

Python 3.11–3.14 与 uv；应先准备独立 Python 虚拟环境。输入统一样题，配置本地和远程模型与两个 agent；通过：界面和两个节点输出可见；切断模型后的恢复须另测。

### Dify — 视觉工作流和可观察性

[固定版本 README](https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/README.md)。Docker Compose 自部署，支持外部和自部署模型以及可视化工作流；实际数据、执行记录位置以部署配置为准。Dify Open Source License 有附加条件，商业化前应核对。[部署指南](https://docs.dify.ai/getting-started/install-self-hosted)。机制示意：

`需求输入 → 规则流程 → 模型节点 → 质量审查 → 输出`

```bash
git clone https://github.com/langgenius/dify.git
cd dify/docker
cp .env.example .env
```

按 README 生成并设置 `DIFY_AGENT_LOCAL_SANDBOX_AUTH_TOKEN`，再执行 `docker compose up -d` 并访问 http://localhost/install。输入统一样题，配置模型和多个节点；通过：测试执行记录及组件规范输出可见；人工退回和持久化须另测。

### n8n — 集成与人工批准

[固定版本 README](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md)。Docker 自部署，README 提到多步骤工作流、人工审批；其许可证并非标准开源 MIT，[Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) 对某些商业模式有约束。机制示意：

`表单 → AI 节点 → 人工审批 → 导出与通知`

```bash
docker volume create n8n_data
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

访问 http://localhost:5678 。输入统一样题，创建节点并配置模型；通过：可见执行记录与审批节点；被拒后产物保留和避免重复需单独验证。

### Cline — 文件修改审阅与模型连接

[固定版本 README](https://github.com/cline/cline/blob/e75f316da78292d15add2865b89eec8503f24b55/README.md)。CLI、IDE 与桌面可用，支持 Ollama、远程 API、人工批准和 checkpoint；可借鉴文件 diff 与可回退；Figma 生成能力必须另外连接并检验。机制示意：

`本地文件 → Cline → 选择模型 → 文件 diff → 人工批准`

```bash
npm i -g cline
cline
```

输入统一样题，在独立工作目录授权其生成组件规范；通过：生成的文件、模型设置与审批记录可见；checkpoint 只说明项目声称可回退，不能推断任意失败都可无重复恢复。

### Flowise — 可视化 agent 画布

[固定版本 README](https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/README.md)。Node.js 或 Docker 自托管；README 提供可视化 AI Agent 开发入口；模型配置、数据存储和错误恢复以实际配置验证。许可证核对根文件和各子模块。机制示意：

`样题 → 画布节点 → 模型与工具 → 规范草案`

```bash
npm install -g flowise
npx flowise start
```

Node.js 20+，访问 http://localhost:3000。输入统一样题并建立工作流，通过：草案及对应节点执行可见；模型路由、人工退回须另测。

### AnythingLLM — 本地优先文档与模型管理

[固定版本 README](https://github.com/Mintplex-Labs/anything-llm/blob/53ac2230e3c7d90cc66c7cb31a61bab70862bda9/README.md)。官方提供桌面应用，README 明示可接入 Ollama 和云模型；默认本地运行不等于启用远程服务时数据仍留在本机。适合样本知识库和规范草拟；多 agent 路由与恢复待核实。机制示意：

`样题/参考文档 → 工作区 → 本地或云模型 → 组件规范`

安装入口：[桌面客户端下载](https://anythingllm.com/download)；官方仓库未在本次核查中提供适合 macOS 的无需额外安装条件的单行启动命令。安装后输入统一样题并切换两种模型；通过：输出及所选提供者可见；文件交接与故障恢复待测。

### ComfyUI — 素材生成与工作流复用

[固定版本 README](https://github.com/Comfy-Org/ComfyUI/blob/6fe8a34635f29664a0e2b12cc135c4426fe24dda/README.md)。本地 Desktop 或云运行，节点工作流支持 JSON 保存、队列和局部重执行；它能制作视觉素材，但图片不等于可编辑 Figma 组件。各模型权利须另查。机制示意：

`提示词 → 图像模型节点 → 图像输出 → 人工筛选 → 外部组件化`

```bash
pip install comfy-cli
comfy install
```

遵循提示配置依赖与硬件；或使用[官方桌面安装](https://www.comfy.org/download)。输入统一样题中的风格描述；通过：能生成图片并保存工作流 JSON。组件状态与可商用性仍须人工处理。

### AutoGen Studio — 多智能体原型，已归档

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

## 前列项目的本机启动预检（2026-12-13）

预检设备为 macOS arm64。以下为**依赖和安装预检，不是项目业务实测通过**，也没有验证任何 Figma 组件交付、跨模型接力或异常恢复。

| 项目 | 本机发现 | 当前结果与下一步 |
|---|---|---|
| LibreChat | 依赖 Docker Compose；本机 Docker daemon 当前不可连接。 | 未启动，不能验证模型、子代理交接或恢复。 |
| LoopForge | Docker CLI 29.5.3；`docker compose` 子命令不可用；单独的 `docker-compose` 是 5.5.1；`docker info` 无法连接当前 Colima socket。 | 未启动；需要按项目文档准备可用的 Docker daemon 和 Docker Compose 插件，再在隔离环境重试。独立 `docker-compose` 存在不代表项目依赖已满足。未启动或更改 daemon。 |
| Ekko Studio | 本机 Node.js v22.12.0、npm 10.9.0；仓库 README 对 npm 安装要求 Node.js 23 及以上。 | 当前 Node 版本低于要求，未安装和启动。可在独立目录准备兼容 Node 或使用官方桌面发行版后再检查，不应把本次预检当作模型或 agent 可用性验证。 |
| Langflow | Python 3.14.7、uv 0.11.13；在 `work/langflow-preflight` 新建隔离虚拟环境，指定 Langflow PyPI 1.14.0 执行依赖 dry-run，解析到 445 个包。 | 实际安装到独立目录时尚未完成；为控制占用按要求手动停止，目录当时约 668 MiB（安装缓存和虚拟环境合计）。没有启动应用；解析成功不保证安装或工作流可运行。该 PyPI 版本不保证与前述 README 固定 SHA 相同。 |

已有本地 Ollama 检测到 `qwen3:4b`；另一次单模型基线运行约 57.38 秒，在 700 token 上限被截断、未达到交付标准。该基线不属于以上三个项目试跑，也不能推断这些项目的效果。当前没有远程模型凭证及接力结果的试跑证据。


## 其他十个候选：官方资料与机制示意

以下项目按用途分组列出，实际排名见上方总表。

### LobeHub：将文档规范和任务委派给不同 agent

证据：[固定 SHA README](https://github.com/lobehub/lobehub/blob/d26e2b6d9dea4cc11107a317eea5d36f6d98ca2a/README.md)；[Agent Team 官方文档](https://lobehub.com/docs/usage/agent/agent-team)。README 的文档索引列出顺序、并行、迭代或辩论式协作、任务状态和本地/云模型服务商。它是可自托管服务，是否外发数据取决于实际 provider 配置。可借鉴将「状态设计、规范撰写、反方审核」分给不同角色，并显示任务状态。自动路由、执行轨迹、重启恢复和 Figma 接口都没有实测。[许可证和商业用途需核对](https://github.com/lobehub/lobehub/blob/d26e2b6d9dea4cc11107a317eea5d36f6d98ca2a/LICENSE)。

机制示意：`需求与素材 → Agent Team（规范 / 审核）→ 任务状态 → 人工确认 → 交付草稿`

启动方式：按固定 README 的 Docker Compose 快速开始，在 Docker 就绪的机器上执行：

```bash
mkdir lobehub && cd lobehub
curl -fsSL https://lobe.li/setup.sh -o setup.sh
# 阅读 setup.sh 后再执行
bash setup.sh -l en
docker compose up -d
```

访问 http://localhost:3210。脚本来源为项目的安装入口，实际执行前应阅读脚本；动态脚本和镜像不固定在上述 SHA。输入统一样题并配置本地和远程 provider；初步通过条件：各角色输出和任务状态可见，模型来源明确；用故障注入另验恢复与重复执行。

### LangGraph：需要自己编程的状态与恢复框架

证据：[固定 SHA README](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md)；[持久执行文档](https://docs.langchain.com/oss/python/langgraph/durable-execution)；[人工中断文档](https://docs.langchain.com/oss/python/langgraph/interrupts)。README 介绍持久执行、状态和人工介入；实际恢复要求正确配置 checkpointer、线程 ID 和副作用处理，不能把这些描述视为任意工作流自动避免重复。框架在哪运行取决于部署，推理位置由所接模型决定；适合实现组件包状态机，而非无需编程的桌面工作台。MIT 见固定版本仓库。

机制示意：`样题 → 规范节点 → checkpoint → 审核节点 → 暂停 / 继续 → 输出文件`

以下为可复制的**无模型最小框架启动检查**，不代表统一样题通过。需要 Python、网络：

```bash
python3 -m venv .venv-langgraph
. .venv-langgraph/bin/activate
pip install -U langgraph
python - <<'PY'
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict):
    task: str
    result: str
builder = StateGraph(S)
def draft(s):
    return {"result": "待设计状态：默认、禁用、焦点；任务：" + s["task"]}
builder.add_node("draft", draft)
builder.add_edge(START, "draft")
builder.add_edge("draft", END)
print(builder.compile().invoke({"task": "游戏音量组件"}))
PY
```

通过条件仅为打印包含音量组件的状态；要完成样题，还需配置模型、人工节点、持久化和 Figma 的可编辑产物，并实际测断点与重复调用。

### CrewAI：以角色、任务和交接编排工作

证据：[固定 SHA README](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md)；[工作流与流程文档](https://docs.crewai.com/en/concepts/processes)。README 讲述 agent 角色、任务及顺序/层级流程；用它把规范设计和质量审核拆成角色可借鉴，但并不直接生成 Figma 组件。Python 需要 >=3.10 且 <3.14；MIT。模型支持、人工审批与持久化以实际配置核对。

机制示意：`样题 → 设计 Agent → 规范 Task → 审核 Agent → 人工验收`

按官方创建脚手架；需安装 uv 且 Python 版本满足要求：

```bash
uv tool install crewai
crewai create crew game_ux_pack
cd game_ux_pack
crewai install
crewai run
```

首次运行可能要求创建或配置模型 API 凭证、拉取依赖；默认示例也并非用户样题。输入统一样题应按照生成目录中的配置与官方说明设置角色和任务。通过条件：能够显示各角色输出、说明调用模型，并人工检查状态与来源清单；失败恢复、远程与本地切换单独验证。

### Open WebUI：本地与远程模型统一入口

证据：[固定 SHA README](https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/README.md)；[agent 接入文档](https://docs.openwebui.com/features/open-terminal/agents)。支持自托管，可连接本地 Ollama 和云端兼容 API，README 提及通过 ACP 接 agent；推理实际位置由所选提供者决定。适合样题单模型基线和模型切换，不能据此推断自动选模型或多 agent 工作流已经实现。当前许可证不是 GitHub 标准 SPDX 识别结果，发行及商业化前需逐条核对 [LICENSE](https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/LICENSE)。

机制示意：`本地浏览器 → Open WebUI → 本地 Ollama / 远程 API → 规范草案`

以下以 Python 3.12、独立目录为例；仍会下载软件依赖，不锁定上述 README 版本：

```bash
python3.12 -m venv .venv-openwebui
. .venv-openwebui/bin/activate
pip install open-webui
DATA_DIR="$PWD/openwebui-data" open-webui serve
```

访问 http://localhost:8080，配置 provider 后输入统一样题；通过条件：显示已选模型与规范草稿。多个 agent 的交接、人工退回、持久化与可编辑 Figma 产物均待另行验证。

### comfyui-mcp：用智能体操作视觉生成图

证据：[固定 SHA README](https://github.com/artokun/comfyui-mcp/blob/f1ed0484a573814207c077b33a83b5660c636583/README.md)。项目以 MCP 控制本地或远程 ComfyUI 工作流，描述支持本地 Ollama 与云模型，前提是另行安装并启动 ComfyUI。可借用素材生成与工作流编排能力；生成的位图不是 Figma 中可编辑的组件。素材、模型权利单独核查，人工节点回退与失败恢复待测。MIT，具体嵌入的模型、节点另审许可证。

机制示意：`组件视觉描述 → MCP 客户端 → ComfyUI 节点图 → 图片 → 人工设计/组件化`

在 Node.js 22.14+（22.x）或 24+ 与 ComfyUI 已安装、服务运行后；本机 Node 22.12 不满足该要求，启动一个监听本机的 MCP 服务：

```bash
npx -y comfyui-mcp@latest --http
```

README 说明默认地址为 http://127.0.0.1:9100/mcp；该命令仅启动接口，还需要兼容 MCP 的客户端连接及独立模型。样题输入风格描述；初步通过：可连接、生成文件并记录模型与许可证；状态组件、跨 agent 与恢复不在该检查内。


## LibreChat

- [固定版本 README](https://github.com/LibreChat-AI/LibreChat/blob/bb784041205eae78eeb96060e8bd9ef45b3cb63a/README.md)；[MIT 许可证](https://github.com/LibreChat-AI/LibreChat/blob/bb784041205eae78eeb96060e8bd9ef45b3cb63a/LICENSE)。
- **机制示意**：`本机浏览器 → LibreChat 服务 → 选 Ollama 或远程 API → Agent / 子 Agent → 规格草稿 → 人工校验`。官方 README 称支持多个本地和远程模型、自定义端点、代理和子代理、OpenTelemetry、可恢复流；不同特性有实验属性，具体版本配置另核实。服务自托管，本地推理由 Ollama 等服务提供；云 API 的数据发送到所选远程供应商。存储位置视数据库、文件存储与配置而定，不能笼统承诺所有内容都留本地。
- **可借鉴**：先让一个 Agent 生成四类组件的 16 个状态规格，再配置第二个 Agent 查状态缺口和无障碍风险。与 Figma 集成和交付仍需单独建立。
- **复现入口**：Docker Desktop 已运行；在空目录执行：

```bash
git clone https://github.com/LibreChat-AI/LibreChat.git
cd LibreChat
cp .env.example .env
docker compose up -d
```

访问 `http://localhost:3080`，建立账户并按[官方本机指南](https://www.librechat.ai/docs/quick_start/local_setup)配置模型，输入统一样题。**通过条件**：界面可返回四组件 × 四状态，并能导出文字；随后单独在设计工具实现与验收。**未验证**：模型自动选择、子代理实际交接、超时后无重复恢复、Figma 生成。

## OpenHands Agent Canvas

- [固定版本 README](https://github.com/OpenHands/OpenHands/blob/720355c9b4bab9f5b9ffad5f133d886819f193c8/README.md)；[MIT 许可证](https://github.com/OpenHands/OpenHands/blob/720355c9b4bab9f5b9ffad5f133d886819f193c8/LICENSE)。
- **机制示意**：`浏览器控制台 → 选择本地 / 容器 / 远程 Agent 后端 → 代码代理写规格或原型 → 检查 / 人工审核`。官方 README 将其定位为自托管开发者控制台，支持多个 agent backend 和自动化；运行方式决定代理访问权限、文件位置和远程模型数据去向。
- **可借鉴**：让代码代理生成可编辑 SVG 或前端组件原型及测试清单，人工检查四种状态；这不等同于直接生成原生 Figma 组件。
- **复现入口**：在**专门用于试验的隔离工作区**运行官方容器示例；请先把 shell 变量设置为你愿意让代理读写的空目录，Docker 必需：

```bash
mkdir -p "$PWD/openhands-demo"
PROJECTS_PATH="$PWD/openhands-demo"
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.54.0
```

访问 `http://localhost:8000/canvas`，配置有权限使用的模型并输入统一样题。**通过条件**：独立工作区出现草稿和状态检查记录。**未验证**：本地/云代理交接、超时恢复、真实设计工具导入与重复执行去重。官方特别提醒无沙箱运行会授予主机文件访问权限。


## Agent Zero

- [固定版本 README](https://github.com/agent0ai/agent-zero/blob/a6e41ca5330af21371f15fc62798f09f0393eedb/README.md)；[MIT 许可证](https://github.com/agent0ai/agent-zero/blob/a6e41ca5330af21371f15fc62798f09f0393eedb/LICENSE)。
- **机制示意**：`浏览器 → Agent Zero 容器 → 文件 / 浏览器 / 模型 → 规格草稿 → 人工验收`。官方说明可使用本地模型服务器或远程供应商；容器数据卷保存工作区，所选远程模型依然接收输入。README 展示代理的计算机操作及协作思路；未据此断言具体任务交接、模型路由或恢复成功。
- **可借鉴**：在隔离工作区，让代理把样题拆成状态表和验收清单；可编辑的设计文件还需连接实际设计工具和人工检查。
- **复现入口**：安装并启动 Docker 后执行；镜像为浮动标签，未锁定：

```bash
docker run -d -p 127.0.0.1:5080:80 -v a0_usr:/a0/usr agent0ai/agent-zero
```

访问 `http://localhost:5080`，按界面配置授权的模型，输入统一样题。**通过条件**：返回并保存 4 类组件、各 4 状态的规格。**待验证**：多代理交接、断点恢复、Figma 原生文件和实际费用。代理可执行计算机操作，需限制工作区及外部连接权限。

## Haystack

- [固定版本 README](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/README.md)；[Apache 2.0 许可证](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/LICENSE)。
- **机制示意**：`Python 输入 → 条件路由 / 检索 → 模型生成 → 检验组件 → 人工审阅`。官方 README 说明支持管线、工具、agent、云端及本地模型；本体为 Python 框架，不是完整桌面客户端。自带匿名组件使用遥测，可依照[官方说明](https://docs.haystack.deepset.ai/docs/telemetry)设置；推理数据位置取决于所选端点。
- **可借鉴**：把输入、状态检查和质量报告做成可复用管线，但须自己实现设计软件连接和保存恢复逻辑。
- **复现入口**：在新目录新建虚拟环境并安装；以下仅验证框架的**无模型管线**，不能证明 AI 设计能力：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install haystack-ai
python -c 'from haystack import Pipeline; print(Pipeline())'
```

**通过条件**：命令能打印空管线。要验证统一样题，还需按官方文档接入有权使用的模型、实现生成节点，实际检查 16 状态与可编辑交付物。**未验证**：本地/远程模型混合、多代理交接、超时恢复、Figma 集成。

## Semantic Kernel

- [固定版本 README](https://github.com/microsoft/semantic-kernel/blob/6a592c298bfb1d6ea46e9ad485bc53ac874c83b8/README.md)；[MIT 许可证](https://github.com/microsoft/semantic-kernel/blob/6a592c298bfb1d6ea46e9ad485bc53ac874c83b8/LICENSE)。官方首页提示后继为 Microsoft Agent Framework，实际选型应优先评估迁移方向和维护政策。
- **机制示意**：`Python/.NET 程序 → 模型连接器 → 代理与插件 → 状态规格 → 人工验收`。README 称支持本地 Ollama 和远程模型、多代理及 MCP；它是开发 SDK，需另建界面、任务状态和文件持久化。
- **可借鉴**：把授权检查和状态覆盖检查包装为可复用插件；外部连接器、密钥、模型与存储由开发者配置。
- **复现入口**：在新目录虚拟环境中运行以下无凭证导入检查；安装包版本浮动：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install semantic-kernel
python -c 'import semantic_kernel; print("Semantic Kernel 导入成功")'
```

**通过条件**：输出导入成功。要运行统一样题，仍需配置受支持模型及代理脚本，并实际检查四类组件 16 状态。**未验证**：多代理交接、失败恢复、Figma 交付和可视化客户端。
