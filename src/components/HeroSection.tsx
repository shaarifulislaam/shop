"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title = "Discover the Best Products",
  subtitle = "Shop top-quality items at unbeatable prices.",
  ctaText = "Shop Now",
  ctaLink = "/product",
  imageSrc = "/assets/images/heroImg.png",
  imageAlt = "Featured Product",
}) => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-12 gap-10">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-2xl xl:text-4xl 2xl:text-5xl font-extrabold mb-4 text-gray-900">
            {title}
          </h1>
          <p className="text-[16px] md:text-lg xl:text-xl mb-8 text-gray-700">
            {subtitle}
          </p>
          <Link
            href={ctaLink}
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-md transition"
          >
            {ctaText}
          </Link>
        </div>

        <div className="flex-1 overflow-hidden max-w-md md:max-w-lg">
          <div className="relative w-full h-[300px] md:h-[400px] rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-110">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
