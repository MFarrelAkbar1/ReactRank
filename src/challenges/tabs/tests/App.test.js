import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const tabs = () => screen.getAllByTestId("tab");
const panels = () => screen.queryAllByTestId("tab-panel");

test("renders a button for every tab", () => {
  render(<App />);
  expect(tabs()).toHaveLength(3);
  expect(tabs()[0]).toHaveTextContent("Home");
  expect(tabs()[2]).toHaveTextContent("Settings");
});

test("shows the first tab's content at the start", () => {
  render(<App />);
  expect(panels()).toHaveLength(1);
  expect(panels()[0]).toHaveTextContent("Welcome to the home page.");
});

test("the first tab is selected at the start", () => {
  render(<App />);
  expect(tabs()[0]).toHaveAttribute("aria-selected", "true");
  expect(tabs()[1]).toHaveAttribute("aria-selected", "false");
  expect(tabs()[2]).toHaveAttribute("aria-selected", "false");
});

test("clicking a tab shows its content", () => {
  render(<App />);
  fireEvent.click(tabs()[1]);
  expect(panels()).toHaveLength(1);
  expect(panels()[0]).toHaveTextContent("This is your profile.");
});

test("content of other tabs is not rendered", () => {
  render(<App />);
  fireEvent.click(tabs()[2]);
  expect(screen.queryByText("Welcome to the home page.")).not.toBeInTheDocument();
  expect(screen.queryByText("This is your profile.")).not.toBeInTheDocument();
});

test("clicking a tab marks only that tab as selected", () => {
  render(<App />);
  fireEvent.click(tabs()[2]);
  expect(tabs()[0]).toHaveAttribute("aria-selected", "false");
  expect(tabs()[1]).toHaveAttribute("aria-selected", "false");
  expect(tabs()[2]).toHaveAttribute("aria-selected", "true");
});

test("can switch back to the first tab", () => {
  render(<App />);
  fireEvent.click(tabs()[1]);
  fireEvent.click(tabs()[0]);
  expect(panels()[0]).toHaveTextContent("Welcome to the home page.");
});
