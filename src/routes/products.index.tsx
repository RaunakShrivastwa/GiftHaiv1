import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import { z } from "zod";

import { PRODUCTS, type Product } from "@/lib/products";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  page: z.number().int().min(1).optional(),
});

export const Route = createFileRoute("/products/")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Shop All Gifts — Bloom & Bow" },
      { name: "description", content: "Browse our full collection of pink, hand-wrapped gifts." },
    ],
  }),
  component: ProductsPage,
});

const PER_PAGE = 12;
const CATEGORIES = ["flowers", "cakes", "candles", "personalised", "hampers", "jewelry"] as const;

function ProductsPage() {
  const { q, category, page = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();

  const filtered = useMemo(() => {
    let list: Product[] = PRODUCTS;
    if (category) list = list.filter((p) => p.category === category);
    if (q) {
      const qq = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(qq));
    }
    return list;
  }, [q, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <main className="w-full mx-auto px-4 sm:px-6 py-10 lg:py-14">
      <div className="flex flex-col gap-2 mb-8">
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--pink-600)]">Shop</span>
        <h1 className="font-serif text-4xl md:text-5xl text-[var(--pink-900)]">
          {category ? `${category[0].toUpperCase()}${category.slice(1)}` : "All Gifts"}
          {q && <span className="text-[var(--pink-600)] italic"> · "{q}"</span>}
        </h1>
        <p className="text-sm text-muted-foreground">{filtered.length} beautiful gifts</p>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 -mx-4 px-4">
        <button
          onClick={() => navigate({ search: { q, page: 1 } })}
          className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium border transition ${
            !category ? "bg-[var(--pink-600)] text-white border-[var(--pink-600)]" : "bg-white text-[var(--pink-800)] border-[var(--pink-200)] hover:bg-[var(--pink-50)]"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => navigate({ search: { q, category: c, page: 1 } })}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium border transition capitalize ${
              category === c ? "bg-[var(--pink-600)] text-white border-[var(--pink-600)]" : "bg-white text-[var(--pink-800)] border-[var(--pink-200)] hover:bg-[var(--pink-50)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {paged.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">No gifts found. Try another category 💕</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {paged.map((p) => (
            <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--pink-100)] shadow-sm group-hover:shadow-[var(--shadow-soft)] transition-shadow">
                <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {p.tag && (
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-[var(--pink-700)] backdrop-blur">
                    {p.tag}
                  </span>
                )}
                <button onClick={(e) => e.preventDefault()} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-[var(--pink-600)]">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-[var(--pink-900)] truncate">{p.name}</h3>
                <span className="text-sm font-semibold text-[var(--pink-700)]">${p.price}</span>
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 fill-[var(--pink-500)] text-[var(--pink-500)]" />
                {p.rating.toFixed(1)} · {p.reviews}
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            disabled={safePage === 1}
            onClick={() => navigate({ search: { q, category, page: safePage - 1 } })}
            className="w-10 h-10 rounded-full bg-white border border-[var(--pink-200)] flex items-center justify-center text-[var(--pink-700)] disabled:opacity-40 hover:bg-[var(--pink-50)]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => navigate({ search: { q, category, page: n } })}
              className={`w-10 h-10 rounded-full text-sm font-medium transition ${
                n === safePage
                  ? "bg-[var(--gradient-rose)] text-white shadow-[var(--shadow-soft)]"
                  : "bg-white border border-[var(--pink-200)] text-[var(--pink-700)] hover:bg-[var(--pink-50)]"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            disabled={safePage === totalPages}
            onClick={() => navigate({ search: { q, category, page: safePage + 1 } })}
            className="w-10 h-10 rounded-full bg-white border border-[var(--pink-200)] flex items-center justify-center text-[var(--pink-700)] disabled:opacity-40 hover:bg-[var(--pink-50)]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </main>
  );
}