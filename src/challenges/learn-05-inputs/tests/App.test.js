import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const type = (value) => fireEvent.change(screen.getByTestId("name-input"), { target: { value } });

test("the input starts empty", () => {
  render(<App />);
  expect(screen.getByTestId("name-input")).toHaveValue("");
});

test("the input shows what the user typed", () => {
  render(<App />);
  type("Budi");
  expect(screen.getByTestId("name-input")).toHaveValue("Budi");
});

test("the preview greets the typed name", () => {
  render(<App />);
  type("Budi");
  expect(screen.getByTestId("preview")).toHaveTextContent(/^Hello, Budi!$/);
});

test("the preview says stranger again when the input is cleared", () => {
  render(<App />);
  type("Budi");
  type("");
  expect(screen.getByTestId("preview")).toHaveTextContent(/^Hello, stranger!$/);
});

test("shows 0 characters at the start", () => {
  render(<App />);
  expect(screen.getByTestId("char-count")).toHaveTextContent(/^0 characters$/);
});

test("counts the characters in the input", () => {
  render(<App />);
  type("Budi");
  expect(screen.getByTestId("char-count")).toHaveTextContent(/^4 characters$/);
});
