import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("shows a title that says Hello, React!", () => {
  render(<App />);
  expect(screen.getByTestId("title")).toHaveTextContent(/^Hello, React!$/);
});

test("the title is an <h1>", () => {
  render(<App />);
  expect(screen.getByTestId("title").tagName).toBe("H1");
});

test("shows a subtitle that says I am learning React.", () => {
  render(<App />);
  expect(screen.getByTestId("subtitle")).toHaveTextContent(/^I am learning React\.$/);
});

test("the subtitle is a <p>", () => {
  render(<App />);
  expect(screen.getByTestId("subtitle").tagName).toBe("P");
});
