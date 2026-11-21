import { render, screen } from "@testing-library/react";
import { HeaderNav } from "../HeaderNav";
import "@testing-library/jest-dom";

// HeaderNav reads the router for active links and redirects.
jest.mock("next/router", () => ({
  useRouter: () => ({ pathname: "/", asPath: "/", query: {}, push: jest.fn() }),
}));

describe("HeaderNav", () => {
  it("renders the title link", () => {
    render(
      <HeaderNav />
    );
    const titleLink = screen.getByText("Boskind Digital");
    expect(titleLink).toBeInTheDocument();
    expect(titleLink).toHaveAttribute("href", "/");
  });
});
