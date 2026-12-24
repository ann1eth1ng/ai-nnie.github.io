# AI-nnie · 3D 个人经历地图

当前版本使用 Blender 制作原创 3D 群岛地图、小车、道路、关卡节点和漂浮云朵，导出 GLB 后由 Three.js 在网页里加载。网页保留可点击的 3D 关卡、车辆移动、HTML 经历卡片和黑色缩放转场。

## 本地预览

可以使用 Python 启动本地静态服务器：

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。如果在 VS Code 中打开本目录，也可通过 Live Server 扩展预览。

## Blender 文件

- `assets/ai_nnie_map.blend` 是可继续编辑的 Blender 源场景。
- `assets/ai_nnie_map.glb` 是网页加载的 3D 地图资产。
- `assets/map-hero.png` 是 Blender 渲染图。
- `work/build_ai_nnie_blender.py` 是生成场景、动画和导出文件的脚本。

## 更新个人经历

编辑 `app.js` 顶部的 `experiences` 数组，替换关卡标题、年份、摘要、详细内容与标签。现有四关是临时占位内容，不代表 Annie 的真实经历。

## 参考与原创内容

地图采用俯视卡通岛屿、路线、小车、关卡卡片等关卡选择体验。模型、地图布局、文字、图标和界面组件为 AI-nnie 网站原创设计，没有复制游戏的角色、Logo 或原始资源。
