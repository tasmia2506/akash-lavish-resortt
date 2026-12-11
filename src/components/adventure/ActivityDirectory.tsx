"use client";

import Link from "next/link";
import { useState } from "react";
import QuickBook from "@/components/commerce/QuickBook";
import Reveal from "@/components/ui/Reveal";
import { activities, type Activity, activityGroups } from "@/data/activities";
import ActivityCard from "./ActivityCard";

/** Each heading as an italic lead-in over one big word. */
const titles = {
  ropes: ["The Rope", "Course."],
  games: ["Games and", "Pool."],
  water: ["Water and", "Trail."],
} as const;

/** Every activity, group by group, each bookable from its card. */
export default function ActivityDirectory() {
  const [booking, setBooking] = useState<Activity>();
  return (
    <>
      {activityGroups.map((group) => (
        <section key={group.id} id={group.id} className="section tight">
          <div className="wrap">
            <div className="xp-head">
              <h2>
                <em>{titles[group.id][0]}</em> <span>{titles[group.id][1]}</span>
              </h2>
              <p>{group.line}</p>
              <Link href="/packages" className="xp-all">
                View All Packages
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="act-grid">
              {activities
                .filter((a) => a.group === group.id)
                .map((activity, i) => (
                  <Reveal key={activity.name} delay={(i % 4) * 0.08}>
                    <ActivityCard activity={activity} onBook={() => setBooking(activity)} />
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      ))}
      {booking && <QuickBook activity={booking} onClose={() => setBooking(undefined)} />}
    </>
  );
}
