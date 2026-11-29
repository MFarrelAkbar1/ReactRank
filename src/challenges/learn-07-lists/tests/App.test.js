import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("renders one item for every fruit", () => {
  render(<App />);
  expect(screen.getAllByTestId("fruit-item")).toHaveLength(4);
});

test("shows the emoji and name of each fruit", () => {
  render(<App />);
  const items = screen.getAllByTestId("fruit-item");
  expect(items[1]).toHaveTextContent(/^🍌 Banana$/);
  expect(items[3]).toHaveTextContent(/^🥭 Mango$/);
});

test("keeps the same order as the array", () => {
  render(<App />);
  const names = screen.getAllByTestId("fruit-item").map((el) => el.textContent.trim());
  expect(names).toEqual(["🍎 Apple", "🍌 Banana", "🍇 Grapes", "🥭 Mango"]);
});

test("the items are <li> elements inside the list", () => {
  render(<App />);
  const list = screen.getByTestId("fruit-list");
  for (const item of screen.getAllByTestId("fruit-item")) {
    expect(item.tagName).toBe("LI");
    expect(list).toContainElement(item);
  }
});

test("shows how many fruits there are", () => {
  render(<App />);
  expect(screen.getByTestId("fruit-count")).toHaveTextContent(/^4 fruits$/);
});
