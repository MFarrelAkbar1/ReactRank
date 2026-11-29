export default function Greeting({ name, emoji = "👋" }) {
  return (
    <p data-testid="greeting">
      Hello, {name}! {emoji}
    </p>
  );
}
