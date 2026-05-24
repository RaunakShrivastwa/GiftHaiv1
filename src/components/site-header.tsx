import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User as UserIcon, LogOut, Package, Settings, Menu } from "lucide-react";
import { useState } from "react";

import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/products", label: "Flowers", search: { category: "flowers" } as const },
  { to: "/products", label: "Cakes", search: { category: "cakes" } as const },
  { to: "/products", label: "Personalised", search: { category: "personalised" } as const },
];

export function SiteHeader() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q } as never });
  };

  return (
    <>
     
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-[var(--pink-100)]">
        <div className="w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger className="lg:hidden p-2 -ml-2 text-[var(--pink-700)]">
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <nav className="flex flex-col gap-1 mt-8">
                  {NAV.map((n, i) => (
                    <Link
                      key={i}
                      to={n.to}
                      search={n.search as never}
                      className="px-3 py-3 rounded-lg text-sm font-medium text-[var(--pink-900)] hover:bg-[var(--pink-50)]"
                    >
                      {n.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link to="/" className="flex items-center gap-2 font-serif text-xl tracking-tight text-[var(--pink-800)]">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--gradient-rose)] text-white shadow-[var(--shadow-soft)]">
                <Heart className="w-4 h-4" fill="currentColor" />
              </span>
              <span className="hidden sm:inline">Bloom &amp; Bow</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm">
            {NAV.map((n, i) => (
              <Link
                key={i}
                to={n.to}
                search={n.search as never}
                className="text-[var(--pink-800)] hover:text-[var(--pink-600)] transition uppercase tracking-wide text-xs font-medium"
                activeProps={{ className: "text-[var(--pink-600)]" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <form onSubmit={onSearch} className="hidden md:flex items-center bg-[var(--pink-50)] rounded-full px-3 py-1.5 border border-[var(--pink-100)]">
              <Search className="w-4 h-4 text-[var(--pink-500)]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search gifts…"
                className="bg-transparent outline-none text-sm px-2 w-40 placeholder:text-[var(--pink-400)]"
              />
            </form>

            <Link
              to="/cart"
              className="relative p-2.5 rounded-full hover:bg-[var(--pink-50)] text-[var(--pink-800)]"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--pink-600)] text-white text-[10px] font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 p-1.5 rounded-full hover:bg-[var(--pink-50)] text-[var(--pink-800)] outline-none">
                  <span className="w-8 h-8 rounded-full bg-[var(--gradient-rose)] text-white text-xs font-semibold flex items-center justify-center">
                    {user.name.slice(0, 2).toUpperCase()}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground font-normal">{user.email}</div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile"><UserIcon className="w-4 h-4 mr-2" />My Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile/orders"><Package className="w-4 h-4 mr-2" />My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile/settings"><Settings className="w-4 h-4 mr-2" />Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="w-4 h-4 mr-2" />Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[var(--pink-600)] text-white hover:bg-[var(--pink-700)] transition"
                >
                  <UserIcon className="w-3.5 h-3.5" /> Sign in
                </Link>
                <Link
                  to="/signup"
                  className="hidden sm:inline-flex items-center text-xs font-semibold px-4 py-2 rounded-full border border-[var(--pink-300)] text-[var(--pink-700)] hover:bg-[var(--pink-50)] transition"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
