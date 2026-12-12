# 角色服装建模研究队列（2026-12-12）

本轮为资料筛选与初步归纳，不是新增正式 E/T 编号；不改默认 Skill 规则。重点是风格化游戏角色的可编辑服装构造，同时比较真实裁片、手工多边形、雕刻和模拟。尚未观看完整付费课程、精读下列论文、执行上游代码或进行 Blender 验证。

## 优先来源
| 编号 | 来源 | 本轮查阅范围 / 下一步 |
|---|---|---|
| G01 | [Blender Studio: Stylized Character Workflow](https://studio.blender.org/training/stylized-character-workflow/) | 课程目录与部分课程页；优先服装基网、拉伸/压缩、褶皱、衬衫裤子重拓扑；部分内容需订阅，Snow Outfit Retopology 直播有免费入口 |
| G02 | [Reallusion CC Clothing Modeling Guidelines](https://wiki.reallusion.com/Content_Dev:CC_Clothing_Modeling_Guidelines) | 阅读高低模、密度、层间间隙、肩线、变形、翻边相关段落；平台约束不视为通用规则 |
| G03 | [80 Level: Game Character Production: Industry Standards](https://80.lv/articles/game-character-production-industry-standards) | 已查阅服装生产、动态与静态褶皱、低模及UV段落；深入研究服装动作与烘焙 |
| G04 | [Émilie Boisvert: Marvelous Designer to Maya: Retopology](https://emilie_boisvert.artstation.com/blog/RDKR/marvelous-designer-to-maya-part-1-retopology-domo-arigato-auto-retopo) | 二维裁片和三维网格映射思路；进一步核查 UV 对应、缝合、重采样 |
| G05 | [Genies Wearable Modeling](https://docs.genies.com/docs/sdk-unity/3dcreations/wearables/modeling/) | 单层壳体、局部厚度、可见性、关节采样；双面着色依赖平台 |
| G06 | [GarmentCode](https://igl.ethz.ch/projects/garmentcode/) / [代码](https://github.com/maria-korosteleva/GarmentCode) | SIGGRAPH Asia 2023 项目摘要；组件化参数裁片、缝合接口与人体尺寸，论文与代码未深入 |
| G07 | [Computational Pattern Making from 3D Garment Models](https://igl.ethz.ch/projects/computational-patternmaking/) | SIGGRAPH 2022 项目摘要；反向裁片分割、织物各向异性、缝合、省道、多姿态 |
| G08 | [GarmentCodeData](https://igl.ethz.ch/projects/GarmentCodeData/) | 数据集项目摘要；11.5万条样本，裁片与三维服装对应；数据/许可未验证 |
| G09 | [FreeSewing](https://freesewing.eu/) | 开源参数纸样生成项目首页；研究真实版型尺寸、缝口对应，代码未读 |
| G10 | [Manuel Sitompul: Stylized Character in 3D](https://80.lv/articles/001agt-004adk-sculpting-texturing-a-fierce-character-in-3d) | 读服装雕刻和重拓扑段落；案例选择手工雕刻衣物、模拟裙子，非所有角色的最佳实践 |
| G11 | [University of Fashion: Pattern Making](https://www.universityoffashion.com/disciplines/pattern-making/) | 课程目录，基础衣身、袖、裙、裤、领口版型；未观看付费内容 |
| G12 | [Marvelous Designer Retopology](https://support.marvelousdesigner.com/hc/en-us/articles/47358214227353-Retopology-ver-12-Above) | 官方功能说明，二维裁片上的三/四边面布线 |

## 待验证的技术分类
1. 贴身壳体：从身体区域抽取/重建；外偏移与局部松量，真实开口、关节间隙。不能把宽松服装当膨胀的人体。
2. 截面扫掠：袖管、袖口、裤腿、靴筒等；有序截面、方向、轮廓、连接接口。袖山/袖窿和裤裆是分支问题，不只是圆管。
3. 裁片与缝合：衣身前后片、袖山、领座、裙片、省道、抽褶；二维裁片、缝合对应、三维静止形态与网格分开。真实缝口可有吃势或抽褶，不机械要求纸样等长；离散焊接仍需相容采样。
4. 规则褶：百褶裙、风琴褶、荷叶边、抽褶；区分折线几何、布料剩余长度、弯曲半径、纹样与材质方向；参数化构造与模拟互补。
5. 自由褶：锚点、重力、拉伸、压缩、扭转决定主折；先大轮廓，再次级褶。静态永久褶与运动褶分开，避免重复烘焙与模拟。
6. 厚度：单层、开口局部翻边、完整双层、局部实体裁片按可见性和碰撞选择；模拟网与渲染网可分离。偏移厚度须检查局部交叉，不默认焊死全部开口。
7. 层间装配：内衣、外套、裙摆、腰带、领、装饰分层；基准姿态和动作验证穿插、材质、UV、换装兼容性。
8. 生产拓扑：保形与变形优先于均匀四边面；紧身区域可借人体拓扑，宽松区服从服装自身边流。面数/厚度/三角面限制按交付平台及用途制定。

## 实验优先级
C01 衣身、袖窿和袖山连接；C02 领口与立领/翻领的截面与厚度；C03 百褶裙：材料长度、褶数、褶深与腰口/裙摆；C04 手工管状袖的弯折、压缩褶；C05 裁片重拓扑往返与缝合索引；C06 多层服装动画穿插验收。以上 C 仅为本队列临时试件编号，未实现，不与正式 T 编号混淆。
