import Cell from "./Cell";
const CELL_SIZE = 20;

export default function Board({ snake, food, size }) {
  const boardStyle = {
    position: "relative",
    width: size * CELL_SIZE,
    height: size * CELL_SIZE,
    background: "#000",
    margin: "0 auto",
    border: "2px solid #4caf50"
  };

  const snakeStyle = (segment) => ({
    position: "absolute",
    width: CELL_SIZE,
    height: CELL_SIZE,
    backgroundColor: "#4caf50",
    left: segment.x * CELL_SIZE,
    top: segment.y * CELL_SIZE,
    borderRadius: "4px" // optional, gives rounded snake segments
  });

  const foodStyle = {
    position: "absolute",
    width: CELL_SIZE,
    height: CELL_SIZE,
    backgroundColor: "red",
    left: food.x * CELL_SIZE,
    top: food.y * CELL_SIZE,
    borderRadius: "50%" // makes food circular
  };

  return (
    <div style={boardStyle}>
      {snake.map((seg, i) => (
        <div key={i} style={snakeStyle(seg)} />
      ))}
      <div style={foodStyle} />
    </div>
  );

}
