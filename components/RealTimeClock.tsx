"use client";

import { useEffect, useState } from "react";

export function RealTimeClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timeOrigin = performance.timeOrigin;
    let animationFrame = 0;

    const updateTime = () => {
      const timestamp = timeOrigin + performance.now();
      const date = new Date(timestamp);
      const year = String(date.getFullYear()).padStart(4, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      const milliseconds = String(date.getMilliseconds()).padStart(3, "0");

      setTime(
        `AD ${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`,
      );
      animationFrame = window.requestAnimationFrame(updateTime);
    };

    animationFrame = window.requestAnimationFrame(updateTime);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  return <time dateTime={time}>{time || "---- -- -- --:--:--.---"}</time>;
}
