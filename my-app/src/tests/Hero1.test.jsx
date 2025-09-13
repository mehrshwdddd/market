import { render} from "@testing-library/react"
import Hero1 from "../components/Hero1"
import { describe, expect, it } from "vitest"

describe("Hero1 component", () => {
  it("renders all slides", () => {
    render(<Hero1 />)
    const slides = document.querySelectorAll("img")
    expect(slides.length).toBeGreaterThanOrEqual(7) 
  })

  it("renders navigation buttons", () => {
    render(<Hero1 />)
    const elements = document.querySelectorAll("img, svg")
    expect(elements.length).toBeGreaterThanOrEqual(9) 
  })

  it("renders the first slide image", () => {
    render(<Hero1 />)
    const firstSlide = document.querySelectorAll("img")[0]
    expect(firstSlide).toBeInTheDocument()
    expect(firstSlide).toHaveAttribute("src")
  })

  it("renders the Swiper container", () => {
    render(<Hero1 />)
    const swiper = document.querySelector(".swiper")
    expect(swiper).toBeInTheDocument()
  })
})
