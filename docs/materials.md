# 离线材质与来源

游戏使用 [Poly Haven 的 CC0 材质](https://polyhaven.com/license)。以下条目按纹理数组的顺序排列。场景、角色和灯光由本项目的代码构造。

| 原始材质 | 作者 |
|---|---|
| [snow_01](https://polyhaven.com/a/snow_01) | Rob Tuytel |
| [snow_02](https://polyhaven.com/a/snow_02) | Rob Tuytel |
| [japanese_cedar_planks](https://polyhaven.com/a/japanese_cedar_planks) | Charlotte Baglioni, Rico Cilliers |
| [weathered_brown_planks](https://polyhaven.com/a/weathered_brown_planks) | Dimitrios Savva, Rico Cilliers |
| [worn_rock_natural_01](https://polyhaven.com/a/worn_rock_natural_01) | Rob Tuytel, Dimitrios Savva |
| [sandstone_cracks](https://polyhaven.com/a/sandstone_cracks) | Rob Tuytel |
| [white_plaster_rough_01](https://polyhaven.com/a/white_plaster_rough_01) | Rob Tuytel |
| [sakura_bark](https://polyhaven.com/a/sakura_bark) | Charlotte Baglioni |
| [japanese_cedar_bark](https://polyhaven.com/a/japanese_cedar_bark) | Charlotte Baglioni |
| [japanese_stone_wall](https://polyhaven.com/a/japanese_stone_wall) | Rico Cilliers, Charlotte Baglioni, Dario Barresi |
| [poly_wool_herringbone](https://polyhaven.com/a/poly_wool_herringbone) | colormass, Rico Cilliers |
| [pavement_03](https://polyhaven.com/a/pavement_03) | Dario Barresi, Charlotte Baglioni |

`src/minerals` 下的 JPEG 用于传输数值。每张图的上部 768 × 768 保存移除均值后的 OpenGL 切线空间法线 XY 分量和漫反射亮度差，下部按行存放 384 × 384 的粗糙度。制作时从 1K 原图重采样，法线和亮度分别以 1.24、2.05 倍幅度编码到中灰附近。亮度按 RGB 权重 0.27、0.64、0.09 求和。着色时还原起伏，保留游戏内每块石头、每根木料自身的底色。游戏运行和源码构建都无需联网。
