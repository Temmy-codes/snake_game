import { useEffect, useState } from "react";
import Board from "./components/Board";
import Score from "./components/Score";
import "./App.css";

const CELL_SIZE = 20;
const BOARD_SIZE = 20;

export default function App() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState("RIGHT");
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(200); // default speed (medium)

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowUp" && direction !== "DOWN") setDirection("UP");
      if (e.key === "ArrowDown" && direction !== "UP") setDirection("DOWN");
      if (e.key === "ArrowLeft" && direction !== "RIGHT") setDirection("LEFT");
      if (e.key === "ArrowRight" && direction !== "LEFT") setDirection("RIGHT");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [direction]);

  // Game loop
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        let newHead = { ...head };

        if (direction === "UP") newHead.y -= 1;
        if (direction === "DOWN") newHead.y += 1;
        if (direction === "LEFT") newHead.x -= 1;
        if (direction === "RIGHT") newHead.x += 1;

        // collisions
        if (
          newHead.x < 0 ||
          newHead.y < 0 ||
          newHead.x >= BOARD_SIZE ||
          newHead.y >= BOARD_SIZE ||
          prev.some((seg) => seg.x === newHead.x && seg.y === newHead.y)
        ) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 1);
          setFood({
            x: Math.floor(Math.random() * BOARD_SIZE),
            y: Math.floor(Math.random() * BOARD_SIZE),
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, gameOver, speed]);

  const restartGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection("RIGHT");
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
  };

  const setDifficulty = (level) => {
    if (level === "Easy") setSpeed(300);
    if (level === "Medium") setSpeed(200);
    if (level === "Hard") setSpeed(100);
    restartGame();
  };

  const boardStyle = {
    position: "relative",
    width: BOARD_SIZE * CELL_SIZE,
    height: BOARD_SIZE * CELL_SIZE,
    background: "#111", // dark board
    margin: "20px auto",
    border: "3px solid #4caf50",
    borderRadius: "10px",
  };

  const snakeSegmentStyle = (segment) => ({
    position: "absolute",
    width: CELL_SIZE - 2,
    height: CELL_SIZE - 2,
    backgroundColor: "#4caf50",
    left: segment.x * CELL_SIZE,
    top: segment.y * CELL_SIZE,
    borderRadius: "4px",
  });

  const foodStyle = {
    position: "absolute",
    width: CELL_SIZE - 2,
    height: CELL_SIZE - 2,
    backgroundColor: "red",
    borderRadius: "50%",
    left: food.x * CELL_SIZE,
    top: food.y * CELL_SIZE,
  };

  const buttonStyle = {
    margin: "0 5px",
    padding: "6px 12px",
    cursor: "pointer",
    background: "#222",
    color: "white",
    border: "1px solid #4caf50",
    borderRadius: "5px",
  };

  return (
    <div style={{ textAlign: "center", color: "white", fontFamily: "Arial" }}>
      <h2>Snake Game</h2>
      <p>Score: {score}</p>

      <div style={{ marginBottom: "10px" }}>
        <span>Difficulty: </span>
        <button style={buttonStyle} onClick={() => setDifficulty("Easy")}>Easy</button>
        <button style={buttonStyle} onClick={() => setDifficulty("Medium")}>Medium</button>
        <button style={buttonStyle} onClick={() => setDifficulty("Hard")}>Hard</button>
      </div>

      {gameOver && (
        <div style={{ marginBottom: "10px" }}>
          <h3>Game Over!</h3>
          <button style={buttonStyle} onClick={restartGame}>Restart</button>
        </div>
      )}

      <div style={boardStyle}>
        {snake.map((seg, i) => (
          <div key={i} style={snakeSegmentStyle(seg)} />
        ))}
        <div style={foodStyle} />
      </div>
    </div>
  );
}
