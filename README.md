# Kids English Adventure (React + Tailwind)

一个适合 5 岁儿童的英语启蒙互动小游戏，包含两关：

1. **听单词选图片**：播放英文发音，点击正确图片。
2. **字母配对单词**：A/B/C/D 与 apple/ball/cat/dog 配对。

## 特性

- React + Tailwind CSS
- 大按钮、低文字量、柔和配色，适合平板点击
- 答对后星星奖励 + 鼓励音效 + 动画
- 无广告、无需登录、不收集儿童个人信息
- 模块化结构，方便后续扩展关卡

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址（默认通常是 `http://localhost:5173`）。

## 构建生产版本

```bash
npm run build
npm run preview
```

## 项目结构

```text
src/
  components/
    LevelOne.jsx      # 第一关
    LevelTwo.jsx      # 第二关
    StarCounter.jsx   # 星星计数与奖励展示
  data/
    gameData.js       # 关卡数据（可扩展）
  App.jsx             # 关卡流程与奖励逻辑
  main.jsx            # 入口文件
  index.css           # Tailwind 与全局样式
```

## 扩展建议

- 在 `src/data/gameData.js` 新增更多词汇和图片资源。
- 新建 `src/components/LevelThree.jsx`，在 `App.jsx` 增加关卡切换逻辑。
- 将 emoji 替换为更精美的卡通图片素材。
