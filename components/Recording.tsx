"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";

export function Recording() {
  const [play, setPlay] = useState(false);
  return (
    <>
      <img className="shot" src={play ? "/images/v1.gif" : "/images/v1-home.png"} alt="The previous portfolio site" />
      <p><button type="button" className="btn" onClick={() => setPlay(!play)}>{play ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}{play ? "Stop" : "Play"}</button></p>
    </>
  );
}
