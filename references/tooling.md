# 基础工具与输入输出
mesh_check.js 无第三方依赖，使用 Node.js。--selftest 运行内置合成用例；单个 JSON 路径读入数据。坐标必须是有限三维数值，索引为非负整数；面至少3个互异索引，边可选。输出 status、errors、risks、info、metrics 和 not_checked。status basic_checks_pass 仅表示本检查范围；findings_require_review 表示明确结构/几何异常需结合意图处理；invalid_input 表示无法继续。错误退出1，输入/读入错误2。重复面按循环及反向等价比较；相同点集不同绕序另报风险。面面积为 Newell 向量的模（非实际三角化面积）；零值可由退化或自交抵消。极小相对面积阈值仅提示风险。边界数量按实际边图；闭环按所有边界点度数2判定；Euler 使用有面顶点与面边，不包含孤立线。面组件按共享边计。局部检查不覆盖全局嵌入、全壳朝向、同位置非相邻点、属性或变形。
export_blender_mesh.py 是只读导出候选，base 使用源控制网世界坐标，evaluated 使用依赖图求值网格；保留导出时阶段内索引。没有导出UV、权重、材质或修改器契约。脚本未在Blender环境执行验证。禁止将导出的JSON当完整资产备份。
本轮内置16用例在独立JS运行环境执行通过；同一核心函数写入脚本。未运行Node CLI入口、Blender及真实资产。旧研究脚本不属于默认执行路径。
