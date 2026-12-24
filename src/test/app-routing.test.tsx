import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

describe("App routing", () => {
  it("renders the portfolio home page for /", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByLabelText("Waqas Alvi home")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "CAVE" })).toBeInTheDocument();
    expect(screen.queryByText("DESIGN SHOWCASE · PLACEHOLDER")).not.toBeInTheDocument();
  });
});
