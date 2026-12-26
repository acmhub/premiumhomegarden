"use client";

import { Children, useState, type CSSProperties, type ReactNode } from "react";
import { IoChevronBackSharp } from "react-icons/io5";
import type { Swiper as SwiperInstance, SwiperOptions } from "swiper/types";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import HoverCircle from "./hover-circle";

import "swiper/css";

interface CarouselProps {
	/** One child per slide. */
	children: ReactNode;
	speed: number;
	autoplayDelay?: number;
	initialSlide?: number;
	breakpoints?: SwiperOptions["breakpoints"];
	slideClassName?: string;
	slideStyle?: CSSProperties;
}

export default function Carousel({
	children,
	speed,
	autoplayDelay,
	initialSlide,
	breakpoints,
	slideClassName,
	slideStyle,
}: CarouselProps) {
	const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
	const buttonClassName = "relative group text-khaki hover:text-white duration-150 p-2";

	return (
		<>
			<Swiper
				modules={autoplayDelay ? [Autoplay] : []}
				autoplay={autoplayDelay ? { delay: autoplayDelay } : false}
				initialSlide={initialSlide}
				speed={speed}
				breakpoints={breakpoints}
				slidesPerView={1}
				spaceBetween={10}
				loop
				onSwiper={setSwiper}
			>
				{Children.map(children, (slide) => (
					<SwiperSlide className={slideClassName} style={slideStyle}>
						{slide}
					</SwiperSlide>
				))}
			</Swiper>

			<div className="flex items-center justify-center gap-5 mt-5">
				<button
					className={buttonClassName}
					type="button"
					aria-label="Anterior"
					onClick={() => swiper?.slidePrev()}
				>
					<IoChevronBackSharp className="relative h-7 w-7 -translate-x-0.5 z-10" />
					<HoverCircle />
				</button>
				<button
					className={buttonClassName}
					type="button"
					aria-label="Următor"
					onClick={() => swiper?.slideNext()}
				>
					<IoChevronBackSharp className="relative h-7 w-7 rotate-180 translate-x-0.5 z-10" />
					<HoverCircle />
				</button>
			</div>
		</>
	);
}
