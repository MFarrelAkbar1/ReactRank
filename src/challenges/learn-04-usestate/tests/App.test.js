import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const likes = () => screen.getByTestId("like-count");
const like = () => fireEvent.click(screen.getByTestId("like-button"));

test("starts with 0 likes", () => {
  render(<App />);
  expect(likes()).toHaveTextContent(/^0$/);
});

test("clicking Like once shows 1", () => {
  render(<App />);
  like();
  expect(likes()).toHaveTextContent(/^1$/);
});

test("clicking Like three times shows 3", () => {
  render(<App />);
  like();
  like();
  like();
  expect(likes()).toHaveTextContent(/^3$/);
});

test("Reset sets the likes back to 0", () => {
  render(<App />);
  like();
  like();
  fireEvent.click(screen.getByTestId("reset-button"));
  expect(likes()).toHaveTextContent(/^0$/);
});

test("you can like again after a reset", () => {
  render(<App />);
  like();
  fireEvent.click(screen.getByTestId("reset-button"));
  like();
  expect(likes()).toHaveTextContent(/^1$/);
});
