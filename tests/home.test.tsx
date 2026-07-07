import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("Home", () => {
  it("renders the framework landing page", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Chapter management starts here.",
      }),
    ).toBeInTheDocument();
  });
});
