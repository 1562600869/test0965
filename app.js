const CELL_SIZE = 50;
const BOARD_SIZE = 9;
const CANVAS_SIZE = CELL_SIZE * BOARD_SIZE;

const easyPuzzles = [
    {
        puzzle: [
            [5,3,0,0,7,0,0,0,0],
            [6,0,0,1,9,5,0,0,0],
            [0,9,8,0,0,0,0,6,0],
            [8,0,0,0,6,0,0,0,3],
            [4,0,0,8,0,3,0,0,1],
            [7,0,0,0,2,0,0,0,6],
            [0,6,0,0,0,0,2,8,0],
            [0,0,0,4,1,9,0,0,5],
            [0,0,0,0,8,0,0,7,9]
        ],
        solution: [
            [5,3,4,6,7,8,9,1,2],
            [6,7,2,1,9,5,3,4,8],
            [1,9,8,3,4,2,5,6,7],
            [8,5,9,7,6,1,4,2,3],
            [4,2,6,8,5,3,7,9,1],
            [7,1,3,9,2,4,8,5,6],
            [9,6,1,5,3,7,2,8,4],
            [2,8,7,4,1,9,6,3,5],
            [3,4,5,2,8,6,1,7,9]
        ]
    },
    {
        puzzle: [
            [0,0,0,2,6,0,7,0,1],
            [6,8,0,0,7,0,0,9,0],
            [1,9,0,0,0,4,5,0,0],
            [8,2,0,1,0,0,0,4,0],
            [0,0,4,6,0,2,9,0,0],
            [0,5,0,0,0,3,0,2,8],
            [0,0,9,3,0,0,0,7,4],
            [0,4,0,0,5,0,0,3,6],
            [7,0,3,0,1,8,0,0,0]
        ],
        solution: [
            [4,3,5,2,6,9,7,8,1],
            [6,8,2,5,7,1,4,9,3],
            [1,9,7,8,3,4,5,6,2],
            [8,2,6,1,9,5,3,4,7],
            [3,7,4,6,8,2,9,1,5],
            [9,5,1,7,4,3,6,2,8],
            [5,1,9,3,2,6,8,7,4],
            [2,4,8,9,5,7,1,3,6],
            [7,6,3,4,1,8,2,5,9]
        ]
    },
    {
        puzzle: [
            [0,2,0,6,0,8,0,0,0],
            [5,8,0,0,0,9,7,0,0],
            [0,0,0,0,4,0,0,0,0],
            [3,7,0,0,0,0,5,0,0],
            [6,0,0,0,0,0,0,0,4],
            [0,0,8,0,0,0,0,1,3],
            [0,0,0,0,2,0,0,0,0],
            [0,0,9,8,0,0,0,3,6],
            [0,0,0,3,0,6,0,9,0]
        ],
        solution: [
            [1,2,3,6,7,8,9,4,5],
            [5,8,4,2,3,9,7,6,1],
            [9,6,7,1,4,5,3,2,8],
            [3,7,2,4,6,1,5,8,9],
            [6,9,1,5,8,3,2,7,4],
            [4,5,8,7,9,2,6,1,3],
            [8,3,6,9,2,4,1,5,7],
            [2,1,9,8,5,7,4,3,6],
            [7,4,5,3,1,6,8,9,2]
        ]
    },
    {
        puzzle: [
            [1,0,0,4,8,9,0,0,6],
            [7,3,0,0,0,0,0,4,0],
            [0,0,0,0,0,1,2,9,5],
            [0,0,7,1,2,0,6,0,0],
            [5,0,0,7,0,3,0,0,8],
            [0,0,6,0,9,5,7,0,0],
            [9,1,4,6,0,0,0,0,0],
            [0,2,0,0,0,0,0,3,7],
            [8,0,0,5,1,2,0,0,4]
        ],
        solution: [
            [1,5,2,4,8,9,3,7,6],
            [7,3,9,2,5,6,8,4,1],
            [4,6,8,3,7,1,2,9,5],
            [3,8,7,1,2,4,6,5,9],
            [5,9,1,7,6,3,4,2,8],
            [2,4,6,8,9,5,7,1,3],
            [9,1,4,6,3,7,5,8,2],
            [6,2,5,9,4,8,1,3,7],
            [8,7,3,5,1,2,9,6,4]
        ]
    },
    {
        puzzle: [
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,3,0,8,5],
            [0,0,1,0,2,0,0,0,0],
            [0,0,0,5,0,7,0,0,0],
            [0,0,4,0,0,0,1,0,0],
            [0,9,0,0,0,0,0,0,0],
            [5,0,0,0,0,0,0,7,3],
            [0,0,2,0,1,0,0,0,0],
            [0,0,0,0,4,0,0,0,9]
        ],
        solution: [
            [9,8,7,6,5,4,3,2,1],
            [2,4,6,1,7,3,9,8,5],
            [3,5,1,9,2,8,7,4,6],
            [1,2,8,5,3,7,6,9,4],
            [6,3,4,8,9,2,1,5,7],
            [7,9,5,4,6,1,8,3,2],
            [5,1,9,2,8,6,4,7,3],
            [4,7,2,3,1,9,5,6,8],
            [8,6,3,7,4,5,2,1,9]
        ]
    }
];

