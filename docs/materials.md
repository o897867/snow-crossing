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

## 天空

`vault0` 至 `vault3` 依次来自 [Kloppenheim 06](https://polyhaven.com/a/kloppenheim_06_puresky)、[Kloofendal 38d Partly Cloudy](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky)、[Belfast Sunset](https://polyhaven.com/a/belfast_sunset_puresky)、[Kloofendal Overcast](https://polyhaven.com/a/kloofendal_overcast_puresky)。作者为 Greg Zaal，前三幅另有 Jarod Guest，第三幅另有 Dimitrios Savva。使用各自 2K HDR 的上半球，编码前按对数平均亮度曝光并压缩高光。游戏会根据阳光方向、时辰、雨量混合。
