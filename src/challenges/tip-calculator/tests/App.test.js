import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const typeBill = (value) =>
  fireEvent.change(screen.getByTestId("bill-input"), { target: { value } });

test("shows $0.00 for tip and total at the start", () => {
  render(<App />);
  expect(screen.getByTestId("bill-input")).toHaveValue(null);
  expect(screen.getByTestId("tip-amount")).toHaveTextContent("$0.00");
  expect(screen.getByTestId("total-amount")).toHaveTextContent("$0.00");
});

test("15% is selected by default", () => {
  render(<App />);
  expect(screen.getByTestId("tip-15")).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByTestId("tip-10")).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByTestId("tip-20")).toHaveAttribute("aria-pressed", "false");
});

test("calculates a 15% tip and total from the bill", () => {
  render(<App />);
  typeBill("30");
  expect(screen.getByTestId("tip-amount")).toHaveTextContent("$4.50");
  expect(screen.getByTestId("total-amount")).toHaveTextContent("$34.50");
});

test("clicking 20% updates the tip and total", () => {
  render(<App />);
  typeBill("30");
  fireEvent.click(screen.getByTestId("tip-20"));
  expect(screen.getByTestId("tip-amount")).toHaveTextContent("$6.00");
  expect(screen.getByTestId("total-amount")).toHaveTextContent("$36.00");
});

test("clicking 10% marks only that button as pressed", () => {
  render(<App />);
  fireEvent.click(screen.getByTestId("tip-10"));
  expect(screen.getByTestId("tip-10")).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByTestId("tip-15")).toHaveAttribute("aria-pressed", "false");
});

test("always shows two decimals", () => {
  render(<App />);
  typeBill("12.5");
  fireEvent.click(screen.getByTestId("tip-10"));
  expect(screen.getByTestId("tip-amount")).toHaveTextContent("$1.25");
  expect(screen.getByTestId("total-amount")).toHaveTextContent("$13.75");
});

test("clearing the bill goes back to $0.00", () => {
  render(<App />);
  typeBill("40");
  typeBill("");
  expect(screen.getByTestId("tip-amount")).toHaveTextContent("$0.00");
  expect(screen.getByTestId("total-amount")).toHaveTextContent("$0.00");
});
