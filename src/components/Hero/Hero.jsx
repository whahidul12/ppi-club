import React from "react";
import videoSrc from "../../assets/final.mp4";

const Hero = () => {
  return (
    <div className="relative z-[-999] mt-[-65px] flex h-[90vh] w-full items-center justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 z-[-1] h-full w-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      <div className="w-[500px]">
        <h1 className="text-4xl">this is a title</h1>
        <p className="text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab
          exercitationem, distinctio non quaerat vero enim ullam ratione
          possimus voluptatum odio?
        </p>
        <button className="btn">click me</button>
        <button className="btn">click me</button>
      </div>
    </div>
  );
};

export default Hero;