const hardPuzzles = [
    {
        puzzle: [
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,3,0,8,5],
            [0,0,1,0,2,0,0,0,0],
            [0,0,0,5,0,7,0,0,0],
            [0,0,4,0,0,0,1,0,0],
            [0,9,0,0,0,0,0,0,0],
            [5,0,0,0,0,0,0,7,3],
            [0,0,2,0,1,0,0,0,0],
            [0,0,0,0,4,0,0,0,9]
        ],
        solution: [
            [9,8,7,6,5,4,3,2,1],
            [2,4,6,1,7,3,9,8,5],
            [3,5,1,9,2,8,7,4,6],
            [1,2,8,5,3,7,6,9,4],
            [6,3,4,8,9,2,1,5,7],
            [7,9,5,4,6,1,8,3,2],
            [5,1,9,2,8,6,4,7,3],
            [4,7,2,3,1,9,5,6,8],
            [8,6,3,7,4,5,2,1,9]
        ]
    },
    {
        puzzle: [
            [0,0,5,3,0,0,0,0,0],
            [8,0,0,0,0,0,0,2,0],
            [0,7,0,0,1,0,5,0,0],
            [4,0,0,0,0,5,3,0,0],
            [0,1,0,0,7,0,0,0,6],
            [0,0,3,2,0,0,0,8,0],
            [0,6,0,5,0,0,0,0,9],
            [0,0,4,0,0,0,0,3,0],
            [0,0,0,0,0,9,7,0,0]
        ],
        solution: [
            [1,4,5,3,2,7,6,9,8],
            [8,3,9,6,5,4,1,2,7],
            [6,7,2,9,1,8,5,4,3],
            [4,9,6,1,8,5,3,7,2],
            [2,1,8,4,7,3,9,5,6],
            [7,5,3,2,9,6,4,8,1],
            [3,6,7,5,4,2,8,1,9],
            [9,8,4,7,6,1,2,3,5],
            [5,2,1,8,3,9,7,6,4]
        ]
    },
    {
        puzzle: [
            [0,0,0,0,0,0,0,1,2],
            [0,0,0,0,3,5,0,0,0],
            [0,0,2,6,0,0,0,7,0],
            [7,0,0,0,0,0,3,0,0],
            [0,0,0,4,0,0,8,0,0],
            [1,0,0,0,0,0,0,0,0],
            [0,0,0,1,2,0,0,0,0],
            [0,8,0,0,0,0,0,4,0],
            [0,5,0,0,0,0,6,0,0]
        ],
        solution: [
            [6,7,3,8,9,4,5,1,2],
            [9,1,8,2,3,5,4,6,7],
            [5,4,2,6,7,1,9,8,3],
            [7,6,9,5,8,2,3,4,1],
            [2,3,5,4,1,6,8,7,9],
            [1,8,4,7,9,3,2,5,6],
            [4,9,6,3,2,7,1,8,5],
            [8,2,1,9,5,6,7,4,3],
            [3,5,7,1,4,8,6,2,9]
        ]
    },
    {
        puzzle: [
            [0,0,0,7,0,0,0,0,0],
            [1,0,0,0,0,0,0,0,0],
            [0,0,0,4,3,0,2,0,0],
            [0,0,0,0,0,0,0,0,6],
            [0,0,0,5,0,9,0,0,0],
            [0,0,0,0,0,0,4,1,0],
            [0,0,0,0,8,0,0,0,0],
            [0,0,2,0,0,0,0,5,0],
            [0,4,0,0,0,0,3,0,0]
        ],
        solution: [
            [2,9,6,7,1,5,8,4,3],
            [1,3,7,8,2,4,9,6,5],
            [8,5,4,9,6,3,2,7,1],
            [4,2,9,1,7,8,5,3,6],
            [6,8,1,5,4,9,7,3,2],
            [5,7,3,2,9,6,4,1,8],
            [3,6,5,4,8,2,1,9,7],
            [9,1,2,6,3,7,8,5,4],
            [7,4,8,9,5,1,3,2,6]
        ]
    },
    {
        puzzle: [
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,1,0,0,0,0,0,0],
            [0,0,0,0,0,0,2,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0]
        ],
        solution: [
            [1,2,3,4,5,6,7,8,9],
            [4,5,6,7,8,9,1,2,3],
            [7,8,9,1,2,3,4,5,6],
            [2,1,4,3,6,5,8,9,7],
            [3,6,5,8,9,7,2,1,4],
            [8,9,7,2,1,4,3,6,5],
            [5,3,1,6,4,2,9,7,8],
            [6,4,2,9,7,8,5,3,1],
            [9,7,8,5,3,1,6,4,2]
        ]
    }
];

