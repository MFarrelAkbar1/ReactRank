import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import TeamScore from "./components/TeamScore";

const scores = () => screen.getAllByTestId("team-score").map((el) => el.textContent);
const scoreRed = () => fireEvent.click(screen.getAllByTestId("score-button")[0]);
const scoreBlue = () => fireEvent.click(screen.getAllByTestId("score-button")[1]);
const leader = () => screen.getByTestId("leader");

test("TeamScore shows the name and score it receives", () => {
  render(<TeamScore name="Green" score={7} onScore={() => {}} />);
  expect(screen.getByTestId("team-name")).toHaveTextContent(/^Green$/);
  expect(screen.getByTestId("team-score")).toHaveTextContent(/^7$/);
});

test("TeamScore calls onScore when +1 is clicked", () => {
  let calls = 0;
  render(<TeamScore name="Green" score={7} onScore={() => calls++} />);
  fireEvent.click(screen.getByTestId("score-button"));
  expect(calls).toBe(1);
});

test("App starts at 0 – 0 and says It's a tie", () => {
  render(<App />);
  expect(screen.getAllByTestId("team-name").map((el) => el.textContent)).toEqual(["Red", "Blue"]);
  expect(scores()).toEqual(["0", "0"]);
  expect(leader()).toHaveTextContent(/^It's a tie$/);
});

test("+1 adds a point to that team only", () => {
  render(<App />);
  scoreRed();
  scoreRed();
  scoreBlue();
  expect(scores()).toEqual(["2", "1"]);
});

test("says Red is winning when Red has more points", () => {
  render(<App />);
  scoreRed();
  expect(leader()).toHaveTextContent(/^Red is winning$/);
});

test("says Blue is winning when Blue has more points", () => {
  render(<App />);
  scoreRed();
  scoreBlue();
  scoreBlue();
  expect(leader()).toHaveTextContent(/^Blue is winning$/);
});

test("says It's a tie again when the scores are equal", () => {
  render(<App />);
  scoreRed();
  scoreBlue();
  expect(leader()).toHaveTextContent(/^It's a tie$/);
});

test("Reset sets both scores back to 0", () => {
  render(<App />);
  scoreRed();
  scoreRed();
  scoreBlue();
  fireEvent.click(screen.getByTestId("reset-button"));
  expect(scores()).toEqual(["0", "0"]);
  expect(leader()).toHaveTextContent(/^It's a tie$/);
});
