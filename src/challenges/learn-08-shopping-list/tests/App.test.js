import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const input = () => screen.getByTestId("item-input");
const add = (value) => {
  fireEvent.change(input(), { target: { value } });
  fireEvent.click(screen.getByTestId("add-button"));
};
const texts = () => screen.queryAllByTestId("item-text").map((el) => el.textContent);

test("starts with an empty list and 0 items", () => {
  render(<App />);
  expect(screen.queryAllByTestId("list-item")).toHaveLength(0);
  expect(screen.getByTestId("item-count")).toHaveTextContent(/^0 items$/);
});

test("adds an item when Add is clicked", () => {
  render(<App />);
  add("milk");
  expect(texts()).toEqual(["milk"]);
});

test("adds new items to the end of the list", () => {
  render(<App />);
  add("milk");
  add("eggs");
  add("bread");
  expect(texts()).toEqual(["milk", "eggs", "bread"]);
});

test("clears the input after adding", () => {
  render(<App />);
  add("milk");
  expect(input()).toHaveValue("");
});

test("trims spaces from the item text", () => {
  render(<App />);
  add("   eggs  ");
  expect(texts()).toEqual(["eggs"]);
});

test("does not add empty or blank items", () => {
  render(<App />);
  add("");
  add("    ");
  expect(screen.queryAllByTestId("list-item")).toHaveLength(0);
});

test("says 1 item for one item and 2 items for two", () => {
  render(<App />);
  add("milk");
  expect(screen.getByTestId("item-count")).toHaveTextContent(/^1 item$/);
  add("eggs");
  expect(screen.getByTestId("item-count")).toHaveTextContent(/^2 items$/);
});

test("Remove deletes only that item", () => {
  render(<App />);
  add("milk");
  add("eggs");
  add("bread");
  fireEvent.click(screen.getAllByTestId("remove-button")[1]);
  expect(texts()).toEqual(["milk", "bread"]);
  expect(screen.getByTestId("item-count")).toHaveTextContent(/^2 items$/);
});
