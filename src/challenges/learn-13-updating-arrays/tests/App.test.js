import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const tasks = () => screen.getAllByTestId("task");
const boxes = () => screen.getAllByTestId("task-checkbox");
const check = (i) => fireEvent.click(boxes()[i]);
const count = () => screen.getByTestId("done-count");

test("starts with four tasks that are not done", () => {
  render(<App />);
  expect(tasks()).toHaveLength(4);
  boxes().forEach((box) => expect(box).not.toBeChecked());
  expect(count()).toHaveTextContent(/^0 of 4 done$/);
});

test("clicking a checkbox checks it", () => {
  render(<App />);
  check(1);
  expect(boxes()[1]).toBeChecked();
});

test("checking one task does not check the others", () => {
  render(<App />);
  check(1);
  expect(boxes().map((b) => b.checked)).toEqual([false, true, false, false]);
});

test("clicking a checked checkbox unchecks it", () => {
  render(<App />);
  check(2);
  check(2);
  expect(boxes()[2]).not.toBeChecked();
});

test("a done task gets the done class", () => {
  render(<App />);
  check(0);
  expect(tasks()[0]).toHaveClass("done");
  expect(tasks()[1]).not.toHaveClass("done");
});

test("the counter shows how many tasks are done", () => {
  render(<App />);
  check(0);
  check(3);
  expect(count()).toHaveTextContent(/^2 of 4 done$/);
});

test("Clear done removes only the done tasks", () => {
  render(<App />);
  check(0);
  check(2);
  fireEvent.click(screen.getByTestId("clear-button"));
  expect(tasks().map((t) => t.textContent.trim())).toEqual(["Brush teeth", "Pack bag"]);
  expect(count()).toHaveTextContent(/^0 of 2 done$/);
});
