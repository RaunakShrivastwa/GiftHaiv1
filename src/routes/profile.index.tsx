import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/profile/")({
  component: ProfileHome,
});

function ProfileHome() {
  return (
    <div className="bg-white rounded-2xl border border-[var(--pink-100)] p-6 shadow-sm">
      <h2 className="font-serif text-2xl text-[var(--pink-900)] mb-4">Profile details</h2>
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--pink-600)] mb-1">Saved address</div>
          <p className="text-foreground/80">No address saved yet.</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--pink-600)] mb-1">Wishlist</div>
          <p className="text-foreground/80">No gifts saved yet.</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--pink-600)] mb-1">Reward points</div>
          <p className="text-foreground/80">120 pink petals 🌸</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--pink-600)] mb-1">Member since</div>
          <p className="text-foreground/80">May 2026</p>
        </div>
      </div>
    </div>
  );
}