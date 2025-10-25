import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("adds a todo, then clears all", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/todo input/i), { target: { value: "Test todo" } });
  fireEvent.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByText("Test todo")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /clear/i }));
  expect(screen.queryByText("Test todo")).not.toBeInTheDocument();
});
