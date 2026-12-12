# modeling-skill

持续积累的 AI 建模专业经验 Skill。当前 v0.2.1，已研究 Topology Guides 全部二十七篇根目录文章（按本项目阅读顺序），另已开始 S28 四边面补片论文研究；含 47 条经验、45 个候选拓扑模式及角色建模实践摘要。尚未执行 Blender 对照测试。

## 阶段审查
[知识地图与调用契约](references/knowledge-map.md) · [第一阶段审查及验证队列](references/phase-1-audit.md)。本版本是知识架构审查，不是已验证的生产模板库或诊断器。可用 `python scripts/audit_indices.py` 检查遗留 JSON 索引（不代表网格合法性）。

[拓扑模式扩展研究队列](references/topology-expansion.md)：补片、极点编辑、组合布局及新资料入口；不计入已登记的 T 编号。

## 使用
将整个 `modeling-skill` 目录放入目标 Codex 项目的 `.agents/skills/` 目录（或安装到当前 Codex 支持的个人 Skill 目录），按需调用 `$modeling-skill`。实际加载方式以当前客户端为准。

## 人类学习
本仓库也可作为建模入门的原理参考；按 sources.md 的阅读顺序结合图解、候选模板与实际练习学习。它不是完整的软件操作课程。

## 维护
按 references/sources.md 的约定，每篇资料或实践单独提交。公开仓库仅保存独立归纳、来源链接与去标识化的技术经验；不保存第三方原始图片、原始项目资产或私有完整日志。
