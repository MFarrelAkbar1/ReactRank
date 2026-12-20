import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const read = (times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByTestId("read-button"));
};
const newMessage = () => fireEvent.click(screen.getByTestId("new-button"));
const start = () => {
  document.title = "";
  render(<App />);
};

test("the title is (3) Inbox at the start", () => {
  start();
  expect(document.title).toBe("(3) Inbox");
});

test("reading a message updates the title", () => {
  start();
  read();
  expect(document.title).toBe("(2) Inbox");
});

test("a new message updates the title", () => {
  start();
  newMessage();
  expect(document.title).toBe("(4) Inbox");
});

test("the title is just Inbox when everything is read", () => {
  start();
  read(3);
  expect(screen.getByTestId("unread")).toHaveTextContent(/^0 unread$/);
  expect(document.title).toBe("Inbox");
});

test("the count comes back after a new message arrives", () => {
  start();
  read(5);
  newMessage();
  expect(document.title).toBe("(1) Inbox");
});
