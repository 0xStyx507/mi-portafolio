import Link from "next/link";
import { PROFILES, type ProfileId } from "../content/profiles";

export default function ProfileNav({ active }: { active: ProfileId }) {
  return (
    <nav aria-label="Perfiles profesionales" className="mb-5 flex flex-wrap gap-2">
      {Object.entries(PROFILES).map(([id, profile]) => (
        <Link
          key={id}
          href={profile.path}
          aria-current={active === id ? "page" : undefined}
          className={`border-2 border-border px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 ${active === id ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent hover:text-accent-foreground"}`}
        >
          {profile.label}
        </Link>
      ))}
    </nav>
  );
}
