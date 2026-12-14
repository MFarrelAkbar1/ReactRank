import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

const type = (value) => fireEvent.change(screen.getByTestId("email-input"), { target: { value } });
const submit = () => fireEvent.submit(screen.getByTestId("signup-form"));

test("shows no error and no thank-you message at the start", () => {
  render(<App />);
  expect(screen.queryByTestId("error")).not.toBeInTheDocument();
  expect(screen.queryByTestId("success")).not.toBeInTheDocument();
});

test("sending the form prevents the page reload", () => {
  render(<App />);
  type("sari@mail.com");
  const notPrevented = fireEvent.submit(screen.getByTestId("signup-form"));
  expect(notPrevented).toBe(false);
});

test("an empty email shows the error", () => {
  render(<App />);
  submit();
  expect(screen.getByTestId("error")).toHaveTextContent(/^Please enter a valid email\.$/);
});

test("an email without @ shows the error and keeps the form", () => {
  render(<App />);
  type("sari.mail.com");
  submit();
  expect(screen.getByTestId("error")).toHaveTextContent(/^Please enter a valid email\.$/);
  expect(screen.getByTestId("signup-form")).toBeInTheDocument();
  expect(screen.queryByTestId("success")).not.toBeInTheDocument();
});

test("a valid email shows the thank-you message", () => {
  render(<App />);
  type("sari@mail.com");
  submit();
  expect(screen.getByTestId("success")).toHaveTextContent(/^Thanks! We'll write to sari@mail\.com\.$/);
});

test("the thank-you message uses the trimmed email", () => {
  render(<App />);
  type("   budi@mail.com  ");
  submit();
  expect(screen.getByTestId("success")).toHaveTextContent(/^Thanks! We'll write to budi@mail\.com\.$/);
});

test("the form is hidden after a valid email", () => {
  render(<App />);
  type("sari@mail.com");
  submit();
  expect(screen.queryByTestId("signup-form")).not.toBeInTheDocument();
  expect(screen.queryByTestId("error")).not.toBeInTheDocument();
});

test("clicking Subscribe sends the form", () => {
  render(<App />);
  type("rani@mail.com");
  fireEvent.click(screen.getByTestId("submit-button"));
  expect(screen.getByTestId("success")).toBeInTheDocument();
});
