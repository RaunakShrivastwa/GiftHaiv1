import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Bloom & Bow" }] }),
  component: Login,
});

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    toast.success("Welcome back 💕");
    navigate({ to: "/profile" });
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 py-16 bg-[var(--gradient-soft)]">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[var(--pink-100)] p-8 shadow-[var(--shadow-soft)]">
        <div className="text-center mb-6">
          <div className="inline-flex w-12 h-12 rounded-full bg-[var(--gradient-rose)] items-center justify-center text-white"><Heart className="w-5 h-5" fill="currentColor" /></div>
          <h1 className="mt-4 font-serif text-3xl text-[var(--pink-900)]">Welcome back</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to send love faster.</p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-[var(--pink-200)] px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)]" />
          <button type="submit" className="w-full py-3.5 rounded-full bg-[var(--gradient-rose)] text-white font-semibold shadow-[var(--shadow-soft)]">Sign in</button>
        </form>
        <p className="text-center text-sm text-muted-foreground mt-6">
          New here? <Link to="/signup" className="text-[var(--pink-700)] font-medium hover:underline">Create an account</Link>
        </p>
      </div>
    </main>
  );
}