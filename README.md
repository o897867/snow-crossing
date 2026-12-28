# 雪渡 · 街巷来信

一款可以离线游玩的第一人称旅行游戏。从雪中的小樽运河出发，到京都东山的巷子里散步。

## 从源码游玩

安装 Node.js 后，在仓库根目录运行以下命令。构建只使用 Node.js 自带模块。

```sh
cd src
node build.cjs
```

用桌面版 Chrome 或 Edge 打开 `outputs/雪渡-小樽漫游.html`。输出目录位于仓库根目录，游戏所需资源已嵌入 HTML。

更多操作和路线见[本版游玩指南](docs/guide.md)。

## 版本记录

| Git 标签 | 版本 | 主要内容 |
| --- | --- | --- |
| `early/february` | 二月的日本 | 建立十六日旅程、三维场景和单文件构建 |
| `early/wind-chimes` | 风铃篇 | 加入旅人动作、镜头过渡和互动探索 |
| `early/otaru` | 小樽漫游 | 开放运河街区、商铺、用餐与路人互动 |
| `early/two-cities` | 小樽与京都 | 加入京都、海湾、天气和双城漫游 |
| `early/letters` | 街巷来信 | 扩建港区和东山并加入摄影与街巷来信 |

各阶段根据留存的源码包依次导入，提交时间为导入时间。`early/*` 对应早期篇章。每个标签均可独立构建，切换版本后请重新构建。同名的 HTML 会被覆盖。

本版构建产物的 SHA-256 为 `a9ebf089346b162fecd82fa4faaed210d7efaadedfd7f130b982bd0067208809`。

## 目录

- [src](src) 包含游戏源码、美术资源和构建脚本。Three.js 的许可见 [three.license](src/three.license)。
- [docs](docs) 保存本版游玩指南。
- `outputs/` 存放本地构建产物，`work/` 存放本地工作文件。两者均不纳入版本管理。
