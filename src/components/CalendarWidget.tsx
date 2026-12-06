import { useEffect, useMemo, useState } from "react";

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

/** Liefert "2026-11-25". Ändert sich nur, wenn wirklich ein neuer Tag beginnt. */
function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** Tage des Monats, aufgefüllt mit null, damit die Woche mit Montag beginnt. */
function buildMonth(year: number, month: number): (number | null)[] {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mo = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarWidget() {
  const [key, setKey] = useState(todayKey);

  useEffect(() => {
    const id = setInterval(() => setKey(todayKey()), 60_000);
    return () => clearInterval(id);
  }, []);

  const { title, cells, today } = useMemo(() => {
    const [y, m, d] = key.split("-").map(Number);
    return {
      title: new Intl.DateTimeFormat("de-DE", {
        month: "long",
        year: "numeric",
      }).format(new Date(y, m, 1)),
      cells: buildMonth(y, m),
      today: d,
    };
  }, [key]);

  return (
    <div className="calenderContent">
      <div className="calHeader">{title}</div>

      <div className="calGrid calWeekdays">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="calGrid calDays">
        {cells.map((day, i) => (
          <div key={i} className="calDay">
            {day !== null && (
              <span
                className={day === today ? "calToday" : undefined}
                aria-current={day === today ? "date" : undefined}
              >
                {day}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
