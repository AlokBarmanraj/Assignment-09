import Image from "next/image";
import React from "react";
import Navbar from "./Navbar";

const HeroSection = () => {
  return (
    <div className="relative">
        <div className="absolute top-0 left-0 w-full z-20">
            <Navbar></Navbar>
        </div>
      <Image
        src="/image/stadium.jpeg"
        width={800}
        height={400}
        alt="stadium image"
        className="w-full h-[80vh] object-cover"
      ></Image>
    </div>
  );
};

export default HeroSection;