const gameState = {
    currentBoard: [],
    originalBoard: [],
    solution: [],
    selectedCell: null,
    timer: 0,
    timerInterval: null,
    hintsRemaining: 3,
    isComplete: false,
    hintCells: new Set()
};

const canvas = document.getElementById('sudokuBoard');
const ctx = canvas.getContext('2d');
const difficultySelect = document.getElementById('difficulty');
const newGameBtn = document.getElementById('newGame');
const hintBtn = document.getElementById('hint');
const clearBtn = document.getElementById('clear');
const hintsCountSpan = document.getElementById('hintsCount');
const timerSpan = document.getElementById('timer');
const messageDiv = document.getElementById('message');

function deepCopy(board) {
    return board.map(row => [...row]);
}

function initGame(difficulty) {
    const puzzles = difficulty === 'easy' ? easyPuzzles : hardPuzzles;
    const randomIndex = Math.floor(Math.random() * puzzles.length);
    const puzzle = puzzles[randomIndex];
    
    gameState.currentBoard = deepCopy(puzzle.puzzle);
    gameState.originalBoard = deepCopy(puzzle.puzzle);
    gameState.solution = deepCopy(puzzle.solution);
    gameState.selectedCell = null;
    gameState.hintsRemaining = 3;
    gameState.isComplete = false;
    gameState.hintCells = new Set();
    
    hintsCountSpan.textContent = gameState.hintsRemaining;
    hintBtn.disabled = false;
    messageDiv.textContent = '';
    messageDiv.className = 'message';
    
    resetTimer();
    startTimer();
    drawBoard();
}

function drawBoard() {
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    const conflicts = getAllConflicts();
    
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const x = col * CELL_SIZE;
            const y = row * CELL_SIZE;
            
            const isSelected = gameState.selectedCell && 
                              gameState.selectedCell.row === row && 
                              gameState.selectedCell.col === col;
            
            const cellKey = `${row},${col}`;
            const isConflict = conflicts.has(cellKey);
            const isHint = gameState.hintCells.has(cellKey);
            
            if (isSelected) {
                ctx.fillStyle = '#4a90d9';
                ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
            } else if (isConflict) {
                ctx.fillStyle = 'rgba(231, 76, 60, 0.3)';
                ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
            }
            
            const value = gameState.currentBoard[row][col];
            if (value !== 0) {
                ctx.font = 'bold 28px monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                if (gameState.originalBoard[row][col] !== 0) {
                    ctx.fillStyle = '#1e3a5f';
                } else if (isHint) {
                    ctx.fillStyle = '#27ae60';
                } else if (isConflict) {
                    ctx.fillStyle = '#e74c3c';
                } else {
                    ctx.fillStyle = '#2c3e50';
                }
                
                ctx.fillText(
                    value.toString(),
                    x + CELL_SIZE / 2,
                    y + CELL_SIZE / 2
                );
            }
        }
    }
    
    drawGrid();
}

function drawGrid() {
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= BOARD_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
        ctx.stroke();
    }
    
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 3;
    
    for (let i = 0; i <= BOARD_SIZE; i += 3) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
        ctx.stroke();
    }
}

function getAllConflicts() {
    const conflicts = new Set();
    
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const value = gameState.currentBoard[row][col];
            if (value !== 0) {
                const cellConflicts = getConflictingCells(row, col, value);
                if (cellConflicts.length > 0) {
                    conflicts.add(`${row},${col}`);
                    cellConflicts.forEach(c => conflicts.add(`${c.row},${c.col}`));
                }
            }
        }
    }
    
    return conflicts;
}

