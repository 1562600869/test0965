## 1. 架构设计

```mermaid
graph TD
    A["index.html"] --> B["HTML结构"]
    A --> C["引入CSS"]
    A --> D["引入JS"]
    
    E["style.css"] --> F["页面样式"]
    E --> G["按钮样式"]
    E --> H["状态显示样式"]
    
    I["app.js"] --> J["SudokuBoard (Canvas绘制)"]
    I --> K["GameLogic (游戏逻辑)"]
    I --> L["Timer (计时器)"]
    I --> M["PuzzleData (题目数据)"]
    I --> N["UIController (UI控制)"]
    
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style E fill:#9f9,stroke:#333,stroke-width:2px
    style I fill:#99f,stroke:#333,stroke-width:2px
```

## 2. 技术描述
- **前端技术**：纯原生 HTML5 + CSS3 + JavaScript (ES6+)
- **Canvas API**：用于绘制9×9数独格子和数字
- **无外部依赖**：不使用任何第三方库，纯原生实现
- **文件结构**：至少3个文件（HTML、CSS、JS分离）

## 3. 文件结构

| 文件路径 | 用途 |
|-------|---------|
| `/index.html` | 主页面结构，包含Canvas元素和控制按钮 |
| `/style.css` | 页面样式、布局、按钮样式 |
| `/app.js` | 核心逻辑：Canvas绘制、游戏逻辑、计时器、题目数据 |

## 4. 核心数据结构

### 4.1 数独题目数据结构
```javascript
// 简单难度题目 (5个)
const easyPuzzles = [
  {
    puzzle: [
      [5,3,0,0,7,0,0,0,0],
      [6,0,0,1,9,5,0,0,0],
      // ...
    ],
    solution: [
      [5,3,4,6,7,8,9,1,2],
      [6,7,2,1,9,5,3,4,8],
      // ...
    ]
  }
];

// 困难难度题目 (5个)
const hardPuzzles = [
  // ...
];
```

### 4.2 游戏状态
```javascript
const gameState = {
  currentBoard: [],      // 当前棋盘状态
  solution: [],          // 正确答案
  selectedCell: null,    // 选中的格子 {row, col}
  timer: 0,              // 计时器(秒)
  timerInterval: null,   // 计时器interval
  hintsRemaining: 3,     // 剩余提示次数
  isComplete: false      // 是否完成
};
```

## 5. 核心函数定义

| 函数名 | 功能描述 |
|--------|----------|
| `initGame(difficulty)` | 初始化游戏，加载对应难度的题目 |
| `drawBoard()` | 使用Canvas绘制数独棋盘和数字 |
| `handleCellClick(event)` | 处理格子点击事件 |
| `handleKeyInput(key)` | 处理键盘数字输入 |
| `checkConflicts(row, col, num)` | 检查同行/同列/同宫格是否有冲突 |
| `getConflictingCells(row, col, num)` | 获取冲突的格子列表 |
| `useHint()` | 使用提示，显示一个正确答案 |
| `clearBoard()` | 清空用户输入 |
| `checkCompletion()` | 检查是否完成（填满且无冲突） |
| `startTimer()` | 开始计时 |
| `stopTimer()` | 停止计时 |
| `formatTime(seconds)` | 格式化时间显示 |

## 6. Canvas绘制说明

### 6.1 棋盘绘制
- 绘制9×9网格，每个格子大小为 50px
- 使用粗线（3px）分隔3×3宫格
- 使用细线（1px）绘制普通格子边界
- 选中格子高亮显示（浅蓝色背景）
- 冲突格子高亮显示（红色背景）
- 原始题目数字使用深蓝色粗体
- 用户输入数字使用黑色普通字体

### 6.2 坐标计算
- Canvas尺寸：450px × 450px (9格 × 50px)
- 格子左上角坐标：`(col * 50, row * 50)`
- 数字居中绘制，字体大小 28px
