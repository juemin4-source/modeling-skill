# 八个外部项目技术审查（2026-12-13）

## 范围与证据
本轮为八仓库关键文件的选择性静态源码/文档审查，不是全仓逐行审计或独立运行复现。读取了仓库树、README（此前检索）、下列具体函数与案例报告；未执行 Blender、未下载或目视检查实际案例渲染和模型、未重看原始视频。树 SHA 为本轮读取目录的快照标识（文件按默认分支读取，未逐文件锁定 blob）；复现时应锁定实际提交。上游许可须逐项核查，当前只存独立归纳与链接，不复制上游实现、测试、图片或原文；未改变 SKILL 默认规则、未新增正式 E/T/F 编号。GPL 插件优先独立调用，其他项目也需确认具体版本许可。

## A01 多视图角色制作
[STAR-FALL-00/multiview-character-studio](https://github.com/STAR-FALL-00/multiview-character-studio) · main tree ccb9ab0ee05681a861b4a0136f3c62b45af316a5
读 scripts/fit_views.py, check_surfaces.py, build_sections.py, references/modeling.md。
- 地标二维观测与相机先验联合拟合（弱透视、soft_l1）；第一相机固定，候选相机至少四个观测，视线叉积阈值 .20；不够视差的地标跳过。不是完整透视/姿态拟合，也不能证明深度正确。多个相机参数与点同时自由存在可辨识性限制。借鉴相机、姿态、源图证据分离，按部件保留未参与拟合的验收视角。
- 生产案例自述：44 个标记、五张截图，后发误读成帽带之外的长发，补图纠正；斜下远眼、指蹼与编发分别固定机位修正。未获案例完整工程。三股编发以 sin(t)、-sin(2t)、相差120°及邻向截面压缩表达；弧长采样和旋转标架有价值。emit 的端盖是 n-gon，并非严格全四边面。
- GLB 独立读回，位置量化 1e-7m 合并接缝顶点；按组 clear/join 进行 BVH 表面相交及双向顶点距离采样。无相交不能排除包含，join 只代表组相交，不代表拓扑接合；量化后结构不等于原控制网。将意图改为明确对象对/区域/相交或接合/必要覆盖及测试阶段。

## A02 NOEMA
[overwrite249-art/noema-blender-character](https://github.com/overwrite249-art/noema-blender-character) · main tree 08890a49c33b36a1030c03d5fca2ce1577c71fd0
读 noema_lib.py 的截面/投射等部分、build_hair.py 主要构造、build_outfit.py 衣身/袖/裙等、audit.py、audit_report.json。
- 超椭圆与前后不同截面半径，单调三次插值控制主轮廓；服装褶皱局部渐入/渐出；宽松衣身、袖口、袖管分件。所谓刀褶实为角向锯齿径向变化，不证明真实回折布料。以原画轮廓约束参数，避免直接照搬数值。
- 发帽与发束结合头壳射线；切向与邻近表面法向定截面方向；分别对多个碰撞物做近点推出，排除描边壳。宽度收零仍生成截面环，存在退化风险；法向近点推移不能保证无穿插。loft 端部可用三角扇，顶点UV共享方式须查周期接缝。二维装饰可沿定向射线投到主体，但未命中、跨面与过度偏移需处理。
- 自带报告：96发束，229场景对象；躯干6912样本0违规；手臂11668样本0违规；armhole 1290入臂衣身顶点中150未被袖管包含。clear 仅检查邻近表面且未命中不计；worst_mm=1000可能是初始哨兵值。地面clear传入空solids，必然无命中，不能算测试成功；另有实际最低点报告0.01mm。最近法向符号不等于可靠包含；左右对称比较部分仅检查排序后的x。仅为作者自述静态报告，非完整模型质量。
- 适合借鉴截面造型与可重建源文件；不是原画还原基准或现成动画人体。

## A03 游戏资产阶段验收
[majidmanzarpour/blender-game-skills](https://github.com/majidmanzarpour/blender-game-skills) · main tree f5a1a73aad4a75911185df76dcafd60b1a506c6d
读 skills/blender-image-to-3d/SKILL.md 前段、scripts/world_gate.py、validate.py 与 roundtrip.py 主要实现、evals/evals.json。
- 同机位渲染、游戏实际像素尺寸、形体阶段验收、推断项记录。world_gate 固定每像素世界尺度、中心轴、地面行；与包围盒归一化比较互补，避免尺度/位移被消除。清洁参考遮罩、相机可靠性和分部件评估必要。其 band_width 只取单行最左/右像素跨度，不能判断内部镂空或左右分布。默认 IoU .85/.90、比例5%/2%不是普适美术规则；world_gate 只输出指标不自动判门槛。
- validate 区分控制网与求值三角面，检查权重、碰撞代理等；某些明确结构问题是 WARN，交付约束需自定义。roundtrip 记录导入资源、尺寸、骨骼和动作，仍需清单对照。evals 四组是题目和预期输出，不是实测结果。可借鉴分阶段报告和可重建源脚本，但不能覆盖手工修改的对象。

## A04 可定位美术反馈
[HSqure/blender-visual-codex-plugin](https://github.com/HSqure/blender-visual-codex-plugin) · main tree 1b943caa42e76c077589e208a8493bc4dee1eb49
读 capture.py 的几何采集/GPU通道、context.py、review.py、TESTING.md。
- 求值网格+物体ID+深度+线框；标注区域列出可见对象，中心像素反投影世界坐标（背景返回空）；快照哈希版本过期则拒绝导出当前批注，读取历史批注时校验 current。
- 这是对象级可见表面定位，不是精确面/顶点选取或语义识别。16bit深度及有限像素分辨率；未选中、被遮挡的表面不可据此验证。作者报告Windows/Blender5.2.5 16项隔离测试通过，未独立运行。使用本机回环上游脚本接口；先试工作副本，不暴露端口，不共享访问令牌。
- 建议新增反馈记录：版本、相机、对象、屏幕区域、可选世界位置、原画目标、冻结项、复验图；优先直接安装评估而非重新造界面。

## A05 服装补片
[h9p/SketchQuad](https://github.com/h9p/SketchQuad) · main tree 3e805a34a55e971b2596e46777a5302abccd7dd8
读 sketch_quad/core.py、solid.py、garment.py 前半、tests/run_test.py 后段。
- Panel 拆四边、对边均匀采样、Coons 插值、射线/近点投射、内部松弛；Tube 对环搜索方向与循环位移，按相对中心差最小配对。可选非贴体程度。自动配对不保证语义锚点正确；凹补片、分支、孔及非四边域需另法。
- solid.separate 先将衣物顶点推出，再以人体顶点法向反向探测衣物面；有限40轮、0.04m深度、忽略无命中或法向不符，不能证明全域无穿插。body_data 缓存以控制网坐标和世界变换为键，未覆盖所有求值变化（姿态/修改器）；接入时复查。单位从包围盒猜测而非明确声明；smooth 可细分，重建覆盖手工修改。测试源码有GUI模拟、独立调用core.make生成袖管；未运行。
- 适合贴体粗模/简单管状服装。优先研究 GPL-3.0-or-later 独立插件调用及接口、间隙与符号化轮廓，不强迫宽松服装贴身。

## A06 视频知识提炼
[hmzprnmgl-dev/blender-retopology-skill](https://github.com/hmzprnmgl-dev/blender-retopology-skill) · main tree 348f2e8744e0d42e31de108ba42dec07979e580d
读 blender-retopology/SKILL.md 首尾/标题索引、references/lotto-14-video.md 首尾/标题索引，未逐段精读全部十四篇。
- 知识卡：何时用、可见症状、数据定位、原因、修复、何时不用、验收、视频时间戳和证据等级。区分原视频验证/画面/口述/推断。作为二级线索，不能把作者观察提升为我们实测。
- 待复现：冻结guide mesh；先独立做复杂细节试件，反推整体基础密度；不同周向密度导致细分不对称收缩；插边跟随原曲率；高反射压力检查；饰件先建一个再沿曲线阵列。优先回看 J Hill w9 及 Mario Elementza w14、PzThree w1 原始视频。

## A07 通用工具执行与验收
[EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) · main tree ab56338e2c785a959d99fbaf31424e3dbae301fd
读 skills/blender-core/scripts/run_in_blender.py 的入口和退出逻辑、blender-asset-qa/scripts/qa_check.py 后半、blender-clothing/SKILL.md 与 scripts/garment.py 后半、blender-hair-grooming/SKILL.md、blender-interchange-qa/SKILL.md 与 scripts/check_export.py 后半、tests/test_clothing.py。
- runner 发现已安装工具与参数、分离 ok/pass、进程出错/缺结构化结果/拒绝通过分别处理。资产检查跳过必要项时 pass=false。可优先复用通用工具而非另写。
- 服装权重迁移、Surface Deform 生成对应形态键、绑定及多帧抽样检查。测试源码含人体胖形态不联动时故意穿插、补对应key后恢复；无Armature服装弯曲穿插；多帧检查恢复原时间。射线未命中被排除，零覆盖失败但部分覆盖仍需显式目标区域；局部单位/缩放、层间碰撞、未采样帧另验。不要以隐藏人体代替原始碰撞诊断。
- 交付读回对比尺寸、求值三角面、材质/UV/皮肤/形态键/动作存在性。可按帧比较双向最近顶点或固定初始对应；同点集仍可能掩盖对应错误，固定对应也不能替代引擎实际测试。毛发工具偏原生曲线/卡片，不默认套用实体动漫发束。
- 独立测试未运行，不把工具套件规模当效果证据。

## A08 二次元美术诊断
[icesixgod/awesome-astra-blender-characters](https://github.com/icesixgod/awesome-astra-blender-characters) · master tree 2b54222f8d39db7ba7ae7444d6fec985be7ad5b1
读 skills/blender-character-workflow/SKILL.md、references/production-workflow.md 及 static-illustration-finish.md 主要段落。仓库树仅分发工具、文档与分发测试，无角色工程/渲染/训练模型。
- 原图、用户批准参考、补绘、人工推断分级。默认九视图生成是其流程而非必需；我们按歧义选择补图，不能当作测量真值。
- 固定相机/灯光逐层隔离：灰模与彩色、发根/支撑面/细丝、眼面/虹膜/镜片；修形后附件重投最终求值表面；左右边界按对应截面配对，不盲用各自归一弧长；整个UV面内取样检查（不是顶点全在颜色域就通过）；透明度不能补物理缺口；保留已采用基线、否决试验、待验证方案。
- 对接 F02–F05 和 concept-art-fidelity；源为文字经验，无独立实测，按症状使用，不直接设为强制九视图或固定阈值。

## 综合候选：可执行优先级
P0 原画还原：证据分层；机位/姿态/尺度固定；地标视差不足显式unknown；保留验收视角；整体轮廓+关键部件、色块、负空间独立比较；不可用全局IoU代替风格。
P0 诊断：明确观测对象和阶段，实际测到的样本数、目标覆盖、跳过项；零样本/空对象对/未命中不允许声称通过；对失败有负案例；分离结构、几何、着色、设计、交付。
P0 美术反馈：固定版本、对象定位、同机位前后比较；先试 Blender Visual；局部修改保护有效部分及属性。
P1 构造：发束/服装截面多样性，按目标截面配对，周期闭口与UV接缝；贴体补片可试SketchQuad，夸张部件保留独立体积；用Noema作为实现参照而非审美标准。
P1 动画/交付：先评估EL4CTEO的服装绑定/形态键/pose及interchange QA，补自己的负例；依用途使用，不要求所有静态任务执行全流程。
P1 读图训练：以真实原画—成品—反馈作对照，结合Anime CG Lab符号解读、F系列实战；同一原画、工具、预算，比较无Skill/有Skill/外部Skill；保留未见案例，记录人工干预。尚未验证Skill增益。
P2 视频原始证据：从A06按题目回看，验证后更新正式知识。
下一步优先挑A01相机校准与A08美术诊断做真实角色试验，再按缺口选工具；不同时安装八套Skill，避免互相冲突。 
