import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import ColorButton from "./components/ColorButton";

test("ColorButton shows the color it receives", () => {
  render(<ColorButton color="purple" onPick={() => {}} />);
  expect(screen.getByTestId("color-button")).toHaveTextContent(/^purple$/);
});

test("ColorButton calls onPick with its color when clicked", () => {
  const calls = [];
  render(<ColorButton color="purple" onPick={(c) => calls.push(c)} />);
  fireEvent.click(screen.getByTestId("color-button"));
  expect(calls).toEqual(["purple"]);
});

test("App renders a button for red, green and blue, in order", () => {
  render(<App />);
  const labels = screen.getAllByTestId("color-button").map((b) => b.textContent);
  expect(labels).toEqual(["red", "green", "blue"]);
});

test("App says Nothing picked yet at the start", () => {
  render(<App />);
  expect(screen.getByTestId("result")).toHaveTextContent(/^Nothing picked yet$/);
});

test("clicking green shows You picked green", () => {
  render(<App />);
  fireEvent.click(screen.getAllByTestId("color-button")[1]);
  expect(screen.getByTestId("result")).toHaveTextContent(/^You picked green$/);
});

test("clicking another color changes the result", () => {
  render(<App />);
  const buttons = screen.getAllByTestId("color-button");
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[2]);
  expect(screen.getByTestId("result")).toHaveTextContent(/^You picked blue$/);
});
