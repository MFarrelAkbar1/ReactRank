import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("shows the name", () => {
  render(<App />);
  expect(screen.getByTestId("name")).toHaveTextContent(/^Name: Rani$/);
});

test("shows the name in capital letters", () => {
  render(<App />);
  expect(screen.getByTestId("shout")).toHaveTextContent(/^RANI$/);
});

test("shows the age next year", () => {
  render(<App />);
  expect(screen.getByTestId("next-age")).toHaveTextContent(/^Next year you will be 18$/);
});

test("shows how many hobbies there are", () => {
  render(<App />);
  expect(screen.getByTestId("hobby-count")).toHaveTextContent(/^You have 3 hobbies$/);
});
