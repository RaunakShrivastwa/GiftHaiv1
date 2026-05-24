import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — Bloom & Bow" }] }),
  component: Signup,
});

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    signup(name, email, password);
    toast.success("Account created 🌸");
    navigate({ to: "/profile" });
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 py-16 bg-[var(--gradient-soft)]">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[var(--pink-100)] p-8 shadow-[var(--shadow-soft)]">
        <div className="text-center mb-6">
          <div className="inline-flex w-12 h-12 rounded-full bg-[var(--gradient-rose)] items-center justify-center text-white"><Heart className="w-5 h-5" fill="currentColor" /></div>
          <h1 className="mt-4 font-serif text-3xl text-[var(--pink-900)]">Join the bloom</h1>
          <p className="text-sm text-muted-foreground mt-1">Save addresses, track gifts, and more.</p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6)" minLength={6} className="w-full rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
          <button type="submit" className="w-full py-3.5 rounded-full bg-[var(--gradient-rose)] text-white font-semibold shadow-[var(--shadow-soft)]">Create account</button>
        </form>
        <p className="text-center text-sm text-muted-foreground mt-6">
          Already a member? <Link to="/login" className="text-[var(--pink-700)] font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </main>
  );
}