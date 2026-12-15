export default function ColorButton({ color, onPick }) {
  return (
    <button data-testid="color-button" onClick={() => onPick(color)}>
      {color}
    </button>
  );
}
