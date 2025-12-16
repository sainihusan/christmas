"use client";

import { useState, useEffect } from "react";

interface CountdownTimerProps {
  targetDate: number;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {

  const [timeLeft, setTimeLeft] = useState({ hour: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTimeLeft({ hour: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hour = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      setTimeLeft({ hour, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="bg-white/25 rounded-2xl px-4 xl:px-10 sm:px-5 py-3 flex justify-between gap-4 max-w-[450px]">


      <div className="text-center flex-1">
        <p className="text-[32px] sm:text-[40px] md:text-[52px] font-bold">
          {timeLeft.hour}
        </p>
        <p className="text-[12px] sm:text-[14px] md:text-[18px] uppercase tracking-wide">
          Hours
        </p>
      </div>


      <div className="text-center flex-1">
        <p className="text-[32px] sm:text-[40px] md:text-[52px] font-bold">
          {timeLeft.minutes}
        </p>
        <p className="text-[12px] sm:text-[14px] md:text-[18px] uppercase tracking-wide">
          Minutes
        </p>
      </div>


      <div className="text-center flex-1">
        <p className="text-[32px] sm:text-[40px] md:text-[52px] font-bold">
          {timeLeft.seconds}
        </p>
        <p className="text-[12px] sm:text-[14px] md:text-[18px] uppercase tracking-wide">
          Seconds
        </p>
      </div>

    </div>

  );
}
