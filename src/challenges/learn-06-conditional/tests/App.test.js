import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const toggle = () => fireEvent.click(screen.getByTestId("toggle-button"));

test("the secret is hidden at the start", () => {
  render(<App />);
  expect(screen.queryByTestId("secret")).not.toBeInTheDocument();
});

test("the button says Show secret at the start", () => {
  render(<App />);
  expect(screen.getByTestId("toggle-button")).toHaveTextContent(/^Show secret$/);
});

test("clicking the button shows the secret", () => {
  render(<App />);
  toggle();
  expect(screen.getByTestId("secret")).toBeInTheDocument();
});

test("the button says Hide secret while the secret is shown", () => {
  render(<App />);
  toggle();
  expect(screen.getByTestId("toggle-button")).toHaveTextContent(/^Hide secret$/);
});

test("clicking again hides the secret", () => {
  render(<App />);
  toggle();
  toggle();
  expect(screen.queryByTestId("secret")).not.toBeInTheDocument();
  expect(screen.getByTestId("toggle-button")).toHaveTextContent(/^Show secret$/);
});
