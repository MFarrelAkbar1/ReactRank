import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const bar = () => screen.getByTestId("bar");
const plus = (times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByTestId("plus-button"));
};
const minus = (times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByTestId("minus-button"));
};

test("the bar starts with a width of 0%", () => {
  render(<App />);
  expect(bar().style.width).toBe("0%");
  expect(screen.getByTestId("label")).toHaveTextContent(/^0%$/);
});

test("+10 makes the bar 10% wide", () => {
  render(<App />);
  plus();
  expect(bar().style.width).toBe("10%");
  expect(screen.getByTestId("label")).toHaveTextContent(/^10%$/);
});

test("three clicks on +10 make the bar 30% wide", () => {
  render(<App />);
  plus(3);
  expect(bar().style.width).toBe("30%");
});

test("−10 makes the bar smaller", () => {
  render(<App />);
  plus(5);
  minus(2);
  expect(bar().style.width).toBe("30%");
  expect(screen.getByTestId("label")).toHaveTextContent(/^30%$/);
});

test("progress never goes below 0", () => {
  render(<App />);
  minus(3);
  expect(bar().style.width).toBe("0%");
  expect(screen.getByTestId("label")).toHaveTextContent(/^0%$/);
});

test("progress never goes above 100", () => {
  render(<App />);
  plus(13);
  expect(bar().style.width).toBe("100%");
  expect(screen.getByTestId("label")).toHaveTextContent(/^100%$/);
});

test("the bar gets the complete class at 100%", () => {
  render(<App />);
  plus(10);
  expect(bar()).toHaveClass("bar", "complete");
});

test("the bar loses the complete class below 100%", () => {
  render(<App />);
  plus(10);
  minus();
  expect(bar()).toHaveClass("bar");
  expect(bar()).not.toHaveClass("complete");
});
