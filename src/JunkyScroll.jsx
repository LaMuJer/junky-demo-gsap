import React, { useEffect, useState } from "react";

export default function JunkyScroll() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // Force reflow & repaint (bad practice)
      document.body.style.backgroundColor = `rgb(${(scrollY / 5) % 255}, ${
        (scrollY / 2) % 255
      }, ${(scrollY / 3) % 255})`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollY]);

  return (
    <div style={{ height: "400vh", padding: "50px", fontFamily: "sans-serif" }}>
      <h1
        className="text-5xl mt-96"
        style={{ position: "sticky", top: "20px" }}
      >
        Before GSAP
      </h1>
      <div
        style={{
          transform: `translateY(${scrollY * 0.5}px) rotate(${scrollY}deg)`,
          transition: "none", // abrupt changes
          background: "tomato",
          width: "200px",
          height: "200px",
          margin: "100px auto",
        }}
      />
      <p className="max-w-3xl text-xl" style={{ fontSize: "20px" }}>
        Keep scrolling… notice how everything feels sluggish and not smooth.
        This is what happens when we manually hook into scroll events without
        proper throttling, easing, or timeline control.
      </p>
    </div>
  );
}
