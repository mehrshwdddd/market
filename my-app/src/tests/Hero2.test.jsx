import { describe, expect, it } from "vitest";
import Hero2 from "../components/Hero2";
import { render,screen } from "@testing-library/react";

describe("Hero2 component", ()=>{
    it("renders Hero part2", ()=>{
        render(<Hero2/>)
        expect(screen.getByRole("heading",{name: /خدمات لایسنس‌مارکت/i})).toBeInTheDocument();
    })
})

it("renders first group of services", () => {
    render(<Hero2 />)
    expect(screen.getByText("کارت اعتبار ارزی")).toBeInTheDocument()
    expect(screen.getByText("سرویس ویدویی")).toBeInTheDocument()
    expect(screen.getByText("سرویس صوتی")).toBeInTheDocument()
    expect(screen.getByText("سرویس آموزشی")).toBeInTheDocument()
    expect(screen.getByText("گرافیک طراحی و تدوین")).toBeInTheDocument()
    expect(screen.getByText("سلامت و تناسب اندام")).toBeInTheDocument()
  })

  it("renders second group of services", () => {
    render(<Hero2 />)
    expect(screen.getByText("کتاب و کتاب‌خوانی")).toBeInTheDocument()
    expect(screen.getByText("سرگرمی و گیمینگ")).toBeInTheDocument()
    expect(screen.getByText("فضای ابری")).toBeInTheDocument()
    expect(screen.getByText("شبکه اجتماعی و ارتباطات")).toBeInTheDocument()
    expect(screen.getByText("پرداخت درون برنامه‌ای")).toBeInTheDocument()
    expect(screen.getByText("درخواست محصول جدید")).toBeInTheDocument()
  })

it("renders all images", () => {
    render(<Hero2 />)
    const images = document.querySelectorAll("img") 
    expect(images.length).toBe(12)
  })
