import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/profile/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-[var(--pink-100)] p-6 shadow-sm space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-[var(--pink-900)]">Account settings</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage your details and preferences.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input defaultValue={user?.name} placeholder="Full name" className="rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
        <input defaultValue={user?.email} placeholder="Email" className="rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
        <input placeholder="Phone" className="rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
        <input placeholder="Birthday" className="rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" defaultChecked className="accent-[var(--pink-600)]" />
        Email me gift inspiration weekly
      </label>
      <div className="flex gap-3 pt-4 border-t border-[var(--pink-100)]">
        <button onClick={() => toast.success("Settings saved 💕")} className="px-6 py-2.5 rounded-full bg-[var(--gradient-rose)] text-white text-sm font-semibold">Save changes</button>
        <button
          onClick={() => { logout(); navigate({ to: "/" }); }}
          className="px-6 py-2.5 rounded-full bg-white border border-[var(--pink-300)] text-[var(--pink-700)] text-sm font-medium"
        >
          Log out
        </button>
      </div>
    </div>
  );
}