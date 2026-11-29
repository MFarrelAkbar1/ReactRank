import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import Greeting from "./components/Greeting";

test("Greeting shows the name it receives", () => {
  render(<Greeting name="Andi" emoji="🎉" />);
  expect(screen.getByTestId("greeting")).toHaveTextContent(/^Hello, Andi!/);
});

test("Greeting shows the emoji it receives", () => {
  render(<Greeting name="Andi" emoji="🎉" />);
  expect(screen.getByTestId("greeting")).toHaveTextContent(/^Hello, Andi! 🎉$/);
});

test("Greeting uses 👋 when no emoji is given", () => {
  render(<Greeting name="Sari" />);
  expect(screen.getByTestId("greeting")).toHaveTextContent(/^Hello, Sari! 👋$/);
});

test("App renders three greetings", () => {
  render(<App />);
  expect(screen.getAllByTestId("greeting")).toHaveLength(3);
});

test("App greets Rani, Budi and Sari", () => {
  render(<App />);
  const texts = screen.getAllByTestId("greeting").map((el) => el.textContent);
  expect(texts.some((t) => t.includes("Hello, Rani!"))).toBe(true);
  expect(texts.some((t) => t.includes("Hello, Budi!"))).toBe(true);
  expect(texts.some((t) => t.includes("Hello, Sari!"))).toBe(true);
});
