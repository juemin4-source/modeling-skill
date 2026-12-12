---
name: modeling-skill
description: Construct, modify, retopologize, diagnose and validate editable polygonal 3D models, especially game characters, stylized anatomy, hard-surface assets, subdivision meshes, edge flow, and rig-ready geometry. Use for actual mesh modeling, topology planning, local repairs, model review, reference-based proportions, stylized facial UV layout, eyelash and eye makeup shading, geometry vs. texture diagnosis and deformation preparation in Blender or equivalent tools.
---
# 专业多边形建模

用实际建模与验证推进任务，不止提供教程。优先实现目标形体、功能与交付约束；拓扑是手段。使用当前环境已有的 Blender、MCP、脚本或其他建模工具，不假设工具存在。未执行的操作和测试不得报告为完成。

## 任务路由（只加载所需内容）

先选择当前任务模式，可切换；小修改不必写全套任务书。执行步骤见 [workflows.md](references/workflows.md)，按需查询 [knowledge-map.md](references/knowledge-map.md)。

| 模式 | 首选参考 |
|---|---|
| 从零构造、参考比例、部件 | [workflows.md](references/workflows.md) 的 BUILD；[principles.md](references/principles.md)；角色另读 [field-notes.md](references/field-notes.md) |
| 局部修改与修复 | MODIFY；[diagnostics.md](references/diagnostics.md)；对应局部模式 |
| 重拓扑 | RETOPO；[topology-patterns.md](references/topology-patterns.md) T042 及必要边流模式 |
| 只读诊断 | REVIEW；[diagnostics.md](references/diagnostics.md)；运行基础检查器 |
| 动画准备 | DEFORM；[principles.md](references/principles.md) E040–E047；[field-notes.md](references/field-notes.md) |

风格化角色遇到脸颊起伏、五官偏位、脸部 UV、眼妆或睫毛问题时，按 [F05 分层诊断与试色](references/stylized-face.md) 选择对照。先分清几何、贴图与光影；只调妆面或线条时不要顺带重塑眼型。

发束专题按需读：[F02 宽发束截面](references/hair-clumps.md)；[F03–F04 连体分叉、细分缩尖与软感诊断](references/hair-branching.md)。

构造遇到减线、极点、孔、分支、封口、支撑等问题时，按 knowledge-map 的任务索引只读 [topology-patterns.md](references/topology-patterns.md) 中相应编号。T001–T045 是知识候选和实验，不是已验收生成器。研究文档仅在明确需要推导、扩展算法或解释限制时加载，参见 [research-index.md](references/research-index.md)。

## 每次实际工作的最小循环

1. 确定目标、参考、风格、用途、范围、不可修改项与交付阶段。先检查当前工程、工具能力、对象和真实数据。未知项记为假设；若不影响安全和成果，直接推进。只读评审不修改原件。
2. 建模从形体开始：先比例、剪影、体块、截面和部件关系；已有模型先定位症状与原因，保护正确区域、原始资产、点序、权重、形态键、UV、材质和接口。需要破坏性变更时另建候选副本。
3. 先规划跨区主线与共享接口，再填补局部；按实际曲率、剪影、动作和编辑需要分配面数。尽量使用可解释的构造、共享顶点和有序边界。不要为四边面率、均匀密度、固定环数或少极点牺牲造型。不能兼容的边界先重新规划，不暗中改接口。
4. 实际执行建模/修改；保存可恢复候选，不覆盖用户原始资产。每轮只改变必要区域。优先用已有工具，必要时编写可复跑脚本；观察结果再调整，不只是叙述计划。
5. 实际验收：基础控制网的几何、线框、多角度灰模；需要时细分、三角化、贴合、装配、UV、目标引擎、实际姿态。先硬约束后质量偏好。报告未测项；不以全四边面、单一分数或截图代替验收。失败定位是形体、连接、点位、求值还是约束问题，再选择修复。
6. 交付当前文件/对象、实际改动、可定位的证据、剩余风险与未验证项。多阶段任务用 [assets/modeling-brief.md](assets/modeling-brief.md) 保存简明状态，恢复工作先读该项目状态，不要求简单任务填表。

## 可执行工具

路径以本 Skill 根目录为准。Node.js 可用时：
- `node scripts/mesh_check.js --selftest`：基础检查器自检。
- `node scripts/mesh_check.js mesh.json`：只读 JSON 网格检查；格式为 vertices（有限三维坐标）、faces（有序零基整数索引）、可选 edges。标准输出 JSON；错误退出码 1，输入/读取错误退出码 2。报告基本通过不等于生产通过。
- Blender 环境可使用 `blender -b work.blend --python-exit-code 1 --python scripts/export_blender_mesh.py -- --object Body --output mesh.json --stage base`，换成实际路径及对象名称。evaluated 阶段使用 --stage evaluated；不得把两个阶段的点号混用。导出脚本尚未在 Blender 验收；先在工作副本试用，或用现有可靠接口导出同格式。
- Node 或 Blender 不存在时，使用已有可信检查工具；没有实际网格就明确仅能视觉或理论评审。不得伪造数据。

检查器只覆盖严格索引、基本连接、面绕序、顶点链接、零长度边、Newell 零面积、边界、组件、价数等。开口、多个部件和非四边面需要依据意图判断，不默认修复。全局自交、形体误差、真正的细分、变形及属性未覆盖。详细范围见 [tooling.md](references/tooling.md)。

## 不可跳过的专业判断

人体语义不等于固定拓扑：先看实际形体和动作，再决定闭环、开放弧、贯通带或无需独立线。极点避开实际高风险区域而非机械禁用；边界接口必须按真实有序索引核对。静态通过不等于动画就绪。重拓扑与从零造型区分；不要把贴合旧表面当作所有任务的目标。将可测事实、条件风险、意图待确认和缺失证据分开。所有参考结论保留适用条件与验证级别。
