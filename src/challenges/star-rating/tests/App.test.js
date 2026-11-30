import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const stars = () => screen.getAllByTestId("star");
const filledCount = () => stars().filter((s) => s.textContent === "★").length;

test("renders 5 empty stars at the start", () => {
  render(<App />);
  expect(stars()).toHaveLength(5);
  stars().forEach((s) => expect(s).toHaveTextContent("☆"));
});

test("shows 'No rating yet' at the start", () => {
  render(<App />);
  expect(screen.getByTestId("rating-label")).toHaveTextContent("No rating yet");
});

test("clicking the third star fills stars 1 to 3", () => {
  render(<App />);
  fireEvent.click(stars()[2]);
  expect(filledCount()).toBe(3);
  expect(stars()[3]).toHaveTextContent("☆");
  expect(screen.getByTestId("rating-label")).toHaveTextContent("3 / 5");
});

test("filled stars have aria-pressed true, empty ones false", () => {
  render(<App />);
  fireEvent.click(stars()[1]);
  expect(stars()[0]).toHaveAttribute("aria-pressed", "true");
  expect(stars()[1]).toHaveAttribute("aria-pressed", "true");
  expect(stars()[2]).toHaveAttribute("aria-pressed", "false");
});

test("clicking a lower star lowers the rating", () => {
  render(<App />);
  fireEvent.click(stars()[4]);
  fireEvent.click(stars()[0]);
  expect(filledCount()).toBe(1);
  expect(screen.getByTestId("rating-label")).toHaveTextContent("1 / 5");
});

test("clicking the current rating again clears it", () => {
  render(<App />);
  fireEvent.click(stars()[3]);
  fireEvent.click(stars()[3]);
  expect(filledCount()).toBe(0);
  expect(screen.getByTestId("rating-label")).toHaveTextContent("No rating yet");
});

test("reset clears the rating", () => {
  render(<App />);
  fireEvent.click(stars()[4]);
  fireEvent.click(screen.getByTestId("reset"));
  expect(filledCount()).toBe(0);
  expect(screen.getByTestId("rating-label")).toHaveTextContent("No rating yet");
});
