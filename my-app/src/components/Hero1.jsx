import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import slide1 from '../images/header/1679091c5a880faf6fb5e6087eb1b2dc.webp';
import slide2 from '../images/header/8f14e45fceea167a5a36dedd4bea2543.webp';
import slide3 from '../images/header/a87ff679a2f3e71d9181a67b7542122c.webp';
import slide4 from '../images/header/c4ca4238a0b923820dcc509a6f75849b.webp';
import slide5 from '../images/header/c9f0f895fb98ab9159f51fd0297e236d.webp';
import slide6 from '../images/header/eccbc87e4b5ce2fe28308fd9f2a7baf3.webp';
import slide7 from '../images/header/e4da3b7fbbce2345d7772b0674a318d5.webp';

import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import 'swiper/css';
import 'swiper/css/navigation';

export default function Hero1() {
  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7];

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] mt-10">
      <div
        ref={prevRef}
        className="absolute left-92 top-1/2 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full cursor-pointer z-10"
      >
        <BsArrowLeft className="text-white text-4xl "/>
      </div>
      <div
        ref={nextRef}
        className="absolute right-92 top-1/2 transform -translate-y-1/2  w-12 h-12 flex items-center justify-center rounded-full cursor-pointer z-10"
      >
        <BsArrowRight className="text-white text-4xl"/>
      </div>

      <Swiper
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        modules={[Navigation]}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full flex justify-center items-center">
              <img
                src={slide}
                alt={`Slide ${index + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
