import { leadership, tiersInOrder, type Leader } from "@/lib/leadership";
import LeaderCard from "./LeaderCard";

export default function OrgChart() {
  const byTier = tiersInOrder.map((tier) => ({
    tier,
    people: leadership.filter((l) => l.tier === tier),
  }));

  return (
    <div className="flex flex-col items-center">
      {byTier.map(({ tier, people }, index) => (
        <div key={tier} className="flex w-full flex-col items-center">
          {/* connector stem from the level above */}
          {index > 0 && (
            <div aria-hidden className="h-8 w-px bg-slate-300 sm:h-10" />
          )}

          <div
            role="group"
            aria-label={people[0]?.role ?? `Tier ${tier}`}
            className="flex w-full flex-wrap items-start justify-center gap-x-6 gap-y-8 px-4"
          >
            {people.map((person: Leader) => (
              <div key={person.id} className="flex justify-center">
                <LeaderCard leader={person} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
