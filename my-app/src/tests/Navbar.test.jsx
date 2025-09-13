import { describe, expect, it } from "vitest";
import Navbar from "../components/Navbar";
import { render,screen } from "@testing-library/react";

describe("Navbar component", () => {
  it("renders the customer service contact text", () => {
    render(<Navbar />)
    expect(
      screen.getByText(/مرکز تماس مشتریان:۰۲۱-۹۱۰۹۴۴۰۰/i)
    ).toBeInTheDocument()
  })

  it("renders the logo image", () => {
    render(<Navbar />)
    const logo = screen.getByAltText("logo")
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute("src")
  })

  it("renders navigation menu items", () => {
    render(<Navbar />)
    expect(screen.getByText("خانه")).toBeInTheDocument()
    expect(screen.getByText("خدمات ما")).toBeInTheDocument()
    expect(screen.getByText("وبلاگ")).toBeInTheDocument()
    expect(screen.getByText("درباره ما")).toBeInTheDocument()
  })

  it("renders search and shopping cart icons", () => {
    render(<Navbar />)
    const svgs = document.querySelectorAll("svg")
    expect(svgs.length).toBeGreaterThanOrEqual(2)
  })

  it("renders the login/register button", () => {
    render(<Navbar />)
    expect(
      screen.getByRole("button", { name: /ورود \| عضویت/i })
    ).toBeInTheDocument()
  })
})