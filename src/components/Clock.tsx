import { useEffect, useState } from "react";

type ClockProps = {
  timeZone?: string;
  className?: string;
};

function formatTime(date: Date, timeZone?: string): string {
  return date.toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });
}

export function Clock({ timeZone, className }: ClockProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className={className} dateTime={now.toISOString()}>
      {formatTime(now, timeZone)}
    </time>
  );
}
