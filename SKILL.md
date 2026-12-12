---
name: modeling-skill
description: Plan, construct, inspect, and revise polygonal 3D models in Blender or equivalent tools, especially subdivision surfaces, character topology, edge flow, and editable game assets. Use for modeling, retopology, reference analysis, mesh diagnosis, and review.
---
# 建模专业经验 Skill

目标：以专业造型和生产判断指导几何构造，而不是追求表面完成度或单一拓扑指标。根据任务选择必要参考，不要机械地执行全部规则。

## 执行流程
1. 明确目标资产、风格、参考、使用距离、动画需求、交付格式和现有约束；未知条件标记为假设。
2. 先建立低复杂度体块、截面和剪影。用同尺度正交视图及斜视检查；整体不成立时不进入细节。已有模型先保护正确部分、接口、点序、权重与形态键。
3. 根据造型、曲率、变形需求规划部件、主要边流及密度过渡。不要为全四边面、均匀点距或减少极点而牺牲形体。
4. 选择最低合理复杂度的构造方式；在交付允许时保留非破坏性结构。局部特征不应无故改变主体控制网格。
5. 检查实际几何与视觉结果：底模线框、细分后灰模、必要的高反差反射、多视图；涉及动画则增加变形测试。未执行的检查不能标记为通过。
6. 先定位错误类别（形体、连接关系、点位、细分/法线、装配或变形），再局部修改。对比前后结果；若退化则撤回或重做。

## 已有高模 / 扫描 / AI 生模的重拓扑
保留源网格、材质及 UV；先声明静态或变形用途、目标三角面预算及需要保护的特征，再决定自动重网格、人工语义布线或混合方法。自动结果须检查边流、边界和形体误差；重建 UV 后按需要从源网格烘焙纹理，检查投射、接缝与目标引擎。不要把全四边面或低面数当作交付通过。见 S24 / T042。

## 按需查阅
- [principles.md](references/principles.md)：E001–E039 通用经验及适用条件。
- [topology-patterns.md](references/topology-patterns.md)：减线、边流转向、曲线转角、封口、分支连接、开孔、面板支撑、倒角、变宽过渡、凹凸转角、局部斜面切割、多边形到圆形过渡、重复单元、菱形滚花、独立贴附网格、渐隐凸脊、周期曲面映射及特征约束重拓扑模式、边界条件与验证要求。
- [diagnostics.md](references/diagnostics.md)：症状到原因的诊断路径。
- [field-notes.md](references/field-notes.md)：角色建模实践案例；不是普适人体规范。
- [sources.md](references/sources.md)：已读来源、验证状态与维护记录。

## 知识使用纪律
来源经验不是无条件命令；实践记录不是独立复验；研究假设不能作为已验证结论。优先保持形体、参考约束和下游可用性。实际测试与来源意见冲突时记录冲突，不静默覆盖。不得虚构截图、测量或测试结果。
