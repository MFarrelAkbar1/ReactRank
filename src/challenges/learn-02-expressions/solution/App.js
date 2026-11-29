import "./styles.css";

export default function App() {
  const name = "Rani";
  const age = 17;
  const hobbies = ["coding", "music", "football"];

  return (
    <div className="app">
      <h1>About me</h1>
      <p data-testid="name">Name: {name}</p>
      <p data-testid="shout">{name.toUpperCase()}</p>
      <p data-testid="next-age">Next year you will be {age + 1}</p>
      <p data-testid="hobby-count">You have {hobbies.length} hobbies</p>
    </div>
  );
}
