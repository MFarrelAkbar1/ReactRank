import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const input = () => screen.getByTestId("password-input");
const toggle = () => screen.getByTestId("toggle-visibility");
const type = (value) => fireEvent.change(input(), { target: { value } });

test("the password is hidden at the start", () => {
  render(<App />);
  expect(input()).toHaveAttribute("type", "password");
  expect(toggle()).toHaveTextContent("Show");
});

test("clicking Show reveals the password", () => {
  render(<App />);
  fireEvent.click(toggle());
  expect(input()).toHaveAttribute("type", "text");
  expect(toggle()).toHaveTextContent("Hide");
});

test("clicking Hide hides it again", () => {
  render(<App />);
  fireEvent.click(toggle());
  fireEvent.click(toggle());
  expect(input()).toHaveAttribute("type", "password");
  expect(toggle()).toHaveTextContent("Show");
});

test("keeps the typed text when toggling", () => {
  render(<App />);
  type("secret123");
  fireEvent.click(toggle());
  expect(input()).toHaveValue("secret123");
});

test("shows no hint when the password is empty", () => {
  render(<App />);
  expect(screen.queryByTestId("password-hint")).not.toBeInTheDocument();
});

test("shows 'Too short' for fewer than 8 characters", () => {
  render(<App />);
  type("abc");
  expect(screen.getByTestId("password-hint")).toHaveTextContent("Too short");
});

test("shows 'Looks good' for 8 or more characters", () => {
  render(<App />);
  type("abcdefgh");
  expect(screen.getByTestId("password-hint")).toHaveTextContent("Looks good");
});

test("removes the hint when the password is cleared", () => {
  render(<App />);
  type("abc");
  type("");
  expect(screen.queryByTestId("password-hint")).not.toBeInTheDocument();
});
