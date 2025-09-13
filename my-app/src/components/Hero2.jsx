import React from "react";
import book from "../images/logo/book.webp";
import call from "../images/logo/call.webp";
import cart from "../images/logo/cart.webp";
import cloud from "../images/logo/cloud.webp";
import edit from "../images/logo/edit.webp";
import edu from "../images/logo/edu.webp";
import game from "../images/logo/game.webp";
import heart from "../images/logo/heart.webp";
import mic from "../images/logo/mic.webp";
import plus from "../images/logo/plus.webp";
import video from "../images/logo/video.webp";
import visa from "../images/logo/visa.webp";

export default function Hero2() {
  return (
    <div className="flex-col items-center justify-center mt-10">
      <h1 className="flex items-center justify-center text-2xl font-semibold">
        خدمات لایسنس‌مارکت
      </h1>

      <ul
        dir="rtl"
        className="flex items-center justify-center gap-8 mt-10 flex-wrap"
      >
        <li className="flex flex-col items-center text-center">
          <img src={visa} alt="" width={80} height={80} />
          <span className="mt-2">کارت اعتبار ارزی</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={video} alt="" width={80} height={80} />
          <span className="mt-2">سرویس ویدویی</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={mic} alt="" width={80} height={80} />
          <span className="mt-2">سرویس صوتی</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={edu} alt="" width={80} height={80} />
          <span className="mt-2">سرویس آموزشی</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={edit} alt="" width={80} height={80} />
          <span className="mt-2">گرافیک طراحی و تدوین</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={heart} alt="" width={80} height={80} />
          <span className="mt-2">سلامت و تناسب اندام</span>
        </li>
      </ul>

      <ul
        dir="rtl"
        className="flex items-center justify-center gap-5 mt-10 flex-wrap"
      >
        <li className="flex flex-col items-center text-center">
          <img src={book} alt="" width={80} height={80} />
          <span className="mt-2">کتاب و کتاب‌خوانی</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={game} alt="" width={80} height={80} />
          <span className="mt-2">سرگرمی و گیمینگ</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={cloud} alt="" width={80} height={80} />
          <span className="mt-2">فضای ابری</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={call} alt="" width={80} height={80} />
          <span className="mt-2">شبکه اجتماعی و ارتباطات</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={cart} alt="" width={80} height={80} />
          <span className="mt-2">پرداخت درون برنامه‌ای</span>
        </li>
        <li className="flex flex-col items-center text-center">
          <img src={plus} alt="" width={80} height={80} />
          <span className="mt-2">درخواست محصول جدید</span>
        </li>
      </ul>
    </div>
  );
}
