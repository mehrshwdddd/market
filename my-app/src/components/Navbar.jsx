import React from 'react'
import logo from '../images/header/869156a8c17d963a7c5bcaeb6cfa0f1f.webp'
import { IoIosArrowDown } from "react-icons/io";
import { LiaSearchSolid } from "react-icons/lia";
import { AiOutlineShoppingCart } from "react-icons/ai";
export default function Navbar() {
  return (
    <>
    <div dir='rtl' className=' font-bold text-white text-l py-3 bg-[#3ecf8e] flex items-center justify-center'>
      مرکز تماس مشتریان:۰۲۱-۹۱۰۹۴۴۰۰
    </div>
    <div dir='rtl' className=' flex justify-around items-center bg-black text-white p-6'>
      <div dir='rtl' className=' flex gap-12'>
        <img src={logo} alt="logo" width={80} height={80} />
        <ul dir='rtl' className=' flex gap-6 font-semibold items-center justify-center'>
            <li>خانه</li>
            <li className=' flex'>خدمات ما<IoIosArrowDown className=' mt-1 mr-1' /></li>
            <li>وبلاگ</li>
            <li className=' flex'>درباره ما<IoIosArrowDown className=' mt-1 mr-1'/></li>
        </ul>
      </div>
      <div className=' flex gap-4'>
        <LiaSearchSolid className=' text-2xl' />
        <AiOutlineShoppingCart className=' text-2xl'/>
        <button className=' font-semibold'>ورود | عضویت</button>

      </div>
    </div>
    </>
  )
}
