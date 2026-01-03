export default function Cell({ isSnake, isFood }) {
  let className = "cell";

  if (isSnake) className += " snake";
  if (isFood) className += " food";

  return <div className={className}></div>;
}
