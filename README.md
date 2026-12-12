# modeling-skill

v0.3.0 — 可执行 Skill 初版：从零构造、局部修改、重拓扑、只读诊断、动画准备。47条经验、45个候选模式及独立研究保留；不是完整自动建模引擎。

## 安装与调用
在目标 Codex 工程根目录执行（新安装，不覆盖已有目录）：
```
git clone https://github.com/juemin4-source/modeling-skill.git .agents/skills/modeling-skill
```
使用 `$modeling-skill`，例如“按参考图建立角色素体，先做低模比例和截面，再检查实际几何”。已有安装可在该仓库内 git pull；先确认本地改动。其他支持 Agent Skills 的客户端将整个目录放在其技能发现路径。安装需要客户端本地操作，本项目未在用户客户端验证加载。

[Skill 入口](SKILL.md) · [工作模式](references/workflows.md) · [工具](references/tooling.md) · [研究索引](references/research-index.md)

本地未发布补充：[F02 宽发束截面](references/hair-clumps.md) · [F03–F04 发束分叉和软感](references/hair-branching.md)。仅为局部实验，不代表整头或动画验收。

[F05 风格化角色实操](references/stylized-face.md)：例如“内眼角看着不对，保持眼型，先区分眼影、睑线和虹膜遮挡，再按正面与斜面对照修复”。

```
node scripts/mesh_check.js --selftest
node scripts/mesh_check.js mesh.json
```
内置16例核心检查在JS运行环境通过，Node CLI与Blender导出未实测；真实资产和完整自动建模未验证。研究资料、模式候选、生产验收分开管理。公开仓库不包含用户私有模型与日志。上游开源项目仍只是研究参考，未引入其生产代码。
