"use client";

import { useState, useEffect } from "react";

type Session = {
  time?: string;
  program: string;
  detail: string;
};

type DaySchedule = {
  day: string;
  dayIndex: number;
  sessions: Session[];
};

const schedule: DaySchedule[] = [
  {
    day: "Monday",
    dayIndex: 1,
    sessions: [
      { time: "4:00 – 4:50 PM",  program: "Kids Program",    detail: "Move Day · Ages 4–6" },
      { time: "5:00 – 5:50 PM",  program: "Kids Program",    detail: "Move Day · Ages 4–6" },
      { time: "5:00 – 5:50 PM",  program: "Toddler Program", detail: "Ages 16m–3yr" },
    ],
  },
  {
    day: "Wednesday",
    dayIndex: 3,
    sessions: [
      { time: "4:00 – 4:50 PM",  program: "Kids Program",    detail: "Create Day · Ages 4–6" },
      { time: "5:00 – 5:50 PM",  program: "Kids Program",    detail: "Create Day · Ages 4–6" },
      { time: "5:00 – 5:50 PM",  program: "Toddler Program", detail: "Ages 16m–3yr" },
    ],
  },
  {
    day: "Friday",
    dayIndex: 5,
    sessions: [
      { time: "4:00 – 4:50 PM",  program: "Kids Program", detail: "Think Day · Ages 4–6" },
      { time: "5:00 – 5:50 PM",  program: "Kids Program", detail: "Think Day · Ages 4–6" },
    ],
  },
];

type TimeGroup = { time?: string; sessions: Session[] };

function groupByTime(sessions: Session[]): TimeGroup[] {
  const groups: TimeGroup[] = [];
  const indexByTime = new Map<string | undefined, number>();
  for (const session of sessions) {
    const key = session.time;
    if (indexByTime.has(key)) {
      groups[indexByTime.get(key)!].sessions.push(session);
    } else {
      indexByTime.set(key, groups.length);
      groups.push({ time: key, sessions: [session] });
    }
  }
  return groups;
}

function TimeSlot({ group }: { group: TimeGroup }) {
  return (
    <li className="flex flex-col gap-2 py-3.5 border-b border-soft-sand last:border-b-0">
      {group.time ? (
        <time className="font-sans text-caption font-semibold text-motley-teal tabular-nums">
          {group.time}
        </time>
      ) : (
        <span className="font-sans text-caption text-charcoal/40 italic">Time on enquiry</span>
      )}
      <div className="flex flex-col gap-1.5">
        {group.sessions.map((session, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <span className="font-sans text-ui font-semibold text-charcoal">{session.program}</span>
            <span className="font-sans text-caption text-charcoal/60">{session.detail}</span>
          </div>
        ))}
      </div>
    </li>
  );
}

function DayCard({ day, isToday }: { day: DaySchedule; isToday: boolean }) {
  const groups = groupByTime(day.sessions);
  return (
    <article
      aria-labelledby={`day-${day.dayIndex}`}
      aria-current={isToday ? "date" : undefined}
      className={`bg-white rounded-card-lg border border-soft-sand p-5 flex flex-col ${isToday ? "ring-2 ring-motley-coral" : ""}`}
    >
      <header className="flex items-center justify-between gap-2 pb-3 mb-1 border-b border-soft-sand">
        <h3 id={`day-${day.dayIndex}`} className="font-sans text-subheading font-bold text-charcoal">
          {day.day}
        </h3>
        {isToday && (
          <span className="bg-motley-coral text-white rounded-pill px-3 py-1 font-sans text-caption font-semibold shrink-0">
            Today
          </span>
        )}
      </header>
      <ul aria-label={`${day.day} sessions`}>
        {groups.map((group, i) => (
          <TimeSlot key={i} group={group} />
        ))}
      </ul>
    </article>
  );
}

export default function WeeklySchedule() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    setTodayIndex(new Date().getDay());
  }, []);

  return (
    <section
      id="weekly-schedule"
      aria-labelledby="schedule-heading"
      className="border-t border-soft-sand mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
            A Week At Motley Otters
          </p>
          <h2
            id="schedule-heading"
            className="font-display text-heading font-extrabold text-charcoal"
          >
            Weekly Schedule
          </h2>
        </div>
        <p className="font-sans text-body text-charcoal leading-relaxed max-w-xs sm:text-right">
          Find the right program and choose a schedule that works for your family.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {schedule.map((day) => (
          <DayCard
            key={day.day}
            day={day}
            isToday={todayIndex === day.dayIndex}
          />
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-soft-sand">
        <a
          href="#location-contact"
          className="font-sans text-ui font-semibold px-8 py-3.5 rounded-pill bg-motley-coral text-white hover:opacity-90 transition-opacity duration-150 inline-block"
        >
          Enquire Now
        </a>
      </div>
    </section>
  );
}