function getConflictingCells(row, col, num) {
    const conflicts = [];
    
    for (let c = 0; c < BOARD_SIZE; c++) {
        if (c !== col && gameState.currentBoard[row][c] === num) {
            conflicts.push({ row, col: c });
        }
    }
    
    for (let r = 0; r < BOARD_SIZE; r++) {
        if (r !== row && gameState.currentBoard[r][col] === num) {
            conflicts.push({ row: r, col });
        }
    }
    
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
            if ((r !== row || c !== col) && gameState.currentBoard[r][c] === num) {
                conflicts.push({ row: r, col: c });
            }
        }
    }
    
    return conflicts;
}

function handleCellClick(event) {
    if (gameState.isComplete) return;
    
    const rect = canvas.getBoundingClientRect();
    const cssWidth = rect.width;
    const cssHeight = rect.height;
    const logicalWidth = canvas.width;
    const logicalHeight = canvas.height;
    
    const cssX = event.clientX - rect.left;
    const cssY = event.clientY - rect.top;
    const logicalX = cssX * (logicalWidth / cssWidth);
    const logicalY = cssY * (logicalHeight / cssHeight);
    
    const col = Math.floor(logicalX / CELL_SIZE);
    const row = Math.floor(logicalY / CELL_SIZE);
    
    if (row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE) {
        gameState.selectedCell = { row, col };
        drawBoard();
    }
}

function handleKeyInput(event) {
    if (!gameState.selectedCell || gameState.isComplete) return;
    
    const { row, col } = gameState.selectedCell;
    
    if (gameState.originalBoard[row][col] !== 0) {
        return;
    }
    
    const key = event.key;
    
    if (key >= '1' && key <= '9') {
        const num = parseInt(key);
        gameState.currentBoard[row][col] = num;
        gameState.hintCells.delete(`${row},${col}`);
        drawBoard();
        checkCompletion();
    } else if (key === 'Delete' || key === 'Backspace') {
        gameState.currentBoard[row][col] = 0;
        gameState.hintCells.delete(`${row},${col}`);
        drawBoard();
    } else if (key === 'ArrowUp' && row > 0) {
        gameState.selectedCell = { row: row - 1, col };
        drawBoard();
    } else if (key === 'ArrowDown' && row < BOARD_SIZE - 1) {
        gameState.selectedCell = { row: row + 1, col };
        drawBoard();
    } else if (key === 'ArrowLeft' && col > 0) {
        gameState.selectedCell = { row, col: col - 1 };
        drawBoard();
    } else if (key === 'ArrowRight' && col < BOARD_SIZE - 1) {
        gameState.selectedCell = { row, col: col + 1 };
        drawBoard();
    }
}

function useHint() {
    if (gameState.hintsRemaining <= 0 || gameState.isComplete) return;
    
    const emptyCells = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (gameState.currentBoard[row][col] === 0) {
                emptyCells.push({ row, col });
            }
        }
    }
    
    if (emptyCells.length === 0) {
        showMessage('没有空格需要提示了！', 'info');
        return;
    }
    
    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const { row, col } = randomCell;
    
    gameState.currentBoard[row][col] = gameState.solution[row][col];
    gameState.hintCells.add(`${row},${col}`);
    gameState.hintsRemaining--;
    hintsCountSpan.textContent = gameState.hintsRemaining;
    
    if (gameState.hintsRemaining <= 0) {
        hintBtn.disabled = true;
    }
    
    drawBoard();
    checkCompletion();
}

function clearBoard() {
    if (gameState.isComplete) return;
    
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (gameState.originalBoard[row][col] === 0) {
                gameState.currentBoard[row][col] = 0;
            }
        }
    }
    
    gameState.hintCells.clear();
    
    drawBoard();
    showMessage('已清空用户输入', 'info');
}

function checkCompletion() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (gameState.currentBoard[row][col] === 0) {
                return false;
            }
        }
    }
    
    const conflicts = getAllConflicts();
    if (conflicts.size > 0) {
        return false;
    }
    
    gameState.isComplete = true;
    stopTimer();
    
    const time = formatTime(gameState.timer);
    showMessage(`🎉 恭喜完成！用时: ${time}`, 'success');
    
    return true;
}

function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timer++;
        timerSpan.textContent = formatTime(gameState.timer);
    }, 1000);
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    gameState.timer = 0;
    timerSpan.textContent = '00:00';
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}

canvas.addEventListener('click', handleCellClick);
document.addEventListener('keydown', handleKeyInput);
newGameBtn.addEventListener('click', () => initGame(difficultySelect.value));
hintBtn.addEventListener('click', useHint);
clearBtn.addEventListener('click', clearBoard);
difficultySelect.addEventListener('change', () => initGame(difficultySelect.value));

initGame('easy');
