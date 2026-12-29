# ShuyanVerse · 舒颜宇宙

[打开小游戏大厅](https://shuyanverse.github.io/)

九款单人网页小游戏，支持手机、鼠标和键盘。收藏、最近玩过、最高分和音效偏好只保存在当前浏览器的本地存储里。无需注册，也不需要安装客户端。

| 直接游玩 | 玩法 |
| --- | --- |
| [洪武 · 从布衣到帝王](https://shuyanverse.github.io/#play/hongwu) | 亲自战斗或指挥四将，从濠州起兵到应天登基。支持[独立游玩](https://shuyanverse.github.io/games/hongwu/)和导入、导出战役存档。 |
| [星际喵航员](https://shuyanverse.github.io/#play/flight) | 拖动飞船或按方向键移动，避开陨石并收集星星。 |
| [花园小径](https://shuyanverse.github.io/#play/bloom) | 旋转地块，让水流到花朵。 |
| [月兔蹦蹦跳](https://shuyanverse.github.io/#play/hop) | 左右移动，在云朵间攀升。 |
| [深海翻翻乐](https://shuyanverse.github.io/#play/reef) | 记住动物的位置，翻出六对伙伴。 |
| [云朵叠叠高](https://shuyanverse.github.io/#play/stack) | 轻点或按空格放下小屋，尽量对准中心。 |
| [星糖消消乐](https://shuyanverse.github.io/#play/candy) | 点掉成片的同色糖果，在 18 步内挑战高分。 |
| [星图一笔画](https://shuyanverse.github.io/#play/stars) | 依次点亮星星，每条线只走一次。 |
| [萤火森林](https://shuyanverse.github.io/#play/glow) | 在 25 秒内找到发光的萤火虫，连续命中可加分。 |

## 本地运行

使用 HTTP 服务加载 ES 模块。无需安装前端依赖或构建工具。

```sh
python3 -m http.server 4087 --bind 127.0.0.1
```

浏览器打开 [本地预览](http://127.0.0.1:4087/)。在大厅按 `/` 可搜索，游戏中按 Esc 或点关闭按钮可以退出。《洪武》在战斗中按 Esc 暂停，在标题页按 Esc 或点大厅左上角的关闭按钮退出。

## 添加游戏

1. 在 `games/` 下创建独立的 `id.js`，导出 `mount(root, api)`。将 UI 挂载到 root，返回清理函数，在退出时移除监听器、定时器与动画帧。
2. `api.best` 提供本机最高分，`api.score(整数)` 记录更高分数，`api.sound('tap' | 'good' | 'win' | 'fail')` 播放短音效。
3. 将对应 WebP 封面放入 `assets/id.webp`，建议比例 1.6:1。在 `app.js` 顶部的 `catalog` 添加标识、名称、分类、建议时长、介绍及搜索关键词。
4. 在桌面和触屏尺寸下验证后，推送到 `main`。GitHub Pages 从该分支根目录部署，`.nojekyll` 保留原始静态文件。

## 资源

大厅插画由 AI 生成，游戏内的图形由 Canvas、SVG 和 CSS 绘制。英文标识使用 Nunito，字体许可见 [SIL Open Font License](assets/nunito-LICENSE.txt)。
