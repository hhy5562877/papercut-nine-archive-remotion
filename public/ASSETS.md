# 素材来源

本仓库没有任何外部图像、视频或音频素材。

- 软木板纹理、图钉、便签、信封、柱状图、拍立得、人像线描与口播插画：全部由仓库内 React／SVG 代码逐帧生成，无外部图片依赖。软木板颗粒是 SVG `<pattern>` 里的伪随机小圆点，种子固定，可复现。
- 字体 `heiti-subset.woff2`：系统 Noto Sans SC 变体字体的字符子集，由 `scripts/make-font.py` 扫描源码用字后裁剪生成。上游为 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC)，上游字体元数据标注 © 2014-2021 Adobe，SIL Open Font License 1.1，许可随附于 `OFL.txt`。
- 参考视频本身不进入仓库；音轨：原参考视频没有音轨，成片静音。

需要扩充汉字时，重新运行 `python scripts/make-font.py` 即可从系统字体重新裁剪；若系统没有 Noto Sans SC，可修改脚本里的 `FONT_SRC` 指向任意同族字体。请保留字体许可。
