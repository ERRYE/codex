# 基于平面图的 3D 渲染全景图生成方案

> 目标：将你提供的住宅平面图转化为「客餐厅视角」的 3D 写实全景渲染图（2:1 equirectangular，适配720云/VR看房/全景播放器）。

## 1) 场景理解（从图纸抽取）
- 核心公共区：右上为休闲会客区（LIVING ROOM），中部为餐厅（DINING HALL），右下为厨房（KITCHEN），中下为玄关与电梯间。
- 左侧为两间次卧与书房，北侧有洗手区/晾衣区与收纳。
- 空间关系偏「大开间公区 + 多功能收纳」，动线由玄关进入后通往客餐厅与厨房。

## 2) 推荐渲染风格
- 风格：现代极简 + 温润木质 + 微水泥墙面。
- 主色：暖白（墙顶）+ 浅灰（地面）+ 原木（柜体/局部）+ 少量黑钛金（灯具线条）。
- 光照：日景写实，主光来自客厅与厨房外窗，色温 4800K～5600K。
- 质感：PBR 真实材质，轻度 AO，低噪点，软阴影。

## 3) 一键生成提示词（可直接用于 AI 渲染）

### 中文 Prompt（主提示词）
根据给定住宅平面图，生成一张室内 3D 写实全景图（equirectangular 2:1，8K）。镜头位于客餐厅交界靠近玄关位置，视线高度 1.55m，水平视角 360°。空间布局严格遵循图纸：右上为休闲会客区（L 型沙发、圆形茶几、地毯、双边几），中部为餐厅（椭圆餐桌，4 把餐椅），右下为厨房（L 型台面、冰箱与蒸烤箱高柜），中下可见玄关与电梯间入口，左侧过渡到书房与次卧走道。整体为现代极简风：暖白墙顶、浅灰地面、原木柜体、黑色线性灯，局部隐藏灯带。白天自然采光充足，阴影柔和，材质真实（木纹、布艺、石材、金属），空间整洁、无杂物、建筑比例准确、透视正确、真实可落地。输出超清、低噪点、室内建筑可视化效果图。

### English Prompt（兼容多数图像模型）
Create a photorealistic 3D indoor panoramic render from the provided apartment floor plan, equirectangular 2:1, 8K resolution. Camera position: at the transition between foyer and living-dining area, eye height 1.55m, full 360-degree horizontal capture. Respect the plan layout: top-right living lounge with L-shaped sofa, round coffee table, rug, side tables; center dining area with oval table and four chairs; bottom-right kitchen with L-shaped countertop, built-in refrigerator and steam-oven tall unit; foyer and elevator lobby visible near bottom center; left side transitions toward study room and secondary bedrooms corridor. Style: modern minimalist, warm white walls and ceiling, light gray flooring, natural oak cabinetry, black linear lighting, subtle cove lights. Daylight interior, soft shadows, physically based materials (wood grain, fabric, stone, metal), clean staging, accurate architectural proportions and perspective, realistic interior archviz quality, ultra-detailed, low noise.

### Negative Prompt（反向词）
畸变透视、鱼眼变形过度、墙体错位、房间关系错误、家具比例失真、漂浮家具、过曝、噪点、卡通风、低清晰度、重复纹理、水印、文字乱码、额外门窗、结构穿模。

## 4) 推荐参数（Stable Diffusion / ComfyUI 方向）
- 宽高比：2:1（例如 8192×4096，或先 4096×2048 后超分）
- Sampler：DPM++ 2M Karras
- Steps：30～45
- CFG：5～7
- Hires / Upscale：1.5～2.0（ESRGAN/4x-UltraSharp）
- ControlNet：
  - Lineart / SoftEdge（输入平面图，权重 0.6～0.85）
  - Depth（可选，权重 0.3～0.5）
- 多轮策略：
  1) 先出结构正确草图；
  2) 锁定构图后二次精修材质与灯光；
  3) 最后超分与降噪。

## 5) 镜头机位建议（全景最稳方案）
- 机位 A（首选）：玄关进入客餐厅的中间点（你图中“玄关”偏上方），能同时覆盖客厅、餐厅、厨房，是最完整的营销视角。
- 机位 B：客厅沙发侧，突出会客区氛围。
- 机位 C：餐桌侧，强调客餐厨一体化动线。

## 6) 如果你要我继续细化
可继续输出：
1. **三套风格版本**（奶油风 / 现代轻奢 / 原木日式）；
2. **可直接粘贴 Midjourney 的参数化版本**；
3. **按你家层高与材质品牌做施工级效果图提示词**。
